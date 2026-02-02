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
