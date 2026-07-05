const express = require('express');
const { auth } = require('../middleware/auth');
const { getProfile, updateProfile, healthSnapshot } = require('../controllers/userController');
const router = express.Router();

router.use(auth);
router.get('/me', getProfile);
router.put('/me', updateProfile);
router.get('/snapshot', healthSnapshot);

module.exports = router;
