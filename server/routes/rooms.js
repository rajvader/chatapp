const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const Room = require('../models/Room');

const limiter = rateLimit({ windowMs: 60 * 1000, max: 60 });

router.get('/', limiter, async (req, res) => {
  try {
    const rooms = await Room.find().sort({ createdAt: 1 });
    res.json(rooms);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', limiter, async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ error: 'Room name is required' });
    }
    if (name.trim().length > 50) {
      return res.status(400).json({ error: 'Room name must be 50 characters or fewer' });
    }
    const room = new Room({ name: name.trim() });
    await room.save();
    res.status(201).json(room);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
