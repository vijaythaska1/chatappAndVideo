const socketIo = require('socket.io');

let io;

const initSocket = (server) => {
    io = socketIo(server);

    io.on('connection', (socket) => {
        console.log('New client connected:', socket.id);

        socket.on('joinChat', (chatId) => {
            socket.join(chatId);
            console.log(`Client ${socket.id} joined chat ${chatId}`);
        });

        socket.on('sendMessage', (messageData) => {
            const { chatId, message } = messageData;
            io.to(chatId).emit('receiveMessage', message);
            console.log(`Message sent to chat ${chatId}:`, message);
        });

        socket.on('disconnect', () => {
            console.log('Client disconnected:', socket.id);
        });
    });
};

const getIo = () => {
    if (!io) {
        throw new Error('Socket not initialized!');
    }
    return io;
};

module.exports = {
    initSocket,
    getIo,
};