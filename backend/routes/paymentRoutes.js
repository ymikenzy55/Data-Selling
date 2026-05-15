const express = require('express');
const router = express.Router();
const {
  initializePayment,
  verifyPayment,
  paystackWebhook
} = require('../controllers/paymentController');
const { verifyPaymentRules, validate } = require('../middleware/validator');
const { paymentLimiter } = require('../middleware/rateLimiter');

// @route   POST /api/payment/initialize
// @desc    Initialize payment
// @access  Public
router.post('/initialize', paymentLimiter, initializePayment);

// @route   POST /api/payment/verify
// @desc    Verify payment
// @access  Public
router.post('/verify', verifyPaymentRules, validate, verifyPayment);

// @route   POST /api/payment/webhook
// @desc    Paystack webhook
// @access  Public
router.post('/webhook', paystackWebhook);

module.exports = router;
