const Order = require('../models/Order');
const Bundle = require('../models/Bundle');
const { sendSMSNotification } = require('../utils/smsService');

// @desc    Create new order
// @route   POST /api/orders
// @access  Public
exports.createOrder = async (req, res, next) => {
  try {
    const { bundleId, recipientNumber, customerEmail } = req.body;

    // Get bundle details
    const bundle = await Bundle.findById(bundleId);

    if (!bundle || !bundle.isActive) {
      return res.status(404).json({
        status: 'error',
        message: 'Bundle not found or inactive'
      });
    }

    // Generate payment reference
    const paymentReference = `PAY${Date.now()}${Math.floor(Math.random() * 10000)}`;

    // Create order
    const order = await Order.create({
      network: bundle.network,
      bundle: bundle._id,
      dataSize: bundle.dataSize,
      price: bundle.price,
      recipientNumber,
      customerEmail,
      paymentReference
    });

    res.status(201).json({
      status: 'success',
      message: 'Order created successfully',
      data: { 
        order: {
          id: order._id,
          orderNumber: order.orderNumber,
          network: order.network,
          dataSize: order.dataSize,
          price: order.price,
          paymentReference: order.paymentReference
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
exports.getAllOrders = async (req, res, next) => {
  try {
    const { status, network, page = 1, limit = 20 } = req.query;

    const query = {};
    if (status) query.paymentStatus = status;
    if (network) query.network = network;

    const orders = await Order.find(query)
      .populate('bundle', 'dataSize validity')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Order.countDocuments(query);

    res.status(200).json({
      status: 'success',
      results: orders.length,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      data: { orders }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private/Admin
exports.getOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('bundle', 'dataSize validity description');

    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: { order }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update order delivery status
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { deliveryStatus, deliveryNote } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { deliveryStatus, deliveryNote },
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Order status updated successfully',
      data: { order }
    });
  } catch (error) {
    next(error);
  }
};
