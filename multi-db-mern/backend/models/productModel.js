const productsDB = require('../db/productsDB');
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: String,
  price: Number
}, { timestamps: true });

module.exports = productsDB.model('Product', productSchema);
