import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import useSoundEffects from '../../hooks/useSoundEffects';

const CoverScreen = ({ isOpen, onToggle, showPeekHint = false }) => {
    const { playWhoosh } = useSoundEffects();

    // Play sound when cover state changes
    useEffect(() => {
        playWhoosh();
    }, [isOpen, playWhoosh]);

    return (
        <div className="absolute inset-0 w-full h-full z-20 pointer-events-none overflow-hidden">
            {/* The Cover - slides DOWN to reveal */}
            <motion.div
                initial={{ y: 0 }}
                animate={{ y: isOpen ? "100%" : "0%" }}
                transition={{ type: "spring", stiffness: 80, damping: 20 }}
                className="absolute inset-0 w-full h-full pointer-events-auto cursor-pointer"
                onClick={onToggle}
            >
                {/* Full circle background (only top half visible) */}
                <div
                    className="absolute top-0 left-0 w-full rounded-full bg-[#1a2d3d]"
                    style={{ paddingBottom: '100%' }}
                >
                    {/* Galaxy Texture (Stars) */}
                    <div className="absolute inset-0 rounded-full opacity-40"
                        style={{
                            backgroundImage: 'radial-gradient(white 1px, transparent 1px), radial-gradient(white 0.5px, transparent 0.5px)',
                            backgroundSize: '30px 30px, 15px 15px',
                            backgroundPosition: '0 0, 7px 7px'
                        }}
                    />
                </div>

                {/* Hint Text */}
                <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center gap-2">
                    <div className="w-12 h-1 bg-[#5dc1b9] rounded-full opacity-60" />
                    <span className="text-[#5dc1b9] text-sm font-bold tracking-widest uppercase opacity-80">
                        {showPeekHint ? "PEEK" : "TAP"}
                    </span>
                    <div className="w-8 h-1 bg-[#5dc1b9] rounded-full opacity-60" />
                </div>
            </motion.div>
        </div>
    );
};

export default CoverScreen;
