import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import useSoundEffects from '../../hooks/useSoundEffects';

const Dial = ({ onRotate, disabled = false }) => {
    const [rotation, setRotation] = useState(0);
    const isDragging = useRef(false);
    const startX = useRef(0);
    const startRotation = useRef(0);
    const lastTickRotation = useRef(0);
    const { playTick } = useSoundEffects();

    const handlePointerDown = (e) => {
        if (disabled) return;
        isDragging.current = true;
        startX.current = e.clientX;
        startRotation.current = rotation;
        lastTickRotation.current = rotation;
        e.target.setPointerCapture(e.pointerId);
    };

    const handlePointerMove = (e) => {
        if (!isDragging.current || disabled) return;

        const deltaX = e.clientX - startX.current;
        let newRotation = startRotation.current + (deltaX * 0.5);
        newRotation = Math.max(-90, Math.min(90, newRotation));

        setRotation(newRotation);
        if (onRotate) onRotate(newRotation);

        // Play tick sound every 3 degrees
        if (Math.abs(newRotation - lastTickRotation.current) > 3) {
            playTick();
            lastTickRotation.current = newRotation;
        }
    };

    const handlePointerUp = (e) => {
        isDragging.current = false;
        if (e.target.hasPointerCapture?.(e.pointerId)) {
            e.target.releasePointerCapture(e.pointerId);
        }
    };

    return (
        <>
            {/* Needle - extends UP from center (bottom edge) */}
            <motion.div
                animate={{ rotate: rotation }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="absolute top-0 left-1/2 -translate-x-1/2 z-50"
                style={{
                    width: '3px',
                    height: '50%',
                    transformOrigin: 'bottom center',
                    pointerEvents: 'auto',
                    cursor: disabled ? 'not-allowed' : 'grab'
                }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
            >
                {/* Red needle extending UP */}
                <div
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-2 bg-[#c41e2e] rounded-t-full shadow-md ${disabled ? 'opacity-70' : ''}`}
                    style={{ height: '100%' }}
                />
            </motion.div>
        </>
    );
};

export default Dial;
