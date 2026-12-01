const { body, check } = require('express-validator');
const MyModel = require('../../../core/MyModel');

exports.addSchema = [
    check('firstname')
        .notEmpty()
        .withMessage('Your first name is required'),
    check('lastname')
        .notEmpty()
        .withMessage('Your last name is required'),
    check('middlename')
        .notEmpty()
        .withMessage('Your middle name is required'),
    check('birthdate')
        .notEmpty()
        .withMessage('Your birthdate is required'),
    check('address')
        .notEmpty()
        .withMessage('Your address is required'),
    check('fkRole')
        .notEmpty()
        .withMessage('Your employee  role is required'),
    check('fkEmpType')
        .notEmpty()
        .withMessage('Your employee type is required'),
];