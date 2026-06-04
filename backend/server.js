import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import activityRoutes from './routes/activity.js';
import inventoryRoutes from './routes/inventory.js';
import festivalRoutes from './routes/festival.js';
import pilgrimageRoutes from './routes/pilgrimage.js';
import storeRoutes from './routes/store.js';
import { seedDatabase } from './config/inMemoryDB.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Rate limiting
import rateLimit from 'express-rate-limit';
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use('/api/', apiLimiter);

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Digital Pooja API is running',
    timestamp: new Date().toISOString(),
    mode: 'in-memory (demo)'
  });
});

// API Routes
app.use('/api/user', authRoutes);
app.use('/api/activity', activityRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/festivals', festivalRoutes);
app.use('/api/pilgrimage', pilgrimageRoutes);
app.use('/api/store', storeRoutes);

// Error handling
app.use((err, req, res, next) => {
  console.error('Global error:', err);
  res.status(500).json({
    success: false,
    message: process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err.message
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.url} not found`
  });
});

// Start server
const server = app.listen(PORT, () => {
  console.log(`\n🚀 Digital Pooja API Server`);
  console.log(`📍 Mode: In-Memory (Demo)`);
  console.log(`🔗 URL: http://localhost:${PORT}`);
  console.log(`📚 Health: http://localhost:${PORT}/health\n`);

  // Seed initial data
  try {
    seedDatabase();
  } catch (error) {
    console.error('Seeding error:', error);
  }
});

// Handle uncaught errors
process.on('unhandledRejection', (error) => {
  console.error('Unhandled Rejection:', error);
});

process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

export default server;
