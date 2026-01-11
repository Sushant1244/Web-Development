const User = require('../models/userModel.js');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')
const addUser = async (req, res) => {
  try {
    const { username, email, password } = req.body || {};

    if (!username || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingUser = await User.findOne({ where: { username } });
    const existingEmail = await User.findOne({ where: { email } });
    if (existingUser || existingEmail) {
      return res.status(409).json({ message: 'User with this username or email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({ username, email, password: hashedPassword });
  const created = newUser.toJSON();
  delete created.password;

  return res.status(201).json({ message: 'User created successfully', user: created });
  } catch (error) {
    console.error('Error in addUser:', error);
    return res.status(500).json({ message: 'Error creating user', error: error.message });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({ attributes: { exclude: ['password'] } });
    return res.status(200).json({ users, message: 'All users fetched successfully' });
  } catch (error) {
    console.error('Error in getAllUsers:', error);
    return res.status(500).json({ message: 'Error fetching users', error: error.message });
  }
};

const getUserById = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) return res.status(400).json({ message: 'Missing id parameter' });

    const user = await User.findByPk(id, { attributes: { exclude: ['password'] } });
    if (!user) return res.status(404).json({ message: 'User not found' });

    return res.status(200).json({ user, message: 'User fetched successfully' });
  } catch (error) {
    console.error('Error in getUserById:', error);
    return res.status(500).json({ message: 'Error fetching user', error: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required' });

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: 'Invalid email or password' });

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) return res.status(401).json({ message: 'Invalid email or password' });

    const token = jwt.sign(
      {id: user.id, role: user.role, username: user.username, email: user.email,},
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    const loggedIn = user.toJSON();
    delete loggedIn.password;

    return res.status(200).json({ message: 'Login successful', token, user: loggedIn });
  } catch (error) {
    console.error('Error in loginUser:', error);
    return res.status(500).json({ message: 'Error logging in', error: error.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) return res.status(400).json({ message: 'Missing id parameter' });

    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ message: 'Request body is required' });
    }

    const { username, email, password } = req.body;

    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (username && username !== user.username) {
      const exists = await User.findOne({ where: { username } });
      if (exists) return res.status(409).json({ message: 'Username already taken' });
    }

    if (email && email !== user.email) {
      const existsEmail = await User.findOne({ where: { email } });
      if (existsEmail) return res.status(409).json({ message: 'Email already taken' });
    }

    let hashedPassword = user.password;
    if (password) hashedPassword = await bcrypt.hash(password, 10);

    await user.update({ username: username || user.username, email: email || user.email, password: hashedPassword });
  const updated = user.toJSON();
  delete updated.password;

  return res.status(200).json({ message: 'User updated successfully', user: updated });
  } catch (error) {
    console.error('Error in updateUser:', error);
    return res.status(500).json({ message: 'Error updating user', error: error.message });
  }
};

// Simple in-memory reset token store for development. Use persistent store in prod.
const resetTokens = new Map();

const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body || {};
    if (!email) return res.status(400).json({ message: 'Email is required' });

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const token = Math.random().toString(36).slice(2, 12);
    // store token with expiration (10 minutes)
    resetTokens.set(token, { userId: user.id, expires: Date.now() + 10 * 60 * 1000 });

    // In production, email the token. For dev, return it in response so UI can use it.
    return res.status(200).json({ message: 'Reset token generated (dev)', token });
  } catch (error) {
    console.error('Error in forgotPassword:', error);
    return res.status(500).json({ message: 'Error generating reset token', error: error.message });
  }
};

const resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body || {};
    if (!token || !password) return res.status(400).json({ message: 'Token and password are required' });

    const entry = resetTokens.get(token);
    if (!entry || entry.expires < Date.now()) return res.status(400).json({ message: 'Invalid or expired token' });

    const user = await User.findByPk(entry.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const hashed = await bcrypt.hash(password, 10);
    await user.update({ password: hashed });

    // remove token
    resetTokens.delete(token);

    return res.status(200).json({ message: 'Password reset successful' });
  } catch (error) {
    console.error('Error in resetPassword:', error);
    return res.status(500).json({ message: 'Error resetting password', error: error.message });
  }
};

module.exports = { addUser, getAllUsers, getUserById, loginUser, updateUser, forgotPassword, resetPassword };
