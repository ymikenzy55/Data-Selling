const express = require('express');
const router = express.Router();
const { getAllNetworks } = require('../controllers/networkController');

// @route   GET /api/networks
// @desc    Get all active networks
// @access  Public
router.get('/', getAllNetworks);

module.exports = router;
