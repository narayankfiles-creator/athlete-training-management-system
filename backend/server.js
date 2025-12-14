require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB, closeDB } = require('./config/database');
const logger = require('./config/logger');
const { authMiddleware } = require('./config/auth');

// Import routes
const authRoutes = require('./routes/auth');
const athleteRoutes = require('./routes/athletes');
const sessionRoutes = require('./routes/sessions');
const analyticsRoutes = require('./routes/analytics');
const recommendationRoutes = require('./routes/recommendations');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Security headers middleware
app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; font-src 'self' https://fonts.googleapis.com; img-src 'self' data: https:; connect-src 'self' http://localhost:3000 http://localhost:5173");
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  next();
});

// Request logging middleware
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.path}`);
  next();
});

// Public routes (no authentication required)
app.use('/api/auth', authRoutes);

// Protected routes (authentication required)
app.use('/api/athletes', authMiddleware, athleteRoutes);
app.use('/api/sessions', authMiddleware, sessionRoutes);
app.use('/api/analytics', authMiddleware, analyticsRoutes);
app.use('/api/recommendations', authMiddleware, recommendationRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// API documentation endpoint
app.get('/api/docs', (req, res) => {
  res.json({
    message: 'Athlete Training Management API',
    version: '1.0.0',
    endpoints: {
      athletes: {
        post: '/api/athletes - Create athlete',
        get: '/api/athletes - Get all athletes',
        'get/:id': '/api/athletes/:id - Get athlete by ID',
        'put/:id': '/api/athletes/:id - Update athlete',
        'delete/:id': '/api/athletes/:id - Delete athlete'
      },
      sessions: {
        post: '/api/sessions - Log training session',
        get: '/api/sessions - Get all sessions',
        'get/athlete/:athlete_id': '/api/sessions/athlete/:athlete_id - Get sessions for athlete'
      },
      analytics: {
        'get/athlete/:athlete_id/weekly': '/api/analytics/athlete/:athlete_id/weekly - Weekly analytics',
        'get/athlete/:athlete_id/monthly': '/api/analytics/athlete/:athlete_id/monthly - Monthly analytics',
        'get/athlete/:athlete_id/progress': '/api/analytics/athlete/:athlete_id/progress - 3-month progress',
        'get/system/overview': '/api/analytics/system/overview - System-wide analytics'
      },
      recommendations: {
        'get/:athlete_id': '/api/recommendations/:athlete_id - Get recommendations for athlete'
      }
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  logger.error('Unhandled error:', err.message);
  res.status(500).json({ message: 'Server error' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Endpoint not found' });
});

// Start server
const startServer = async () => {
  try {
    await connectDB();
    
    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
      console.log(`API Documentation: http://localhost:${PORT}/api/docs`);
      console.log(`Health Check: http://localhost:${PORT}/api/health`);
    });
  } catch (error) {
    logger.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGINT', async () => {
  logger.info('Shutting down gracefully...');
  await closeDB();
  process.exit(0);
});

startServer();

module.exports = app;
