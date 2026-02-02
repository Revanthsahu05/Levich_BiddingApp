import React, { useEffect, useState, useRef } from 'react';
import io from 'socket.io-client';
import AuctionCard from './components/AuctionCard';
import { Toaster, toast } from 'react-hot-toast';


const SOCKET_URL = 'https://levich-biddingapp-4.onrender.com';

function App() {
  const [items, setItems] = useState([]);
  const [userId, setUserId] = useState('');
  const socketRef = useRef();

  useEffect(() => {
    const storedId = localStorage.getItem('userId') || `user_${Math.floor(Math.random() * 10000)}`;
    localStorage.setItem('userId', storedId);
    setUserId(storedId);

    fetch(`${SOCKET_URL}/items`)
      .then(res => res.json())
      .then(data => setItems(data))
      .catch(err => console.error(err));

    socketRef.current = io(SOCKET_URL);
    const socket = socketRef.current;

    socket.on('connect', () => {
      console.log('Connected to server');
    });

    socket.on('update_bid', (updatedItem) => {
      setItems(prevItems => prevItems.map(item =>
        item._id === updatedItem.itemId
          ? { ...item, ...updatedItem }
          : item
      ));
    });

    socket.on('error', (data) => {
      alert(data.message);
    });

    return () => socket.disconnect();
  }, []);

  const handleBid = (itemId, amount) => {
    if (!socketRef.current) return;
    socketRef.current.emit('place_bid', { itemId, amount, userId });
  };

  return (
    <div className="min-h-screen p-8">
      <Toaster position="top-center" reverseOrder={false} />
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 flex justify-between items-center">
          <h1 className="text-4xl font-extrabold text-blue-900 tracking-tight">
            Live<span className="text-blue-600">Bid</span>
          </h1>
          <div className="text-sm text-gray-500">
            User: <span className="font-mono font-bold">{userId}</span>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map(item => (
            <AuctionCard
              key={item._id}
              item={item}
              userId={userId}
              onBid={handleBid}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
