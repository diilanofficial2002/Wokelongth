import React from 'react';

const Spectrum = ({ targetPercent = 50 }) => {
    // Map 0-100 to -90 to 90 degrees rotation
    // Pivot at center of full circle (= bottom of visible top semicircle)
    const rotation = (targetPercent / 100) * 180 - 90;

    return (
        <div className="absolute inset-0 w-full h-full z-10">
            {/* Full circle - only top half visible, pivot at center (bottom of visible area) */}
            <div
                className="absolute top-0 left-0 w-full rounded-full"
                style={{
                    paddingBottom: '100%',
                    transform: `rotate(${rotation}deg)`,
                    transformOrigin: '50% 50%' // Center of circle
                }}
            >
                {/* Scoring wedges centered at top (12 o'clock) */}
                <div
                    className="absolute inset-0 rounded-full"
                    style={{
                        background: `conic-gradient(
                            from -90deg at 50% 50%,
                            transparent 0deg,
                            transparent 67.5deg,
                            #f1d84dff 67.5deg,
                            #f1d84dff 76.5deg,
                            #f39e2fff 76.5deg,
                            #f39e2fff 85.5deg,
                            #4ce5f0ff 85.5deg,
                            #4ce5f0ff 94.5deg,
                            #f39e2fff 94.5deg,
                            #f39e2fff 103.5deg,
                            #f1d84dff 103.5deg,
                            #f1d84dff 112.5deg,
                            transparent 112.5deg,
                            transparent 360deg
                        )`
                    }}
                />
            </div>
        </div>
    );
};

export default Spectrum;
