const express = require('express');
const router = express.Router();
const leaveController = require('../modules/leave/controller/leave.controller');
const auth = require('../middleware/auth.middleware');
const awaitHandlerFactory = require('../middleware/awaitHandlerFactory.middleware');


router.get('/getLeaveTypes',auth(), awaitHandlerFactory(leaveController.getLeaveTypes));
router.get('/getLeaveStatuses',auth(), awaitHandlerFactory(leaveController.getLeaveStatuses));
router.get('/getLeaves',auth(), awaitHandlerFactory(leaveController.getLeaves));
router.post('/create',auth(), awaitHandlerFactory(leaveController.createLeave));
router.post('/updateStatus',auth(), awaitHandlerFactory(leaveController.updateStatus));
router.post('/getLeaveDetailsById',auth(), awaitHandlerFactory(leaveController.getLeaveDetailsById));
router.post('/getLeavesByEmpType',auth(), awaitHandlerFactory(leaveController.getLeavesByEmpType));
router.post('/getLeaveDetailsByStatus',auth(), awaitHandlerFactory(leaveController.getLeaveDetailsByStatus));
router.post('/generateLeaveMonthly',auth(), awaitHandlerFactory(leaveController.generateLeaveMonthlyTotal));
router.post('/getMonetizedLeaves',auth(), awaitHandlerFactory(leaveController.getMonthlyLeaves));


module.exports = router;