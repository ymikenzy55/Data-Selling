const express = require('express');
const router = express.Router();
const {
  createOrder,
  getAllOrders,
  getOrder,
  updateOrderStatus
} = require('../controllers/orderController');
const { protect } = require('../middleware/auth');
const { createOrderRules, validate } = require('../middleware/validator');

// @route   POST /api/orders
// @desc    Create new order
// @access  Public
router.post('/', createOrderRules, validate, createOrder);

// Protected routes (Admin only)
router.use(protect);

// @route   GET /api/orders
// @desc    Get all orders
// @access  Private/Admin
router.get('/', getAllOrders);

// @route   GET /api/orders/:id
// @desc    Get single order
// @access  Private/Admin
router.get('/:id', getOrder);

// @route   PUT /api/orders/:id/status
// @desc    Update order delivery status
// @access  Private/Admin
router.put('/:id/status', updateOrderStatus);

module.exports = router;
