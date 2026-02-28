# ChatApp

A real-time React chat application with MongoDB storage, built for MGT 575.

## Tech Stack

- **Frontend**: React (Create React App), Socket.io-client
- **Backend**: Node.js, Express, Socket.io
- **Database**: MongoDB (Mongoose)

## Features

- Real-time messaging via Socket.io
- Multiple chat rooms (General, Technology, Sports, Gaming, Random)
- Message history loaded from MongoDB on room join
- Clean, responsive chat UI

## Getting Started

### Prerequisites

- Node.js (v16+)
- MongoDB running locally or a MongoDB Atlas URI

### Installation

```bash
# Install all dependencies
npm run install-all
```

### Configuration

Copy `.env.example` files and set your values:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

Edit `server/.env`:
```
MONGODB_URI=mongodb://localhost:27017/chatapp
PORT=5000
CLIENT_URL=http://localhost:3000
```

Edit `client/.env`:
```
REACT_APP_SERVER_URL=http://localhost:5000
```

### Running the App

```bash
# Run both server and client concurrently
npm run dev

# Or run separately:
npm run server   # starts backend on port 5000
npm run client   # starts frontend on port 3000
```

### Running Tests

```bash
npm test   # runs server-side Jest tests
```

## Project Structure

```
chatapp/
├── client/                  # React frontend
│   └── src/
│       ├── components/
│       │   ├── Chat.js      # Real-time chat component
│       │   └── JoinRoom.js  # Room join form
│       ├── App.js
│       └── App.css
└── server/                  # Express backend
    ├── models/
    │   ├── Message.js       # Mongoose message schema
    │   └── Room.js          # Mongoose room schema
    ├── routes/
    │   ├── messages.js      # REST API for messages
    │   └── rooms.js         # REST API for rooms
    ├── __tests__/
    │   └── routes.test.js   # Jest API tests
    └── index.js             # Server entry point
```