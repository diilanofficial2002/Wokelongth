import { useCallback, useRef } from 'react';
import { Howl } from 'howler';

// Import sound files directly
import tickSound from '../assets/sounds/dial-rotate.mp3';
import winSound from '../assets/sounds/win.mp3';
import failSound from '../assets/sounds/fail.mp3';
import buttonSound from '../assets/sounds/button.mp3';
import whooshSound from '../assets/sounds/whoosh.mp3';
import spinSound from '../assets/sounds/spin.mp3';

const useSoundEffects = () => {
    // Use refs to persist Howl instances across renders
    const sounds = useRef({
        tick: new Howl({ src: [tickSound], volume: 0.3, rate: 1.5 }), // Higher pitch/speed for tick
        win: new Howl({ src: [winSound], volume: 0.6 }),
        fail: new Howl({ src: [failSound], volume: 0.6 }),
        button: new Howl({ src: [buttonSound], volume: 0.5 }),
        whoosh: new Howl({ src: [whooshSound], volume: 0.4 }),
        spin: new Howl({ src: [spinSound], volume: 0.5 }),
    });

    const playTick = useCallback(() => {
        // For ticks, we might want to allow overlap or stop previous
        // sounds.current.tick.stop(); 
        const id = sounds.current.tick.play();
        // Randomize pitch slightly for realism
        sounds.current.tick.rate(1.0 + Math.random() * 0.2, id);
    }, []);

    const playWin = useCallback(() => {
        sounds.current.win.stop();
        sounds.current.win.play();
    }, []);

    const playFail = useCallback(() => {
        sounds.current.fail.stop();
        sounds.current.fail.play();
    }, []);

    const playButton = useCallback(() => {
        sounds.current.button.stop();
        sounds.current.button.play();
    }, []);

    const playWhoosh = useCallback(() => {
        sounds.current.whoosh.stop();
        sounds.current.whoosh.play();
    }, []);

    const playSpin = useCallback(() => {
        sounds.current.spin.stop();
        sounds.current.spin.play();
    }, []);

    return {
        playTick,
        playWin,
        playFail,
        playButton,
        playWhoosh,
        playSpin
    };
};

export default useSoundEffects;
