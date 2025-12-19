require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const helmet = require('helmet');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const authMiddleware = require('./middleware/authMiddleware'); // Import for potential protected routes

const app = express();

// Connect to MongoDB Atlas
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected...');
  } catch (err) {
    console.error(`MongoDB connection error: ${err.message}`);
    // Exit process with failure
    process.exit(1);
  }
};
connectDB();

// Middleware
app.use(express.json()); // Body parser for JSON requests
app.use(helmet());       // Secure HTTP headers
app.use(cors());         // Enable CORS for all routes (adjust origins in production for better security)

// Define Routes
app.use('/api/auth', authRoutes);

// Example of a protected route using authMiddleware
app.get('/api/protected', authMiddleware, (req, res) => {
  res.json({ msg: `Welcome ${req.user.role}! You accessed a protected route. Your user ID is ${req.user.id}.` });
});

// Simple root route
app.get('/', (req, res) => {
  res.send('AdaptLearn AI API is running...');
});

// Global error handling middleware (optional, but good practice)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ msg: 'Something broke on the server!' });
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => console.log(`Server started on port http://localhost:${PORT}`));