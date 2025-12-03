const express = require('express');
const router = express.Router();
const customerController = require('../Controller/customerController');

router.get('/', customerController.home);
router.get('/product/:slug', customerController.details);

module.exports = router;
 