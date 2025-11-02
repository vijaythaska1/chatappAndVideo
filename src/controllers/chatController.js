class ChatController {
    constructor(Chat) {
        this.Chat = Chat;
    }

    async createChat(req, res) {
        try {
            const { participants } = req.body;
            const newChat = await this.Chat.create({ participants });
            res.status(201).json({
                success: true,
                message: 'Chat created successfully',
                data: newChat
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Failed to create chat',
                error: error.message
            });
        }
    }

    async getChat(req, res) {
        try {
            const { id } = req.params;
            const chat = await this.Chat.findById(id).populate('participants', '-password');
            if (!chat) {
                return res.status(404).json({
                    success: false,
                    message: 'Chat not found'
                });
            }
            res.status(200).json({
                success: true,
                message: 'Chat retrieved successfully',
                data: chat
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Failed to retrieve chat',
                error: error.message
            });
        }
    }

    async getAllChats(req, res) {
        try {
            const chats = await this.Chat.find().populate('participants', '-password');
            res.status(200).json({
                success: true,
                message: 'Chats retrieved successfully',
                data: chats
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Failed to retrieve chats',
                error: error.message
            });
        }
    }
}

module.exports = ChatController;