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

router.post('/', async (req, res) => {
  try {
    const { username, room, content } = req.body;
    const message = new Message({ username, room, content });
    await message.save();
    res.status(201).json(message);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
