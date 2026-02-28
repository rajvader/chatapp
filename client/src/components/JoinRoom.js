import { useState } from 'react';

const ROOMS = ['General', 'Technology', 'Sports', 'Gaming', 'Random'];

function JoinRoom({ onJoin }) {
  const [username, setUsername] = useState('');
  const [room, setRoom] = useState(ROOMS[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    onJoin({ username: username.trim(), room });
  };

  return (
    <div className="join-container">
      <div className="join-card">
        <h1>💬 ChatApp</h1>
        <form onSubmit={handleSubmit}>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your username"
            required
          />
          <label>Room</label>
          <select value={room} onChange={(e) => setRoom(e.target.value)}>
            {ROOMS.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
          <button type="submit">Join</button>
        </form>
      </div>
    </div>
  );
}

export default JoinRoom;
