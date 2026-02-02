const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Item = require('./models/Item');

dotenv.config();
connectDB();

const seedData = [
    {
        title: 'Vintage 1965 Shelby Cobra',
        startPrice: 100000,
        currentBid: 100000,
        endTime: new Date(Date.now() + 1000 * 60 * 60 * 24),
    },
    {
        title: 'Signed Michael Jordan Jersey',
        startPrice: 500,
        currentBid: 500,
        endTime: new Date(Date.now() + 1000 * 60 * 5),
    },
    {
        title: 'Rare Pokémon Card Collection',
        startPrice: 2000,
        currentBid: 2000,
        endTime: new Date(Date.now() + 1000 * 60 * 60),
    },
    {
        title: 'Rolex Submariner Watch',
        startPrice: 8000,
        currentBid: 8000,
        endTime: new Date(Date.now() + 1000 * 30),
    },
];

const seedDB = async () => {
    try {
        await Item.deleteMany({});
        await Item.insertMany(seedData);
        console.log('Data Seeded Successfully');
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedDB();
