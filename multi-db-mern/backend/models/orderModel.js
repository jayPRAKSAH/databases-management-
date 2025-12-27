const ordersDB = require('../db/ordersDB');
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userId: String,
  productId: String,
  quantity: Number
}, { timestamps: true });

module.exports = ordersDB.model('Order', orderSchema);
