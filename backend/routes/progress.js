const express = require('express');
const { auth } = require('../middleware/auth');
const { addProgress, getProgress } = require('../controllers/progressController');
const router = express.Router();

router.use(auth);
router.post('/', addProgress);
router.get('/', getProgress);

module.exports = router;
