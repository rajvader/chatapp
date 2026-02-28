import { useState } from 'react';
import './App.css';
import JoinRoom from './components/JoinRoom';
import Chat from './components/Chat';

function App() {
  const [user, setUser] = useState(null);

  const handleJoin = ({ username, room }) => {
    setUser({ username, room });
  };

  const handleLeave = () => {
    setUser(null);
  };

  return (
    <div className="App">
      {user ? (
        <Chat username={user.username} room={user.room} onLeave={handleLeave} />
      ) : (
        <JoinRoom onJoin={handleJoin} />
      )}
    </div>
  );
}

export default App;
