const express = require('express');
const router = express.Router();
const {
  createAdmin,
  getAllAdmins,
  updateAdmin,
  deleteAdmin,
  getProfile,
  getDashboardStats
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');
const { createAdminRules, validate } = require('../middleware/validator');

// Protect all routes
router.use(protect);

// @route   GET /api/admin/profile
// @desc    Get admin profile
// @access  Private
router.get('/profile', getProfile);

// @route   GET /api/admin/dashboard
// @desc    Get dashboard statistics
// @access  Private
router.get('/dashboard', getDashboardStats);

// @route   POST /api/admin
// @desc    Create new admin (super-admin only)
// @access  Private/Super-Admin
router.post('/', authorize('super-admin'), createAdminRules, validate, createAdmin);

// @route   GET /api/admin
// @desc    Get all admins (super-admin only)
// @access  Private/Super-Admin
router.get('/', authorize('super-admin'), getAllAdmins);

// @route   PUT /api/admin/:id
// @desc    Update admin (super-admin only)
// @access  Private/Super-Admin
router.put('/:id', authorize('super-admin'), updateAdmin);

// @route   DELETE /api/admin/:id
// @desc    Delete admin (super-admin only)
// @access  Private/Super-Admin
router.delete('/:id', authorize('super-admin'), deleteAdmin);

module.exports = router;
