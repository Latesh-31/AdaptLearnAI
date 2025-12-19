const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// @route   POST /api/auth/register
// @desc    Register user
// @access  Public
router.post('/register', async (req, res) => {
  const { username, email, password, role } = req.body;

  // Basic validation
  if (!username || !email || !password) {
    return res.status(400).json({ msg: 'Please enter all required fields' });
  }

  try {
    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ msg: 'User with this email already exists' });
    }

    user = await User.findOne({ username });
    if (user) {
      return res.status(400).json({ msg: 'User with this username already exists' });
    }

    // Create new user (password hashing handled by pre-save hook in User model)
    user = new User({
      username,
      email,
      password,
      role: role || 'student'
    });

    await user.save();

    // Generate JWT token
    const payload = {
      user: {
        id: user.id,
        role: user.role
      }
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '1h' },
      (err, token) => {
        if (err) throw err;
        res.status(201).json({ 
          msg: 'Registration successful', 
          token, 
          user: { id: user.id, username: user.username, email: user.email, role: user.role }
        });
      }
    );

  } catch (err) {
    console.error(err.message);
    // Handle Mongoose validation errors or duplicate key errors more gracefully
    if (err.code === 11000) {
        return res.status(400).json({ msg: 'Duplicate field value entered' });
    }
    res.status(500).json({ msg: 'Server error during registration' });
  }
});

// @route   POST /api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  // Basic validation
  if (!email || !password) {
    return res.status(400).json({ msg: 'Please enter all credentials' });
  }

  try {
    // Check if user exists by email
    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    // Compare passwords using the method defined in the User model
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    // Generate JWT token
    const payload = {
      user: {
        id: user.id,
        role: user.role
      }
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '1h' },
      (err, token) => {
        if (err) throw err;
        res.json({ 
          msg: 'Login successful', 
          token, 
          user: { id: user.id, username: user.username, email: user.email, role: user.role }
        });
      }
    );

  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server error during login' });
  }
});

// Example of a protected route that would use authMiddleware
// router.get('/protected', authMiddleware, (req, res) => {
//   res.json({ msg: `Welcome ${req.user.role}! You accessed a protected route. User ID: ${req.user.id}` });
// });

module.exports = router;