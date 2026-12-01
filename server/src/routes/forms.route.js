const express = require('express');
const router = express.Router();
const cors = require("cors");
const formController = require('../modules/forms/controllers/form.controller');
const auth = require('../middleware/auth.middleware');
const Role = require('../utils/userRoles.utils');
const awaitHandlerFactory = require('../middleware/awaitHandlerFactory.middleware');
const fileUpload = require('express-fileupload');
const bodyParser = require('body-parser');

// For POST-Support

router.use(cors());
router.options("*", cors());
router.use(bodyParser.json());
router.use(bodyParser.urlencoded({ extended: true }));
router.use(fileUpload());
router.use('/uploads', express.static('uploads'));


router.post('/upload', auth(), awaitHandlerFactory(formController.upload));
router.post('/updateStatus', auth(), awaitHandlerFactory(formController.updateStatus));
router.get('/getforms', auth(), awaitHandlerFactory(formController.getForms));
router.get('/download', auth(), awaitHandlerFactory(formController.download));
//router.get('/download/:file', auth(), awaitHandlerFactory(formController.download));


module.exports = router;