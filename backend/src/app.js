const express = require('express');
const cors = require('cors');
const path = require('path');
const authRoutes = require('./routes/authRoutes');
const entryRoutes = require('./routes/entryRoutes');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');
const { SEED_CATEGORY_NODES, SEED_REGION_NODES } = require('./config/constants');

const app = express();

// Security & Cross-Origin Resource Sharing
app.use(
  cors({
    origin: '*',
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);

// Body Parsers
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve Uploaded Media Files statically
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'smriti-kosh-backend',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Helper / Diagnostic endpoint to inspect recognized seed Category & Region Node IDs
app.get('/api/nodes', (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      categories: SEED_CATEGORY_NODES,
      sampleRegions: SEED_REGION_NODES,
      regionFormat: '{countryCode}-{stateCode} (e.g., IN-KA, IN-TN, IN-KL)'
    }
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/entries', entryRoutes);

// Catch 404 and Forward to Error Handler
app.use(notFoundHandler);

// Centralized Error Handling Middleware
app.use(errorHandler);

module.exports = app;
