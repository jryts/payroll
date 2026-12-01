const express = require('express');
const router = express.Router();
const applicationsController = require('../modules/applications/controllers/applications.controller');
const auth = require('../middleware/auth.middleware');
const awaitHandlerFactory = require('../middleware/awaitHandlerFactory.middleware');

router.get('/getapplications', auth(), awaitHandlerFactory(applicationsController.getLeaves));
router.post('/updateStatus', auth(), awaitHandlerFactory(applicationsController.updateStatus));

module.exports = router;