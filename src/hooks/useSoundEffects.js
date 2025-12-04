import { useCallback, useRef } from 'react';
import { Howl } from 'howler';

// Import sound files (we assume they will exist in assets/sounds)
// Note: In Vite, we can import static assets directly. 
// If files are missing, these imports might fail at build time, 
// but for now we'll set up the structure.
// Ideally, we should use a try-catch or check if files exist, but standard import is best for bundlers.
// For now, let's assume the user will provide:
// - tick.mp3
// - reveal.mp3
// - win.mp3
// - fail.mp3

const useSoundEffects = () => {
    // Use refs to persist Howl instances across renders
    const sounds = useRef({
        tick: new Howl({ src: ['/src/assets/sounds/tick.mp3'], volume: 0.5 }),
        reveal: new Howl({ src: ['/src/assets/sounds/reveal.mp3'], volume: 0.7 }),
        win: new Howl({ src: ['/src/assets/sounds/win.mp3'], volume: 0.8 }),
        fail: new Howl({ src: ['/src/assets/sounds/fail.mp3'], volume: 0.6 }),
    });

    const playTick = useCallback(() => {
        // Stop previous tick to avoid overlapping buildup if spinning fast
        // sounds.current.tick.stop(); 
        // Actually for ticks, overlapping might sound more natural like a ratchet, 
        // but let's keep it clean.
        sounds.current.tick.play();
    }, []);

    const playReveal = useCallback(() => {
        sounds.current.reveal.play();
    }, []);

    const playWin = useCallback(() => {
        sounds.current.win.play();
    }, []);

    const playFail = useCallback(() => {
        sounds.current.fail.play();
    }, []);

    return {
        playTick,
        playReveal,
        playWin,
        playFail
    };
};

export default useSoundEffects;
