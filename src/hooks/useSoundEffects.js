import { useCallback } from 'react';
import { Howl } from 'howler';

// Import sound files directly
import tickSound from '../assets/sounds/dial-rotate.mp3';
import winSound from '../assets/sounds/win.mp3';
import failSound from '../assets/sounds/fail.mp3';
import buttonSound from '../assets/sounds/button.mp3';
import whooshSound from '../assets/sounds/whoosh.mp3';
import spinSound from '../assets/sounds/spin.mp3';

// Singleton sound instances
// This ensures we don't create multiple AudioContexts or load sounds multiple times
const sounds = {
    tick: new Howl({ src: [tickSound], volume: 0.3, rate: 1.5 }),
    win: new Howl({ src: [winSound], volume: 0.6 }),
    fail: new Howl({ src: [failSound], volume: 0.6 }),
    button: new Howl({ src: [buttonSound], volume: 0.5 }),
    whoosh: new Howl({ src: [whooshSound], volume: 0.4 }),
    spin: new Howl({ src: [spinSound], volume: 0.5 }),
};

const useSoundEffects = () => {
    const playTick = useCallback(() => {
        // Prevent overwhelming the audio engine with too many concurrent ticks
        // If playing, we can either stop it or let it overlap slightly.
        // For a ratchet sound, we usually want a bit of overlap, but not infinite.

        // Check how many instances are playing? Howler doesn't easily give count per sound.
        // But we can just stop if it's already playing to keep it clean, 
        // OR just rely on Howler's internal pooling.

        // Let's try stopping the previous one to be safe against "sound disappearance"
        // which is often caused by running out of channels.
        sounds.tick.stop();

        const id = sounds.tick.play();
        // Randomize pitch slightly for realism
        sounds.tick.rate(1.0 + Math.random() * 0.2, id);
    }, []);

    const playWin = useCallback(() => {
        sounds.win.stop();
        sounds.win.play();
    }, []);

    const playFail = useCallback(() => {
        sounds.fail.stop();
        sounds.fail.play();
    }, []);

    const playButton = useCallback(() => {
        sounds.button.stop();
        sounds.button.play();
    }, []);

    const playWhoosh = useCallback(() => {
        sounds.whoosh.stop();
        sounds.whoosh.play();
    }, []);

    const playSpin = useCallback(() => {
        // Similar safety for spin
        sounds.spin.stop();
        sounds.spin.play();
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
