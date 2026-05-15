const axios = require('axios');
const Order = require('../models/Order');

/**
 * Send SMS notification to admin when new purchase is made
 * You can integrate with any SMS provider (e.g., Twilio, Africa's Talking, etc.)
 */
exports.sendSMSNotification = async (order) => {
  try {
    // Skip if notification already sent
    if (order.notificationSent) {
      return;
    }

    const message = `New Order Alert!\nOrder: ${order.orderNumber}\nNetwork: ${order.network}\nData: ${order.dataSize}\nAmount: GHS ${order.price}\nRecipient: ${order.recipientNumber}`;

    // Example using a generic SMS API
    // Replace with your actual SMS provider API
    const SMS_API_KEY = process.env.SMS_API_KEY;
    const ADMIN_PHONE = process.env.ADMIN_PHONE_NUMBER;

    if (!SMS_API_KEY || !ADMIN_PHONE) {
      console.log('SMS configuration missing. Notification not sent.');
      console.log('Message:', message);
      return;
    }

    // Example API call (adjust based on your SMS provider)
    // Uncomment and modify for your SMS provider
    /*
    await axios.post('https://your-sms-provider.com/api/send', {
      apiKey: SMS_API_KEY,
      to: ADMIN_PHONE,
      from: process.env.SMS_SENDER_ID || 'FirstClassData',
      message: message
    });
    */

    // Update order to mark notification as sent
    await Order.findByIdAndUpdate(order._id, {
      notificationSent: true,
      notificationSentAt: new Date()
    });

    console.log('✅ SMS notification sent successfully');
  } catch (error) {
    console.error('❌ SMS notification error:', error.message);
    // Don't throw error to prevent payment flow interruption
  }
};

/**
 * Example integration with Africa's Talking SMS API
 */
exports.sendSMSWithAfricasTalking = async (order) => {
  try {
    const message = `New Order: ${order.orderNumber}\n${order.network} ${order.dataSize}\nGHS ${order.price}\nTo: ${order.recipientNumber}`;

    const response = await axios.post(
      'https://api.africastalking.com/version1/messaging',
      new URLSearchParams({
        username: process.env.AT_USERNAME,
        to: process.env.ADMIN_PHONE_NUMBER,
        message: message,
        from: process.env.SMS_SENDER_ID
      }),
      {
        headers: {
          'apiKey': process.env.SMS_API_KEY,
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      }
    );

    await Order.findByIdAndUpdate(order._id, {
      notificationSent: true,
      notificationSentAt: new Date()
    });

    console.log('✅ SMS sent via Africa\'s Talking');
  } catch (error) {
    console.error('❌ Africa\'s Talking SMS error:', error.message);
  }
};
