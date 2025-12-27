const mongoose = require('mongoose');

const ordersDB = mongoose.createConnection('mongodb://localhost:27017/ordersDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

ordersDB.on('connected', () => {
  console.log('✅ Connected to ordersDB');
});

ordersDB.on('error', (err) => {
  console.error('❌ ordersDB connection error:', err);
});

module.exports = ordersDB;
