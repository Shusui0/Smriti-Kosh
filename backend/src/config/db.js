/**
 * Database Connection Configuration (MongoDB via Mongoose)
 */
const mongoose = require('mongoose');

const connectDB = async () => {
  const dbURI = process.env.DB_URI || 'mongodb://127.0.0.1:27017/smriti_kosh';

  try {
    const conn = await mongoose.connect(dbURI, {
      serverSelectionTimeoutMS: 5000,
      autoIndex: true
    });

    console.log(`[MongoDB] Connected successfully to: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error) {
    console.error(`[MongoDB] Connection error: ${error.message}`);
    // In dev mode, provide descriptive advice
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[MongoDB] Ensure MongoDB daemon is running locally (mongod) or provide a valid Atlas DB_URI in .env');
    }
    // We throw or handle gracefully depending on caller
    throw error;
  }
};

module.exports = connectDB;
