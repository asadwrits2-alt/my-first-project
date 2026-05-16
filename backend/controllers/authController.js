const User = require('../models/User');
const { generateToken, sendResponse, handleError } = require('../utils/helpers');

const register = async (req, res) => {
  try {
    const { name, email, phone, password, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return sendResponse(res, 400, 'Email already registered');
    }

    const user = new User({ name, email, phone, password, role });
    await user.save();

    const token = generateToken(user);
    sendResponse(res, 201, 'User registered successfully', {
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
      token,
    });
  } catch (error) {
    handleError(res, error);
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return sendResponse(res, 401, 'Invalid credentials');
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return sendResponse(res, 401, 'Invalid credentials');
    }

    user.lastLogin = new Date();
    await user.save();

    const token = generateToken(user);
    sendResponse(res, 200, 'Login successful', {
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
      token,
    });
  } catch (error) {
    handleError(res, error);
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    sendResponse(res, 200, 'Profile retrieved', user);
  } catch (error) {
    handleError(res, error);
  }
};

const updateProfile = async (req, res) => {
  try {
    const { name, phone, profilePicture } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, phone, profilePicture },
      { new: true }
    ).select('-password');
    sendResponse(res, 200, 'Profile updated', user);
  } catch (error) {
    handleError(res, error);
  }
};

module.exports = { register, login, getProfile, updateProfile };
