const Network = require('../models/Network');

// @desc    Get all active networks
// @route   GET /api/networks
// @access  Public
exports.getAllNetworks = async (req, res, next) => {
  try {
    const networks = await Network.find({ isActive: true }).sort({ order: 1 });

    res.status(200).json({
      status: 'success',
      results: networks.length,
      data: { networks }
    });
  } catch (error) {
    next(error);
  }
};
