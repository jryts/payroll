const express = require('express');
const router = express.Router();
const cors = require("cors");
const accountController = require('../modules/account/controllers/account.controller');
const auth = require('../middleware/auth.middleware');
const Role = require('../utils/userRoles.utils');
const awaitHandlerFactory = require('../middleware/awaitHandlerFactory.middleware');
const { updateAccountSchema ,resetPasswordSchema ,resetUsernameSchema} = require("../modules/account/validators/account.validator");


const fileUpload = require('express-fileupload');
const bodyParser = require('body-parser');

// For POST-Support

router.use(cors());
router.options("*", cors());
router.use(bodyParser.json());
router.use(bodyParser.urlencoded({ extended: true }));
router.use(fileUpload());
router.use('/uploads', express.static('uploads'));



router.get('/getAccount/:id', auth(), awaitHandlerFactory(accountController.getAccount));
router.post('/updateAccount', auth(), updateAccountSchema, awaitHandlerFactory(accountController.updateAccount));
router.post('/resetPassword', auth(), resetPasswordSchema, awaitHandlerFactory(accountController.resetPassword));
router.post('/resetUsername', auth(), resetUsernameSchema, awaitHandlerFactory(accountController.resetUsername));


module.exports = router;