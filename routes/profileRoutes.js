const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const profileController = require('../controllers/profileController');

router.get(
    '/profile',
    authMiddleware,
    profileController.getProfile
);

router.put(
    '/profile/update',
    authMiddleware,
    profileController.updateProfile
);

router.put(
    '/profile/image',
    authMiddleware,
    upload.single('file'),
    profileController.uploadProfileImage
);

module.exports = router;