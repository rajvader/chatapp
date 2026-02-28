const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const Message = require('../models/Message');

const limiter = rateLimit({ windowMs: 60 * 1000, max: 60 });

router.get('/:room', limiter, async (req, res) => {
  try {
    const messages = await Message.find({ room: req.params.room })
      .sort({ createdAt: 1 })
      .limit(50);
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', limiter, async (req, res) => {
  try {
    const { username, room, content } = req.body;
    if (!username || typeof username !== 'string' || !username.trim()) {
      return res.status(400).json({ error: 'Username is required' });
    }
    if (!room || typeof room !== 'string' || !room.trim()) {
      return res.status(400).json({ error: 'Room is required' });
    }
    if (!content || typeof content !== 'string' || !content.trim()) {
      return res.status(400).json({ error: 'Content is required' });
    }
    if (username.trim().length > 50) {
      return res.status(400).json({ error: 'Username must be 50 characters or fewer' });
    }
    if (content.trim().length > 1000) {
      return res.status(400).json({ error: 'Message must be 1000 characters or fewer' });
    }
    const message = new Message({ username: username.trim(), room: room.trim(), content: content.trim() });
    await message.save();
    res.status(201).json(message);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
