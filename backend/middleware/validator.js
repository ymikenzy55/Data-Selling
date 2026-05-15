const { body, param, validationResult } = require('express-validator');

// Validation result handler
exports.validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: 'error',
      message: 'Validation failed',
      errors: errors.array().map(err => ({
        field: err.path,
        message: err.msg
      }))
    });
  }
  next();
};

// Admin validation rules
exports.adminLoginRules = [
  body('username')
    .trim()
    .notEmpty().withMessage('Username is required')
    .isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
];

exports.createAdminRules = [
  body('username')
    .trim()
    .notEmpty().withMessage('Username is required')
    .isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email'),
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('phoneNumber')
    .trim()
    .notEmpty().withMessage('Phone number is required')
    .matches(/^[0-9]{10,15}$/).withMessage('Please provide a valid phone number')
];

// Bundle validation rules
exports.createBundleRules = [
  body('network')
    .notEmpty().withMessage('Network is required')
    .isIn(['MTN', 'Telecel', 'AirtelTigo']).withMessage('Invalid network'),
  body('dataSize')
    .trim()
    .notEmpty().withMessage('Data size is required'),
  body('price')
    .notEmpty().withMessage('Price is required')
    .isFloat({ min: 0 }).withMessage('Price must be a positive number')
];

exports.updateBundleRules = [
  param('id')
    .isMongoId().withMessage('Invalid bundle ID'),
  body('price')
    .optional()
    .isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('dataSize')
    .optional()
    .trim()
    .notEmpty().withMessage('Data size cannot be empty')
];

// Order validation rules
exports.createOrderRules = [
  body('bundleId')
    .notEmpty().withMessage('Bundle ID is required')
    .isMongoId().withMessage('Invalid bundle ID'),
  body('recipientNumber')
    .trim()
    .notEmpty().withMessage('Recipient number is required')
    .matches(/^[0-9]{10}$/).withMessage('Please provide a valid 10-digit phone number'),
  body('customerEmail')
    .optional()
    .trim()
    .isEmail().withMessage('Please provide a valid email')
];

// Payment validation rules
exports.verifyPaymentRules = [
  body('reference')
    .trim()
    .notEmpty().withMessage('Payment reference is required')
];
