const { body, check } = require('express-validator');
const Role = require('../../../utils/userRoles.utils');
const MyModel = require('../../../core/MyModel');

exports.loginAccountSchema = [
    check('first_name')
        .exists()
        .withMessage('Your first name is required')
        .notEmpty()
        .withMessage('Your first name is required'),
    check('last_name')
        .exists()
        .withMessage('Your last name is required')
        .notEmpty()
        .withMessage('Your last name is required'),
    check('email')
        .exists()
        .withMessage('Email is required')
        .notEmpty()
        .withMessage('Your Email is required')
        .isEmail()
        .withMessage('Must be a valid email')
        .normalizeEmail()
        .custom((value, { req }) => {
            return new Promise((resolve, reject) => {
                    const options = {
                        select      : 'email',
                        where       : {"email" : req.body.email}
                    }

                   MyModel.getRows('users',options)

                  .then(function (res) {
                    if (res.length>0) {
                        reject(new Error('E-mail already in use'))
                    }
                    resolve(true)
                });
            });
          }),
    check('password')
        .exists()
        .withMessage('Password is required')
        .notEmpty()
        .isLength({ min: 6 })
        .withMessage('Password must contain at least 6 characters')
        .isLength({ max: 10 })
        .withMessage('Password can contain max 10 characters'),
    check('confirm_password')
        .exists()
        .custom((value, { req }) => value === req.body.password)
        .withMessage('confirm_password field must have the same value as the password field'),
];

exports.updateloginSchema = [
    check('first_name')
        .optional()
        .isAlpha()
        .withMessage('Must be only alphabetical chars')
        .isLength({ min: 3 })
        .withMessage('Must be at least 3 chars long'),
    check('last_name')
        .optional()
        .isAlpha()
        .withMessage('Must be only alphabetical chars')
        .isLength({ min: 3 })
        .withMessage('Must be at least 3 chars long'),
];


exports.validateLogin = [
    check('username')
        .exists()
        .withMessage('Username is required')
        .notEmpty()
        .withMessage('Username must be filled'),
    check('password')
        .exists()
        .withMessage('Password is required')
        .notEmpty()
        .withMessage('Password must be filled')
];

exports.verifyEmailSchema = [
    check('email')
        .exists()
        .withMessage('Email is required')
        .notEmpty()
        .withMessage('Email must be filled')
        .isEmail()
        .withMessage('Email Must be a valid email')
        //.normalizeEmail(),
];

exports.verifyCodeSchema = [
    check('code')
        .exists()
        .withMessage('code is required')
        .notEmpty()
        .withMessage('code must be filled')
];


exports.updateAccountSchema = [
    check('password')
        .exists()
        .withMessage('Password is required')
        .notEmpty()
        .isLength({ min: 6 })
        .withMessage('Password must contain at least 6 characters')
        .isLength({ max: 10 })
        .withMessage('Password can contain max 10 characters'),
    check('confirm_password')
        .exists()
        .custom((value, { req }) => value === req.body.password)
        .withMessage('confirmpassword field must have the same value as the password field'),
];
