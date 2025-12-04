import React from 'react';

const DeviceBody = ({ children }) => {
  return (
    <div className="relative w-full max-w-[550px] flex flex-col items-center">
      {/* Semicircle Container - shows only TOP half */}
      <div className="relative w-full aspect-[2/1] overflow-hidden">
        {/* Full circle positioned so only TOP half is visible */}
        <div
          className="absolute top-0 left-0 w-full"
          style={{ paddingBottom: '100%' }}
        >
          {/* Outer scalloped ring */}
          <div
            className="absolute inset-0 rounded-full bg-[#e8e4dc] border-8 border-[#d4d0c8]"
            style={{
              backgroundImage: 'repeating-conic-gradient(from 0deg, #e8e4dc 0deg 5deg, #d4d0c8 5deg 10deg)'
            }}
          />

          {/* Inner teal game area */}
          <div className="absolute inset-[6%] rounded-full bg-[#5dc1b9] overflow-visible">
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
