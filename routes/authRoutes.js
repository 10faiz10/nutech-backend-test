const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/registration', authController.register);
router.post('/login', authController.login);

module.exports = router;