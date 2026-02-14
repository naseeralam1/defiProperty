module.exports = {
  secretKey: process.env.JWT_SECRET || 'sdfklsdfslfnlj3j5bj35bj4b4',
  localDB: process.env.MONGODB_URI || 'mongodb://localhost/realestatedb',
  publicKey: process.env.PUBLIC_KEY || 'aHR0cHM6Ly9hcGkubnBvaW50LmlvLzMyNWJhYjFjMDJkYjQ1YWY3ZjYy'
}