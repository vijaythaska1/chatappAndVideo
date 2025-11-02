const express = require('express');
const MessageController = require('../controllers/messageController');

const router = express.Router();
const messageController = new MessageController();

// Route to send a message
router.post('/send', messageController.sendMessage);

// Route to get messages for a specific chat
router.get('/chat/:chatId', messageController.getMessages);

// Route to delete a message
router.delete('/delete/:id', messageController.deleteMessage);

module.exports = router;