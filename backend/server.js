/**
 * Express Server Configuration
 * Main entry point for the Fitness Tracker Backend API
 * Configures middleware and routes for local development
 */

// Load environment variables from .env file
require('dotenv').config();

const express = require('express');
const cors = require('cors');

// Import workout routes
const workoutRoutes = require('./routes/workoutRoutes');

// Initialize Express application
const app = express();

// Define server port from environment variable (default: 5000)
const PORT = process.env.PORT || 5000;

/**
 * Middleware Configuration
 */

// Enable CORS for frontend-backend communication
// Allows requests from any origin (suitable for development)
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Parse incoming JSON requests
app.use(express.json());

// Parse URL-encoded data
app.use(express.urlencoded({ extended: true }));

/**
 * API Routes
 */

// Mount workout routes at /api/workouts
app.use('/api/workouts', workoutRoutes);

// Root route - API health check
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Fitness Tracker API is running (Local Mode)',
        version: '1.0.0',
        mode: 'In-Memory Storage',
        endpoints: {
            workouts: '/api/workouts'
        }
    });
});

// 404 handler for undefined routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Global error handler middleware
app.use((err, req, res, next) => {
    console.error('Server Error:', err.stack);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
    });
});

/**
 * Server Startup (Local Mode)
 */

// Start the Express server
app.listen(PORT, () => {
    console.log('🏃‍♂️ Fitness Tracker API - Local Mode');
    console.log('📦 Using in-memory storage (no database required)');
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`📍 API available at http://localhost:${PORT}`);
    console.log(`🔗 Frontend should connect to http://localhost:${PORT}/api/workouts`);
    console.log('✨ Ready to accept requests!');
});

// Graceful shutdown handling
process.on('SIGINT', () => {
    console.log('\n👋 Shutting down server gracefully...');
    process.exit(0);
});
