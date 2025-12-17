// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');
const db = require('./db')

// Routes
const complaintRoutes = require('./routes/complaintRoutes');
const adminRoute = require('./routes/adminRoute');


// Express setup
const app = express();
app.use(cors());

// ✅ Body parser (must be before routes)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log('✅ Created uploads directory');
}

// ✅ Static files
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ✅ Routes
app.use('/api', complaintRoutes);
app.use('/admin', adminRoute);



// ✅ Error handler (shows real reason instead of “unknown error”)
app.use((err, req, res, next) => {
  console.error('❌ Unhandled error:', err.stack || err);
  res.status(500).json({
    message: err.message || 'Unknown server error',
    stack: process.env.NODE_ENV !== 'production' ? err.stack : undefined,
  });
});

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
