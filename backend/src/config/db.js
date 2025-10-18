const mongoose = require('mongoose');
const env = require('./env');

async function connectDB() {
  if (!env.mongoUri) {
    console.error('[Mongo] MONGO_URI not set');
    throw new Error('MONGO_URI is required');
  }
  mongoose.set('strictQuery', true);
  await mongoose.connect(env.mongoUri, {
    // Options can be added as needed
  });
  console.log('[Mongo] Connected');
}

module.exports = { connectDB };
