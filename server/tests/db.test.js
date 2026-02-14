require('dotenv').config({ path: '../../.env' }); // Adjusted path for the test file
const mongoose = require('mongoose');
const config = require('../config/config');

async function testDbConnection() {
  try {
    await mongoose.connect(config.localDB, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('MongoDB connection successful!');
    await mongoose.disconnect();
    console.log('MongoDB disconnected.');
    process.exit(0);
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
}

testDbConnection();
