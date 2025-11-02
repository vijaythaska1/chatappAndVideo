const express = require('express');
const ChatController = require('../controllers/chatController');

const router = express.Router();
const chatController = new ChatController();

router.post('/create', chatController.createChat.bind(chatController));
router.get('/get/:id', chatController.getChat.bind(chatController));
router.get('/getall', chatController.getAllChats.bind(chatController));

module.exports = router;