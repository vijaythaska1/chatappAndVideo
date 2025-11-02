const { body, validationResult } = require('express-validator');

const validateUserCreation = [
    body('name')
        .isLength({ min: 2, max: 50 })
        .withMessage('Name must be between 2 and 50 characters long.'),
    body('email')
        .isEmail()
        .withMessage('Please provide a valid email address.'),
    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long.'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Validation errors',
                errors: errors.array(),
            });
        }
        next();
    }
];

const validateMessageSending = [
    body('chatId')
        .notEmpty()
        .withMessage('Chat ID is required.'),
    body('content')
        .notEmpty()
        .withMessage('Message content cannot be empty.'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Validation errors',
                errors: errors.array(),
            });
        }
        next();
    }
];

module.exports = {
    validateUserCreation,
    validateMessageSending,
};