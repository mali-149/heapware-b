const mongoose = require('mongoose');

const pendingUserSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
    age: Number,
    token: String,
    createdAt: { type: Date, default: Date.now, expires: 1800 } // 30 mins expiry
});

module.exports = mongoose.model('PendingUser', pendingUserSchema);
