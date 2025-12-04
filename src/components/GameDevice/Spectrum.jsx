import React from 'react';

const Spectrum = ({ rotation = 0 }) => {
    // rotation is now in degrees directly
    // 0 degrees = center (12 o'clock)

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
                {/* We need TWO sets of wedges, 180 degrees apart */}
                <div
                    className="absolute inset-0 rounded-full"
                    style={{
                        background: `conic-gradient(
                            from -90deg at 50% 50%,
                            
                            /* Target 1 (Top Center) */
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

                            /* Target 2 (Bottom Center - Mirrored 180 degrees) */
                            /* 67.5 + 180 = 247.5 */
                            /* 112.5 + 180 = 292.5 */
                            transparent 247.5deg,
                            #f1d84dff 247.5deg,
                            #f1d84dff 256.5deg,
                            #f39e2fff 256.5deg,
                            #f39e2fff 265.5deg,
                            #4ce5f0ff 265.5deg,
                            #4ce5f0ff 274.5deg,
                            #f39e2fff 274.5deg,
                            #f39e2fff 283.5deg,
                            #f1d84dff 283.5deg,
                            #f1d84dff 292.5deg,
                            transparent 292.5deg,

                            transparent 360deg
                        )`
                    }}
                />
            </div>
        </div>
    );
};

export default Spectrum;
