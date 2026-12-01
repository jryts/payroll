const express = require('express');
const router = express.Router();
const spmsController = require('../modules/spms/controllers/spms.controller');
const auth = require('../middleware/auth.middleware');
const awaitHandlerFactory = require('../middleware/awaitHandlerFactory.middleware');


router.post('/addSpms', auth(), awaitHandlerFactory(spmsController.addRating));
router.post('/getEmployeeSpms', auth(), awaitHandlerFactory(spmsController.getEmployeeSpms));
router.post('/getAllSpms', auth(), awaitHandlerFactory(spmsController.getAllSpms));
router.post('/updateInfo',auth(), awaitHandlerFactory(spmsController.updateInfo));

module.exports = router;