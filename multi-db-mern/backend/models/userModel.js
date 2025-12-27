const usersDB = require('../db/usersDB');
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: String
}, { timestamps: true });

module.exports = usersDB.model('User', userSchema);
