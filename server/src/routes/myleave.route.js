const express = require('express');
const router = express.Router();
const myleaveController = require('../modules/myleave/controllers/myleave.controller');
const auth = require('../middleware/auth.middleware');
const awaitHandlerFactory = require('../middleware/awaitHandlerFactory.middleware');


router.get('/getLeaveTypes', auth(), awaitHandlerFactory(myleaveController.getLeaveTypes));
router.post('/applyLeave', auth(), awaitHandlerFactory(myleaveController.applyLeave));
router.post('/getMyleaves', auth(), awaitHandlerFactory(myleaveController.getLeaves));
router.post('/updateStatus',auth(), awaitHandlerFactory(myleaveController.updateStatus));

module.exports = router;