import React, { useState, useEffect } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const AuctionCard = ({ item, userId, onBid }) => {
    const [timeLeft, setTimeLeft] = useState('');
    const [isFlashing, setIsFlashing] = useState(false);
    const [flashType, setFlashType] = useState('');

    useEffect(() => {
        setIsFlashing(true);
        const timer = setTimeout(() => setIsFlashing(false), 500);
        return () => clearTimeout(timer);
    }, [item.currentBid]);

    useEffect(() => {
        const interval = setInterval(() => {
            const now = Date.now();
            const end = new Date(item.endTime).getTime();
            const diff = end - now;

            if (diff <= 0) {
                setTimeLeft('Ended');
                clearInterval(interval);
            } else {
                const minutes = Math.floor(diff / 60000);
                const seconds = Math.floor((diff % 60000) / 1000);
                setTimeLeft(`${minutes}:${seconds < 10 ? '0' : ''}${seconds}`);
            }
        }, 1000);
        return () => clearInterval(interval);
    }, [item.endTime]);

    const isWinning = item.lastBidder === userId && userId;
    const isOutbid = !isWinning && userId && item.bids && item.bids.some(b => b.userId === userId);

    return (
        <div className={cn(
            "bg-white rounded-xl shadow-lg p-6 transition-all duration-300 transform hover:scale-105",
            isFlashing && "ring-4 ring-green-400",
            isWinning && "border-2 border-green-500",
            isOutbid && !isWinning && "border-2 border-red-500"
        )}>
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-800">{item.title}</h3>
                {isWinning && (
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-bold uppercase">
                        Winning
                    </span>
                )}
                {isOutbid && !isWinning && (
                    <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-bold uppercase">
                        Outbid
                    </span>
                )}
            </div>

            <div className="space-y-2">
                <div className="flex justify-between items-center">
                    <span className="text-gray-500">Current Bid</span>
                    <span className={cn(
                        "text-2xl font-bold transition-colors duration-300",
                        isFlashing ? "text-green-600" : "text-gray-900"
                    )}>
                        ${item.currentBid}
                    </span>
                </div>

                <div className="flex justify-between items-center">
                    <span className="text-gray-500">Ends In</span>
                    <span className="font-mono text-orange-600 font-medium">
                        {timeLeft}
                    </span>
                </div>
            </div>

            <button
                onClick={() => onBid(item._id, item.currentBid + 10)}
                className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors shadow-md active:transform active:scale-95"
            >
                Bid +$10
            </button>
        </div>
    );
};

export default AuctionCard;
