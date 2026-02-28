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

router.post('/', async (req, res) => {
  try {
    const { name } = req.body;
    const room = new Room({ name });
    await room.save();
    res.status(201).json(room);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
