const Admin = require('../models/Admin');
const Order = require('../models/Order');
const Bundle = require('../models/Bundle');

// @desc    Get admin profile
// @route   GET /api/admin/profile
// @access  Private
exports.getProfile = async (req, res, next) => {
  try {
    const admin = await Admin.findById(req.admin.id);

    res.status(200).json({
      status: 'success',
      data: { admin }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard statistics
// @route   GET /api/admin/dashboard
// @access  Private
exports.getDashboardStats = async (req, res, next) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const thisMonth = new Date();
    thisMonth.setDate(1);
    thisMonth.setHours(0, 0, 0, 0);

    // Total orders
    const totalOrders = await Order.countDocuments();

    // Today's orders
    const todayOrders = await Order.countDocuments({
      createdAt: { $gte: today }
    });

    // This month's orders
    const monthOrders = await Order.countDocuments({
      createdAt: { $gte: thisMonth }
    });

    // Successful orders
    const successfulOrders = await Order.countDocuments({
      paymentStatus: 'successful'
    });

    // Pending orders
    const pendingOrders = await Order.countDocuments({
      deliveryStatus: 'pending',
      paymentStatus: 'successful'
    });

    // Total revenue
    const revenueData = await Order.aggregate([
      { $match: { paymentStatus: 'successful' } },
      { $group: { _id: null, total: { $sum: '$price' } } }
    ]);
    const totalRevenue = revenueData.length > 0 ? revenueData[0].total : 0;

    // Today's revenue
    const todayRevenueData = await Order.aggregate([
      { 
        $match: { 
          paymentStatus: 'successful',
          createdAt: { $gte: today }
        } 
      },
      { $group: { _id: null, total: { $sum: '$price' } } }
    ]);
    const todayRevenue = todayRevenueData.length > 0 ? todayRevenueData[0].total : 0;

    // This month's revenue
    const monthRevenueData = await Order.aggregate([
      { 
        $match: { 
          paymentStatus: 'successful',
          createdAt: { $gte: thisMonth }
        } 
      },
      { $group: { _id: null, total: { $sum: '$price' } } }
    ]);
    const monthRevenue = monthRevenueData.length > 0 ? monthRevenueData[0].total : 0;

    // Orders by network
    const ordersByNetwork = await Order.aggregate([
      { $match: { paymentStatus: 'successful' } },
      { $group: { _id: '$network', count: { $sum: 1 }, revenue: { $sum: '$price' } } },
      { $sort: { count: -1 } }
    ]);

    // Recent orders
    const recentOrders = await Order.find()
      .populate('bundle', 'dataSize')
      .sort({ createdAt: -1 })
      .limit(10)
      .select('orderNumber network dataSize price recipientNumber paymentStatus deliveryStatus createdAt');

    // Total bundles
    const totalBundles = await Bundle.countDocuments({ isActive: true });

    res.status(200).json({
      status: 'success',
      data: {
        stats: {
          totalOrders,
          todayOrders,
          monthOrders,
          successfulOrders,
          pendingOrders,
          totalRevenue,
          todayRevenue,
          monthRevenue,
          totalBundles
        },
        ordersByNetwork,
        recentOrders
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new admin
// @route   POST /api/admin
// @access  Private/Super-Admin
exports.createAdmin = async (req, res, next) => {
  try {
    const { username, email, password, phoneNumber, role } = req.body;

    const admin = await Admin.create({
      username,
      email,
      password,
      phoneNumber,
      role: role || 'admin',
      createdBy: req.admin.id
    });

    res.status(201).json({
      status: 'success',
      message: 'Admin created successfully',
      data: {
        admin: {
          id: admin._id,
          username: admin.username,
          email: admin.email,
          role: admin.role
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all admins
// @route   GET /api/admin
// @access  Private/Super-Admin
exports.getAllAdmins = async (req, res, next) => {
  try {
    const admins = await Admin.find()
      .select('-password')
      .populate('createdBy', 'username')
      .sort({ createdAt: -1 });

    res.status(200).json({
      status: 'success',
      results: admins.length,
      data: { admins }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update admin
// @route   PUT /api/admin/:id
// @access  Private/Super-Admin
exports.updateAdmin = async (req, res, next) => {
  try {
    const { isActive, role } = req.body;

    const admin = await Admin.findByIdAndUpdate(
      req.params.id,
      { isActive, role },
      { new: true, runValidators: true }
    ).select('-password');

    if (!admin) {
      return res.status(404).json({
        status: 'error',
        message: 'Admin not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Admin updated successfully',
      data: { admin }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete admin
// @route   DELETE /api/admin/:id
// @access  Private/Super-Admin
exports.deleteAdmin = async (req, res, next) => {
  try {
    const admin = await Admin.findByIdAndDelete(req.params.id);

    if (!admin) {
      return res.status(404).json({
        status: 'error',
        message: 'Admin not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Admin deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
