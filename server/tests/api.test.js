const axios = require('axios');

async function testApiEndpoint() {
  try {
    const response = await axios.get('http://localhost:5001/'); // Assuming default port from app.js
    if (response.status === 200 && response.data === 'Success') {
      console.log('API endpoint test successful! Received:', response.data);
      process.exit(0);
    } else {
      console.error('API endpoint test failed. Status:', response.status, 'Data:', response.data);
      process.exit(1);
    }
  } catch (error) {
    console.error('API endpoint test failed:', error.message);
    process.exit(1);
  }
}

testApiEndpoint();
