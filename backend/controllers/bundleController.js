const Bundle = require('../models/Bundle');

// @desc    Get all active bundles
// @route   GET /api/bundles
// @access  Public
exports.getAllBundles = async (req, res, next) => {
  try {
    const bundles = await Bundle.find({ isActive: true })
      .sort({ network: 1, order: 1, price: 1 });

    res.status(200).json({
      status: 'success',
      results: bundles.length,
      data: { bundles }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get bundles by network
// @route   GET /api/bundles/network/:network
// @access  Public
exports.getBundlesByNetwork = async (req, res, next) => {
  try {
    const { network } = req.params;

    const bundles = await Bundle.find({ 
      network: network.toUpperCase(), 
      isActive: true 
    }).sort({ order: 1, price: 1 });

    res.status(200).json({
      status: 'success',
      results: bundles.length,
      data: { bundles }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single bundle
// @route   GET /api/bundles/:id
// @access  Public
exports.getBundle = async (req, res, next) => {
  try {
    const bundle = await Bundle.findById(req.params.id);

    if (!bundle) {
      return res.status(404).json({
        status: 'error',
        message: 'Bundle not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: { bundle }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new bundle
// @route   POST /api/bundles
// @access  Private/Admin
exports.createBundle = async (req, res, next) => {
  try {
    const bundleData = {
      ...req.body,
      createdBy: req.admin.id
    };

    const bundle = await Bundle.create(bundleData);

    res.status(201).json({
      status: 'success',
      message: 'Bundle created successfully',
      data: { bundle }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update bundle
// @route   PUT /api/bundles/:id
// @access  Private/Admin
exports.updateBundle = async (req, res, next) => {
  try {
    const updateData = {
      ...req.body,
      updatedBy: req.admin.id
    };

    const bundle = await Bundle.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!bundle) {
      return res.status(404).json({
        status: 'error',
        message: 'Bundle not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Bundle updated successfully',
      data: { bundle }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete bundle
// @route   DELETE /api/bundles/:id
// @access  Private/Admin
exports.deleteBundle = async (req, res, next) => {
  try {
    const bundle = await Bundle.findByIdAndDelete(req.params.id);

    if (!bundle) {
      return res.status(404).json({
        status: 'error',
        message: 'Bundle not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Bundle deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
