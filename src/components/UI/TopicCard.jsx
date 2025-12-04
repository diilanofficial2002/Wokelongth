import React from 'react';

const TopicCard = ({ leftTopic, rightTopic, isLoading }) => {
    return (
        <div className="flex justify-between items-center w-full max-w-lg bg-[#2a2a4e] p-3 rounded-xl shadow-lg">
            <div className="flex-1 text-center p-2 bg-[#3a3a6e] text-[#5dc1b9] rounded-lg font-bold text-sm sm:text-base">
                ← {isLoading ? "..." : leftTopic}
            </div>

            <div className="mx-3 text-gray-500 font-bold text-xs">VS</div>

            <div className="flex-1 text-center p-2 bg-[#3a3a6e] text-[#e07a38] rounded-lg font-bold text-sm sm:text-base">
                {isLoading ? "..." : rightTopic} →
            </div>
        </div>
    );
};

export default TopicCard;
