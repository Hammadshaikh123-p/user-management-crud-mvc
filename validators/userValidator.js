const { body, param } = require('express-validator');

// User Validation
const userValidation = [

    body('name')
        .trim()
        .notEmpty()
        .withMessage('Name is required')
        .isLength({ max: 100 })
        .withMessage('Name is too long'),

    body('email')
        .trim()
        .isEmail()
        .withMessage('Enter a valid email')
        .isLength({ max: 100 })
        .withMessage('Email is too long'),

    body('password')
        .isString()
        .bail()
        .isLength({ min: 8 })
        .withMessage('Password must be at least 8 characters')
        .custom(value => Buffer.byteLength(value, 'utf8') <= 72)
        .withMessage('Password is too long'),

    body('status')
        .isIn(['active', 'inactive'])
        .withMessage('Status must be active or inactive')

];

// ID Validation
const idValidation = [

    param('id')
        .isInt({ min: 1, max: 2147483647 })
        .withMessage('Invalid User ID')

];

module.exports = {
    userValidation,
    idValidation
};