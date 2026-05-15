const express = require('express');
const router = express.Router();
const { login } = require('../controllers/authController');
const { adminLoginRules, validate } = require('../middleware/validator');
const { loginLimiter } = require('../middleware/rateLimiter');

// @route   POST /api/auth/login
// @desc    Admin login
// @access  Public
router.post('/login', loginLimiter, adminLoginRules, validate, login);

module.exports = router;
