const express = require('express');
const router = express.Router();
const {
  getAllBundles,
  getBundlesByNetwork,
  getBundle,
  createBundle,
  updateBundle,
  deleteBundle
} = require('../controllers/bundleController');
const { protect } = require('../middleware/auth');
const { createBundleRules, updateBundleRules, validate } = require('../middleware/validator');

// Public routes
// @route   GET /api/bundles
// @desc    Get all active bundles
// @access  Public
router.get('/', getAllBundles);

// @route   GET /api/bundles/network/:network
// @desc    Get bundles by network
// @access  Public
router.get('/network/:network', getBundlesByNetwork);

// @route   GET /api/bundles/:id
// @desc    Get single bundle
// @access  Public
router.get('/:id', getBundle);

// Protected routes (Admin only)
router.use(protect);

// @route   POST /api/bundles
// @desc    Create new bundle
// @access  Private/Admin
router.post('/', createBundleRules, validate, createBundle);

// @route   PUT /api/bundles/:id
// @desc    Update bundle
// @access  Private/Admin
router.put('/:id', updateBundleRules, validate, updateBundle);

// @route   DELETE /api/bundles/:id
// @desc    Delete bundle
// @access  Private/Admin
router.delete('/:id', deleteBundle);

module.exports = router;
