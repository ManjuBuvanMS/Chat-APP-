const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const messageController = require('../controllers/messageController');

// ✅ Make sure functions exist
router.post('/', authMiddleware, messageController.sendMessage);
router.get('/', authMiddleware, messageController.getMessages);

module.exports = router;
