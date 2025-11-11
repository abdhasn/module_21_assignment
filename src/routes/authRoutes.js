const express = require('express');
const { register, login, logout } = require('../controllers/authController');
const { validateUserRegistration, validateUserLogin, handleValidationErrors } = require('../middleware/validationMiddleware');

const router = express.Router();

router.post('/register', validateUserRegistration, handleValidationErrors, register);
router.post('/login', validateUserLogin, handleValidationErrors, login);
router.post('/logout', logout);

module.exports = router;