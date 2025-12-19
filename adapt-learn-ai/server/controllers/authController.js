const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { ERROR_CODES, errorResponse } = require('../utils/errorCodes');
const { registerSchema, loginSchema } = require('../utils/validation');

const generateToken = (userId, role) => {
  return jwt.sign(
    { user: { id: userId, role } },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );
};

const register = async (req, res) => {
  try {
    const { error, value } = registerSchema.validate(req.body, { abortEarly: false });
    
    if (error) {
      const details = error.details.map(detail => ({
        field: detail.path[0],
        message: detail.message
      }));
      return res.status(400).json(
        errorResponse(ERROR_CODES.VALIDATION_ERROR, 'Validation failed', details)
      );
    }

    const { username, email, password, role } = value;

    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json(
        errorResponse(ERROR_CODES.AUTH_USER_EXISTS, 'A user with this email already exists')
      );
    }

    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      return res.status(400).json(
        errorResponse(ERROR_CODES.AUTH_USER_EXISTS, 'A user with this username already exists')
      );
    }

    const user = new User({
      username,
      email,
      password,
      role: role || 'student'
    });

    await user.save();

    const token = generateToken(user.id, user.role);

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      data: {
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          role: user.role
        }
      }
    });

  } catch (err) {
    console.error('Registration error:', err);
    
    if (err.code === 11000) {
      return res.status(400).json(
        errorResponse(ERROR_CODES.AUTH_USER_EXISTS, 'Duplicate field value entered')
      );
    }

    res.status(500).json(
      errorResponse(ERROR_CODES.SERVER_ERROR, 'Server error during registration')
    );
  }
};

const login = async (req, res) => {
  try {
    const { error, value } = loginSchema.validate(req.body, { abortEarly: false });
    
    if (error) {
      const details = error.details.map(detail => ({
        field: detail.path[0],
        message: detail.message
      }));
      return res.status(400).json(
        errorResponse(ERROR_CODES.VALIDATION_ERROR, 'Validation failed', details)
      );
    }

    const { email, password } = value;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json(
        errorResponse(ERROR_CODES.AUTH_INVALID_CREDENTIALS, 'Invalid email or password')
      );
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json(
        errorResponse(ERROR_CODES.AUTH_INVALID_CREDENTIALS, 'Invalid email or password')
      );
    }

    const token = generateToken(user.id, user.role);

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          role: user.role
        }
      }
    });

  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json(
      errorResponse(ERROR_CODES.SERVER_ERROR, 'Server error during login')
    );
  }
};

module.exports = {
  register,
  login
};
