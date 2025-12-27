const mongoose = require('mongoose');

const productsDB = mongoose.createConnection('mongodb://localhost:27017/productsDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

productsDB.on('connected', () => {
  console.log('✅ Connected to productsDB');
});

productsDB.on('error', (err) => {
  console.error('❌ productsDB connection error:', err);
});

module.exports = productsDB;
