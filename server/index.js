require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const mongoose = require('mongoose');
const { Server } = require('socket.io');
const messageRoutes = require('./routes/messages');
const roomRoutes = require('./routes/rooms');
const Message = require('./models/Message');

const app = express();
const server = http.createServer(app);

const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:3000';

const io = new Server(server, {
  cors: {
    origin: CLIENT_URL,
    methods: ['GET', 'POST'],
  },
});

app.use(cors({ origin: CLIENT_URL }));
app.use(express.json());

app.use('/api/messages', messageRoutes);
app.use('/api/rooms', roomRoutes);

mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/chatapp')
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));

io.on('connection', (socket) => {
  socket.on('join_room', async ({ username, room }) => {
    socket.join(room);
    try {
      const messages = await Message.find({ room }).sort({ createdAt: 1 }).limit(50);
      socket.emit('room_history', messages);
    } catch (err) {
      console.error('Error fetching room history:', err);
      socket.emit('error', { message: 'Failed to load room history' });
    }
  });

  socket.on('leave_room', ({ room }) => {
    socket.leave(room);
  });

  socket.on('send_message', async (data) => {
    const { username, room, content } = data;
    try {
      const message = new Message({ username, room, content });
      await message.save();
      io.to(room).emit('receive_message', message);
    } catch (err) {
      console.error('Error saving message:', err);
      socket.emit('error', { message: 'Failed to send message' });
    }
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = { app, server };
