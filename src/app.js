const express = require('express');
const mongoose = require('mongoose');
const routes = require('./routes');
const { connectDB } = require('./utils/database');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
connectDB();

// Set up routes
app.use('/api', routes);

// Error handling for undefined routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found',
        requestedPath: req.originalUrl,
    });
});

// Global error handler
app.use((error, _req, res, _next) => {
    console.error('Global error:', error);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong',
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`📱 Chat App API is ready!`);
    console.log(`🌐 Access the API at: http://localhost:${PORT}`);
});

module.exports = app;