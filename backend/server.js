const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const Item = require('./models/Item');

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST']
    }
});


app.get('/items', async (req, res) => {
    try {
        const items = await Item.find({});
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});


io.on('connection', (socket) => {
    console.log('User Connected:', socket.id);


    socket.emit('server_time', { time: Date.now() });

    socket.on('place_bid', async ({ itemId, amount, userId }) => {
        try {
            const parsedAmount = parseFloat(amount);
            const now = new Date();


            const updatedItem = await Item.findOneAndUpdate(
                {
                    _id: itemId,
                    currentBid: { $lt: parsedAmount },
                    endTime: { $gt: now }
                },
                {
                    $set: {
                        currentBid: parsedAmount,
                        lastBidder: userId
                    },
                    $push: {
                        bids: {
                            userId: userId,
                            amount: parsedAmount,
                            timestamp: now
                        }
                    }
                },
                { new: true }
            );

            if (updatedItem) {
                io.emit('update_bid', {
                    itemId: updatedItem._id,
                    currentBid: updatedItem.currentBid,
                    lastBidder: updatedItem.lastBidder,
                    endTime: updatedItem.endTime
                });
            } else {
                const item = await Item.findById(itemId);
                if (!item) {
                    socket.emit('error', { message: 'Item not found' });
                } else if (new Date(item.endTime) <= now) {
                    socket.emit('error', { message: 'Auction ended' });
                } else {
                    socket.emit('error', { message: 'Outbid! Someone placed a higher bid.' });
                }
            }

        } catch (error) {
            console.error(error);
            socket.emit('error', { message: 'Server Error processing bid' });
        }
    });

    socket.on('disconnect', () => {
        console.log('User Disconnected', socket.id);
    });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
