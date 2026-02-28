import { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

const SERVER_URL = process.env.REACT_APP_SERVER_URL || 'http://localhost:5000';

function Chat({ username, room, onLeave }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const socketRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    const socket = io(SERVER_URL);
    socketRef.current = socket;

    socket.emit('join_room', { username, room });

    socket.on('room_history', (history) => {
      setMessages(history);
    });

    socket.on('receive_message', (message) => {
      setMessages((prev) => [...prev, message]);
    });

    return () => {
      socket.emit('leave_room', { room });
      socket.disconnect();
    };
  }, [username, room]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    socketRef.current.emit('send_message', {
      username,
      room,
      content: input.trim(),
    });
    setInput('');
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h2>#{room}</h2>
        <button className="leave-btn" onClick={onLeave}>Leave Room</button>
      </div>
      <div className="messages-list">
        {messages.map((msg, idx) => (
          <div
            key={msg._id || idx}
            className={`message ${msg.username === username ? 'own' : 'other'}`}
          >
            <span className="msg-sender">{msg.username}</span>
            <span className="msg-content">{msg.content}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <form className="message-form" onSubmit={sendMessage}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default Chat;
