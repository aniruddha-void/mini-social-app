const express = require('express');
const Post = require('../models/Post');
const User = require('../models/User');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

const attachAvatarsToPosts = async (posts) => {
  const isArray = Array.isArray(posts);
  const list = isArray ? posts : [posts];
  const usernames = new Set();

  list.forEach((post) => {
    if (post.username) usernames.add(post.username);
    (post.comments || []).forEach((c) => {
      if (c.username) usernames.add(c.username);
    });
  });

  const users = await User.find(
    { username: { $in: Array.from(usernames) } },
    'username avatar'
  ).lean();

  const avatarMap = {};
  users.forEach((u) => {
    avatarMap[u.username] = u.avatar || 'avatar-1';
  });

  const enriched = list.map((post) => {
    const obj = post.toObject ? post.toObject() : { ...post };
    obj.avatar = avatarMap[obj.username] || 'avatar-1';
    obj.comments = (obj.comments || []).map((c) => ({
      ...c,
      avatar: avatarMap[c.username] || 'avatar-1',
    }));
    return obj;
  });

  return isArray ? enriched : enriched[0];
};

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { text, image } = req.body;

    if (!text && !image) {
      return res.status(400).json({ message: 'Post cannot be empty' });
    }

    const post = new Post({
      userId: req.user.id,
      username: req.user.username,
      text: text || '',
      image: image || '',
    });

    const savedPost = await post.save();
    const enrichedPost = await attachAvatarsToPosts(savedPost);
    return res.status(201).json(enrichedPost);
  } catch (err) {
    return res.status(500).json({ message: 'Server error' });
  }
});

router.get('/', async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    const enrichedPosts = await attachAvatarsToPosts(posts);
    return res.json(enrichedPosts);
  } catch (err) {
    return res.status(500).json({ message: 'Server error' });
  }
});

router.put('/:id/like', authMiddleware, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const username = req.user.username;
    if (post.likes.includes(username)) {
      post.likes = post.likes.filter((like) => like !== username);
    } else {
      post.likes.push(username);
    }

    const updatedPost = await post.save();
    const enrichedPost = await attachAvatarsToPosts(updatedPost);
    return res.json(enrichedPost);
  } catch (err) {
    return res.status(500).json({ message: 'Server error' });
  }
});

router.post('/:id/comment', authMiddleware, async (req, res) => {
  try {
    const { commentText } = req.body;

    if (!commentText || !commentText.trim()) {
      return res.status(400).json({ message: 'Comment cannot be empty' });
    }

    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    post.comments.push({
      username: req.user.username,
      commentText,
    });

    const updatedPost = await post.save();
    const enrichedPost = await attachAvatarsToPosts(updatedPost);
    return res.json(enrichedPost);
  } catch (err) {
    return res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.username !== req.user.username) {
      return res.status(403).json({ message: 'You can delete only your own post' });
    }

    await post.deleteOne();
    return res.json({ message: 'Post deleted' });
  } catch (err) {
    return res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
