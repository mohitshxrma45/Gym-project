const express = require('express');
const { auth } = require('../middleware/auth');
const { addMessage, getHistory } = require('../controllers/chatController');
const router = express.Router();

router.use(auth);
router.get('/', getHistory);
router.post('/', addMessage);

module.exports = router;
