const mongoose = require('mongoose');

const usersDB = mongoose.createConnection('mongodb://localhost:27017/usersDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

usersDB.on('connected', () => {
  console.log('✅ Connected to usersDB');
});

usersDB.on('error', (err) => {
  console.error('❌ usersDB connection error:', err);
});

module.exports = usersDB;
