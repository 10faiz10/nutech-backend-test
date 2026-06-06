const express = require('express');
const router = express.Router();
const informationController = require('../controllers/informationController');

router.get('/banner', informationController.getBanners);

router.get('/services', informationController.getServices);

module.exports = router;
