const { body, check } = require('express-validator');
const Role = require('../../../utils/userRoles.utils');


exports.resetUsernameSchema = [
    check('Username')
        .notEmpty()
        .withMessage('Your Username is required'),
]

exports.resetPasswordSchema = [
    check('CurrentPassword')
        .exists()
        .withMessage('Your CurrentPassword is required')
        .notEmpty()
        .withMessage('Your CurrentPassword is required'),
    check('NewPassword')
        .exists()
        .withMessage('Password is required')
        .notEmpty()
        .isLength({ min: 6 })
        .withMessage('Password must contain at least 6 characters')
        .isLength({ max: 10 })
        .withMessage('Password can contain max 10 characters'),
    check('ConfirmPassword')
        .exists()
        .custom((value, { req }) => value === req.body.NewPassword)
        .withMessage('Confirm Password field must have the same value as the NewPassword field'),
]

exports.updateAccountSchema = [
    check('firstname')
        .exists()
        .withMessage('Your first name is required')
        .notEmpty()
        .withMessage('Your first name is required'),
    check('lastname')
        .exists()
        .withMessage('Your first name is required')
        .notEmpty()
        .withMessage('Your first name is required'),
    check('birthdate')
        .exists()
        .withMessage('Your birthdateis required')
        .notEmpty()
        .withMessage('Your birthdateis required'),
    check('pagibig')
        .exists()
        .withMessage('Your pagibig is required')
        .notEmpty()
        .withMessage('Your pagibig is required'),
    check('philhealth')
        .exists()
        .withMessage('Your philhealth is required')
        .notEmpty()
        .withMessage('Your philhealth is required'),
    check('sss')
        .exists()
        .withMessage('Your sss is required')
        .notEmpty()
        .withMessage('Your sss is required'),
    check('tin')
        .exists()
        .withMessage('Your tin is required')
        .notEmpty()
        .withMessage('Your tin is required'),
    check('address')
        .exists()
        .withMessage('Your address is required')
        .notEmpty()
        .withMessage('Your address is required')
]
