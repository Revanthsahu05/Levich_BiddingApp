A real-time auction platform built with **Node.js, Express, Socket.io, MongoDB** (Backend) and **React, TailwindCSS** (Frontend).

## Features
- **Real-Time Bidding**: Instant bid updates across all connected clients.
- **Race Condition Handling**: Utilizes MongoDB Atomic Updates (`findOneAndUpdate`) to ensure concurrent bids are handled correctly.
- **Live Countdown**: Server-synced timers for all items.
- **Visual Feedback**: Green flash for new bids, Red border for "Outbid" state, Winning badge.

## Tech Stack
- **Backend**: Node.js, Express, Socket.io, Mongoose, MongoDB.
- **Frontend**: Vite, React, TailwindCSS, Socket.io-client.
- **Database**: MongoDB (local or Atlas).
- **DevOps**: Docker, Docker Compose.

## Prerequisites
- Node.js (v16+)
- MongoDB (running locally on port 27017) OR Docker.

## Getting Started (Local)

1. **Clone the repository**

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   # Create .env file (optional, defaults provided)
   # MONGO_URI=mongodb://localhost:27017/levich_bid
   npm run seed  # Seed initial auction items
   npm run dev   # Start server on port 5000
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev   # Start client on port 5173
   ```

4. **Visit** `http://localhost:5173`

## Running with Docker

1. Ensure Docker Desktop is running.
2. Run:
   ```bash
   docker-compose up --build
   ```
   This will spin up MongoDB, Backend, and Frontend (if added to compose).
   *Note: Currently docker-compose is configured for Mongo + Backend. Frontend can be run locally or added.*

## Assessment Criteria Handling

- **Code Quality**: Modular structure (Controllers/Models separate from Server logic).
- **Synchronization**: Client syncs with server time on connection; Timers calculate remaining time based on `endTime`.
- **Race Condition**: 
    - Implemented in `backend/server.js` inside `socket.on('place_bid')`.
    - Query checks `{ _id: itemId, currentBid: { $lt: amount } }`.
    - If condition fails (someone else bit higher), the update returns `null`, and an error is sent to the client.

## Deployment (Render/Vercel)

- **Backend**: Deploy `backend/` to Render/Railway. Set `MONGO_URI` env var (use MongoDB Atlas).
- **Frontend**: Deploy `frontend/` to Vercel/Netlify. Update `SOCKET_URL` in `App.jsx` to the deployed backend URL.
