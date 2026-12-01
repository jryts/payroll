import { check } from 'express-validator';

export const verifyEmpNumberSchema = [
    check('code')
        .exists()
        .withMessage('employee number is required')
        .notEmpty()
        .withMessage('employee number must be filled')
];

export const verifyTypeSchema = [
    check('code')
        .exists()
        .withMessage('type is required')
        .notEmpty()
        .withMessage('type must be filled')
];

