const mongoose = require('mongoose');

const bidSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
    },
    amount: {
        type: Number,
        required: true,
    },
    timestamp: {
        type: Date,
        default: Date.now,
    },
});

const itemSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    startPrice: {
        type: Number,
        required: true,
    },
    currentBid: {
        type: Number,
        required: true,
    },
    endTime: {
        type: Date,
        required: true,
    },
    lastBidder: {
        type: String,
        default: null,
    },
    bids: [bidSchema],
});

itemSchema.index({ endTime: 1 });

module.exports = mongoose.model('Item', itemSchema);
