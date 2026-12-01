const express = require('express');
const router = express.Router();
const spmsController = require('../modules/spms/controllers/spms.controller');
const auth = require('../middleware/auth.middleware');
const awaitHandlerFactory = require('../middleware/awaitHandlerFactory.middleware');


router.get('/getSpmsTypes', auth(), awaitHandlerFactory(spmsController.getSpmsTypes));
router.post('/addSpms', auth(), awaitHandlerFactory(spmsController.addRating));
router.post('/getMySpms', auth(), awaitHandlerFactory(spmsController.getMySpms));
router.post('/getSpms', auth(), awaitHandlerFactory(spmsController.getSpms));
router.post('/updateInfo',auth(), awaitHandlerFactory(spmsController.updateInfo));
router.post('/updateStatus',auth(), awaitHandlerFactory(spmsController.updateStatus));


module.exports = router;