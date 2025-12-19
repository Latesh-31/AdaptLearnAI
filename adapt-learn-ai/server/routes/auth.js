const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { validate, schemas } = require('../utils/validation');
const { errorResponse, asyncHandler } = require('../utils/errorHandler');

const router = express.Router();

router.post('/register', validate(schemas.register), asyncHandler(async (req, res) => {
  const { username, email, password, role } = req.body;

  const existingEmail = await User.findOne({ email });
  if (existingEmail) {
    return res.status(409).json(
      errorResponse('EMAIL_EXISTS', 'Email is already registered')
    );
  }

  const existingUsername = await User.findOne({ username });
  if (existingUsername) {
    return res.status(409).json(
      errorResponse('USERNAME_EXISTS', 'Username is already taken')
    );
  }

  const user = new User({
    username,
    email,
    password,
    role: role || 'student',
  });

  await user.save();

  const payload = {
    user: {
      id: user.id,
      role: user.role,
    },
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: '24h',
  });

  res.status(201).json({
    msg: 'Registration successful',
    token,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
    },
  });
}));

router.post('/login', validate(schemas.login), asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json(
      errorResponse('INVALID_CREDENTIALS', 'Invalid email or password')
    );
  }

  const isMatch = await user.matchPassword(password);
  if (!isMatch) {
    return res.status(401).json(
      errorResponse('INVALID_CREDENTIALS', 'Invalid email or password')
    );
  }

  const payload = {
    user: {
      id: user.id,
      role: user.role,
    },
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: '24h',
  });

  res.json({
    msg: 'Login successful',
    token,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
    },
  });
}));

module.exports = router;
