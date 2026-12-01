import { check } from 'express-validator';

export const verifyEmpNumberSchema = [
    check('fkType')
        .notEmpty()
        .withMessage('Your spms type is required'),
    check('fkEmpNumber')
        .notEmpty()
        .withMessage('employee number must be filled'),
    check('mfoPap')
        .notEmpty()
        .withMessage('Your spms MFO is required'),
    check('successIndicators')
        .notEmpty()
        .withMessage('Your spms success indicators is required'),
    check('actualAccomplishments')
        .notEmpty()
        .withMessage('Your spms Actual Accomplishments is required'),
    check('ratingQ')
        .notEmpty()
        .withMessage('Your spms Quality rate  is required'),
    check('ratingE')
        .notEmpty()
        .withMessage('Your spms Effectivity rate is required'),
    check('ratingT')
        .notEmpty()
        .withMessage('Your spms Timely rate is required'),
];


