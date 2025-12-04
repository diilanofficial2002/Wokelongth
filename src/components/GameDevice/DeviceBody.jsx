import React, { useRef, useState, useEffect } from 'react';
import useSoundEffects from '../../hooks/useSoundEffects';

const DeviceBody = ({ children, onScoreRotate, isPsychicPhase, wheelRotation = 0 }) => {
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startAngle = useRef(0);
  const lastTickAngle = useRef(0);
  const { playSpin } = useSoundEffects();

  const handlePointerDown = (e) => {
    if (!isPsychicPhase) return;
    isDragging.current = true;
    startX.current = e.clientX;
    startAngle.current = wheelRotation;
    lastTickAngle.current = wheelRotation;
    e.target.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging.current || !isPsychicPhase) return;

    const deltaX = e.clientX - startX.current;
    // Sensitivity: how many degrees per pixel?
    const sensitivity = 0.5;
    let newAngle = startAngle.current + (deltaX * sensitivity);

    // No clamping for 360 rotation
    // newAngle = Math.max(-90, Math.min(90, newAngle));

    if (onScoreRotate) {
      onScoreRotate(newAngle);
    }

    // Play sound every few degrees
    if (Math.abs(newAngle - lastTickAngle.current) > 5) {
      playSpin();
      lastTickAngle.current = newAngle;
    }
  };

  const handlePointerUp = (e) => {
    isDragging.current = false;
    if (e.target.releasePointerCapture) {
      e.target.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div className="relative w-full max-w-[550px] flex flex-col items-center">
      {/* Semicircle Container - shows only TOP half */}
      <div className="relative w-full aspect-[2/1] overflow-hidden">
        {/* Full circle positioned so only TOP half is visible */}
        <div
          className="absolute top-0 left-0 w-full"
          style={{ paddingBottom: '100%' }}
        >
          {/* Outer scalloped ring - INTERACTIVE */}
          <div
            className={`absolute inset-0 rounded-full bg-[#e8e4dc] border-8 border-[#d4d0c8] ${isPsychicPhase ? 'cursor-grab active:cursor-grabbing' : ''}`}
            style={{
              backgroundImage: 'repeating-conic-gradient(from 0deg, #e8e4dc 0deg 5deg, #d4d0c8 5deg 10deg)',
              // We rotate the ring visually to match the score position
              transform: `rotate(${wheelRotation}deg)`,
              transition: isDragging.current ? 'none' : 'transform 0.3s ease-out'
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
          />

          {/* Inner teal game area */}
          <div className="absolute inset-[6%] rounded-full bg-[#5dc1b9] overflow-visible pointer-events-none">
            {children}
          </div>
        </div>
      </div>

      {/* Space for knob below */}
      <div className="h-8" />
      {/* Red circle frame at center of full circle (bottom edge of visible area) - INSIDE */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-16 border-3 border-[#e85d5d] rounded-full z-99 pointer-events-none bg-[#c41e2e]" />

    </div>
  );
};

export default DeviceBody;
