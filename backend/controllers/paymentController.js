const axios = require('axios');
const Order = require('../models/Order');
const { sendSMSNotification } = require('../utils/smsService');

const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY;
const PAYSTACK_BASE_URL = 'https://api.paystack.co';

// @desc    Initialize payment
// @route   POST /api/payment/initialize
// @access  Public
exports.initializePayment = async (req, res, next) => {
  try {
    const { orderId } = req.body;

    // Get order
    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found'
      });
    }

    if (order.paymentStatus === 'successful') {
      return res.status(400).json({
        status: 'error',
        message: 'Order already paid'
      });
    }

    // Initialize payment with Paystack
    const response = await axios.post(
      `${PAYSTACK_BASE_URL}/transaction/initialize`,
      {
        email: order.customerEmail || 'customer@firstclassdata.com',
        amount: order.price * 100, // Convert to pesewas/kobo
        reference: order.paymentReference,
        metadata: {
          orderId: order._id.toString(),
          orderNumber: order.orderNumber,
          network: order.network,
          dataSize: order.dataSize,
          recipientNumber: order.recipientNumber
        },
        callback_url: `${process.env.FRONTEND_URL}/payment/callback`
      },
      {
        headers: {
          Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    res.status(200).json({
      status: 'success',
      message: 'Payment initialized',
      data: {
        authorizationUrl: response.data.data.authorization_url,
        accessCode: response.data.data.access_code,
        reference: response.data.data.reference
      }
    });
  } catch (error) {
    console.error('Payment initialization error:', error.response?.data || error.message);
    next(error);
  }
};

// @desc    Verify payment
// @route   POST /api/payment/verify
// @access  Public
exports.verifyPayment = async (req, res, next) => {
  try {
    const { reference } = req.body;

    // Verify payment with Paystack
    const response = await axios.get(
      `${PAYSTACK_BASE_URL}/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`
        }
      }
    );

    const paymentData = response.data.data;

    if (paymentData.status === 'success') {
      // Update order
      const order = await Order.findOneAndUpdate(
        { paymentReference: reference },
        {
          paymentStatus: 'successful',
          paystackReference: paymentData.reference,
          deliveryStatus: 'processing'
        },
        { new: true }
      );

      if (order) {
        // Send SMS notification to admin
        await sendSMSNotification(order);

        res.status(200).json({
          status: 'success',
          message: 'Payment verified successfully',
          data: {
            order: {
              orderNumber: order.orderNumber,
              network: order.network,
              dataSize: order.dataSize,
              price: order.price,
              recipientNumber: order.recipientNumber,
              paymentStatus: order.paymentStatus
            }
          }
        });
      } else {
        res.status(404).json({
          status: 'error',
          message: 'Order not found'
        });
      }
    } else {
      // Update order as failed
      await Order.findOneAndUpdate(
        { paymentReference: reference },
        { paymentStatus: 'failed' }
      );

      res.status(400).json({
        status: 'error',
        message: 'Payment verification failed'
      });
    }
  } catch (error) {
    console.error('Payment verification error:', error.response?.data || error.message);
    next(error);
  }
};

// @desc    Paystack webhook
// @route   POST /api/payment/webhook
// @access  Public
exports.paystackWebhook = async (req, res, next) => {
  try {
    const event = req.body;

    // Verify webhook signature (recommended in production)
    // const hash = crypto.createHmac('sha512', PAYSTACK_SECRET_KEY)
    //   .update(JSON.stringify(req.body))
    //   .digest('hex');
    // if (hash !== req.headers['x-paystack-signature']) {
    //   return res.status(400).send('Invalid signature');
    // }

    if (event.event === 'charge.success') {
      const { reference } = event.data;

      // Update order
      const order = await Order.findOneAndUpdate(
        { paymentReference: reference },
        {
          paymentStatus: 'successful',
          paystackReference: reference,
          deliveryStatus: 'processing'
        },
        { new: true }
      );

      if (order) {
        // Send SMS notification to admin
        await sendSMSNotification(order);
      }
    }

    res.status(200).send('Webhook received');
  } catch (error) {
    console.error('Webhook error:', error);
    next(error);
  }
};
