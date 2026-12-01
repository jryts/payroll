const express = require('express');
const router = express.Router();
const employeeController = require('../modules/employee/controllers/employee.controller');
const auth = require('../middleware/auth.middleware');
const awaitHandlerFactory = require('../middleware/awaitHandlerFactory.middleware');

const { addSchema } = require('../modules/employee/validators/employee.validator');


router.get('/getRoles', auth(), awaitHandlerFactory(employeeController.getRoles));
router.get('/getEmployeeTypes', auth(), awaitHandlerFactory(employeeController.getEmployeeTypes));
router.get('/getDepartments', auth(), awaitHandlerFactory(employeeController.getDepartments));
router.get('/getEmployees', auth(), awaitHandlerFactory(employeeController.getEmployees));
router.post('/getEmpByStatus', auth(), awaitHandlerFactory(employeeController.getEmpByStatus));
router.post('/updateStatus', auth(), awaitHandlerFactory(employeeController.updateStatus));
router.post('/updateInfo', auth(), awaitHandlerFactory(employeeController.updateInfo));
router.post('/create', auth(), addSchema, awaitHandlerFactory(employeeController.createEmloyee));

module.exports = router;