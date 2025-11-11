const { body, validationResult } = require('express-validator');


const validateUserRegistration = [
    body('name')
        .notEmpty()
        .withMessage('Name is required')
        .isLength({ min: 2 })
        .withMessage('Name must be at least 2 characters'),
    body('email')
        .isEmail()
        .withMessage('Please provide a valid email'),
    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters'),
    body('phoneNumber')
        .notEmpty()
        .withMessage('Phone number is required')
];

const validateUserLogin = [
    body('email')
        .isEmail()
        .withMessage('Please provide a valid email'),
    body('password')
        .notEmpty()
        .withMessage('Password is required')
];

const validateCourse = [
    body('title')
        .notEmpty()
        .withMessage('Course title is required'),
    body('description')
        .notEmpty()
        .withMessage('Course description is required'),
    body('price')
        .isNumeric()
        .withMessage('Price must be a number')
        .isFloat({ min: 0 })
        .withMessage('Price must be a positive number'),
    body('duration')
        .notEmpty()
        .withMessage('Course duration is required'),
    body('category')
        .notEmpty()
        .withMessage('Course category is required'),
    body('instructorName')
        .notEmpty()
        .withMessage('Instructor name is required')
];

const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Validation errors',
            errors: errors.array()
        });
    }
    next();
};

module.exports = {
    validateUserRegistration,
    validateUserLogin,
    validateCourse,
    handleValidationErrors
};