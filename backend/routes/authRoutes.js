const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

const VALID_AVATARS = [
  'avatar-1',
  'avatar-2',
  'avatar-3',
  'avatar-4',
  'avatar-5',
  'avatar-6',
  'avatar-7',
  'avatar-8',
];

const sanitizeAvatar = (avatar) =>
  VALID_AVATARS.includes(avatar) ? avatar : 'avatar-1';

router.post('/signup', async (req, res) => {
  try {
    const { name, username, email, password, avatar } = req.body;

    if (!name || !username || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      return res.status(400).json({ message: 'Username already taken' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const safeAvatar = sanitizeAvatar(avatar);

    const user = new User({
      name,
      username,
      email,
      password: hashedPassword,
      avatar: safeAvatar,
    });

    await user.save();

    return res.status(201).json({
      message: 'Signup successful',
      user: {
        id: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
      },
    });
  } catch (err) {
    return res.status(500).json({ message: 'Server error' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    const userAvatar = sanitizeAvatar(user.avatar);

    return res.json({
      token,
      username: user.username,
      name: user.name,
      avatar: userAvatar,
      user: {
        id: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        avatar: userAvatar,
      },
    });
  } catch (err) {
    return res.status(500).json({ message: 'Server error' });
  }
});

router.patch('/avatar', authMiddleware, async (req, res) => {
  try {
    const { avatar } = req.body;
    if (!VALID_AVATARS.includes(avatar)) {
      return res.status(400).json({ message: 'Invalid avatar' });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { avatar },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const userAvatar = sanitizeAvatar(user.avatar);
    return res.json({
      avatar: userAvatar,
      user: {
        id: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        avatar: userAvatar,
      },
    });
  } catch (err) {
    return res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
