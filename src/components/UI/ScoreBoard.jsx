import React from 'react';

const ScoreBoard = ({ score }) => {
    return (
        <div className="bg-[#5dc1b9] px-4 py-1.5 rounded-full shadow-md font-bold text-white text-lg">
            {score} คะแนน
        </div>
    );
};

export default ScoreBoard;
