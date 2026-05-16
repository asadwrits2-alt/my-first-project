const express = require('express');
const { sendMessage, getMessages, markAsRead } = require('../controllers/messageController');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, sendMessage);
router.get('/', authMiddleware, getMessages);
router.put('/:messageId/read', authMiddleware, markAsRead);

module.exports = router;
