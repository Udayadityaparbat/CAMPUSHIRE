// ==============================
// Import Packages
// ==============================
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config(); // Loads .env from root folder

// ==============================
// Initialize App
// ==============================
const app = express();
const PORT = process.env.PORT || 5000;

// ==============================
// Middleware
// ==============================
app.use(cors());
app.use(bodyParser.json());

// ==============================
// Check if MONGO_URI exists
// ==============================
if (!process.env.MONGO_URI) {
  console.error('❌ MONGO_URI is not defined in .env file!');
  process.exit(1);
}

// ==============================
// MongoDB Connection
// ==============================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB Atlas'))
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1); // Exit process if connection fails
  });

// ==============================
// Define Mongoose Models
// ==============================
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  roll_no: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  created_at: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// ==============================
// Routes
// ==============================

// Root route
app.get('/', (req, res) => {
  res.send('CampusHire backend running!');
});

// Test route: insert a dummy user
app.get('/test', async (req, res) => {
  try {
    const existing = await User.findOne({ email: 'test@kiit.ac.in' });
    if (existing) {
      return res.json({ message: 'Test user already exists!', user: existing });
    }

    const newUser = new User({
      name: 'Test User',
      roll_no: 'KIIT123',
      email: 'test@kiit.ac.in',
      password: 'testpassword'
    });

    const savedUser = await newUser.save();
    res.json({ message: '✅ Test user created successfully!', user: savedUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error creating test user' });
  }
});

// ==============================
// Start Server
// ==============================
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
