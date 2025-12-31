/**
 * Risk Assessor - Express Server
 * Main server entry point
 */

import express from 'express';
import cors from 'cors';
import { config } from './config/index.js';
import { initDatabase, getDatabase, closeDatabase } from './db/database.js';
import apiRoutes from './api/routes.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'risk-assessor'
  });
});

// API routes
app.use('/api', apiRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    status: 'error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not found',
    path: req.path
  });
});

// Initialize database and start server
(async () => {
  let server = null;
  
  try {
    await initDatabase();
    const db = getDatabase();
    
    // Start server after database is ready
    server = app.listen(config.port, () => {
      console.log(`🚀 Risk Assessor server running on http://localhost:${config.port}`);
      console.log(`📊 Health check: http://localhost:${config.port}/health`);
    });
    
    // Graceful shutdown
    process.on('SIGINT', () => {
      console.log('\n🛑 Shutting down server...');
      if (server) {
        server.close(() => {
          closeDatabase();
          process.exit(0);
        });
      } else {
        closeDatabase();
        process.exit(0);
      }
    });

    process.on('SIGTERM', () => {
      console.log('\n🛑 Shutting down server...');
      if (server) {
        server.close(() => {
          closeDatabase();
          process.exit(0);
        });
      } else {
        closeDatabase();
        process.exit(0);
      }
    });
  } catch (error) {
    console.error('Failed to initialize database:', error);
    process.exit(1);
  }
})();


