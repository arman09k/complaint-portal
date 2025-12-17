// db.js
const mongoose = require('mongoose');
require('dotenv').config();

const mongoURL = process.env.MONGO_URL; // make sure it's defined in .env

mongoose.connect(mongoURL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

const db = mongoose.connection;
console.log("Connecting to MongoDB at:", process.env.MONGO_URL);


db.on('connected', () => {
    console.log('✅ Connected to MongoDB');
});

db.on('error', (err) => {
    console.error('❌ MongoDB connection error:', err);
});

db.on('disconnected', () => {
    console.log('❌ MongoDB disconnected');
});

module.exports = db;
