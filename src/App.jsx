import React, { useState, useEffect } from 'react';
import DeviceBody from './components/GameDevice/DeviceBody';
import Dial from './components/GameDevice/Dial';
import Spectrum from './components/GameDevice/Spectrum';
import CoverScreen from './components/GameDevice/CoverScreen';
import TopicCard from './components/UI/TopicCard';
import ScoreBoard from './components/UI/ScoreBoard';
import { generateTopics } from './services/typhoonAI';
import useSoundEffects from './hooks/useSoundEffects';

function App() {
  const [wheelRotation, setWheelRotation] = useState(0);
  const [dialAngle, setDialAngle] = useState(0);
  const [isCoverOpen, setIsCoverOpen] = useState(false);
  const [topics, setTopics] = useState({ left: "Loading...", right: "Loading..." });
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState([]);
  const [phase, setPhase] = useState('SETUP'); // SETUP, PSYCHIC, GUESS, REVEAL
  const [lastScore, setLastScore] = useState(null);

  const { playButton, playWin, playFail } = useSoundEffects();

  useEffect(() => {
    startNewRound();
  }, []);

  // Play sound on game result
  useEffect(() => {
    if (phase === 'REVEAL' && lastScore !== null) {
      if (lastScore > 0) {
        playWin();
      } else {
        playFail();
      }
    }
  }, [phase, lastScore, playWin, playFail]);

  const startNewRound = async () => {
    setPhase('SETUP');
    setIsCoverOpen(false);
    setLastScore(null);

    // Reset rotation to 0 or keep previous? Let's keep previous for continuity or reset to random?
    // User didn't specify, but usually it stays or resets. Let's reset to 0 for now.
    setWheelRotation(0);

    // Fetch topics
    const newTopics = await generateTopics();
    setTopics(newTopics);

    setPhase('PSYCHIC');
  };

  const handleDialRotate = (angle) => {
    if (phase === 'GUESS') {
      setDialAngle(angle);
    }
  };

  const handleScoreRotate = (angle) => {
    if (phase === 'PSYCHIC' && !isCoverOpen) {
      setWheelRotation(angle);
    }
  };

  const handlePeek = () => {
    if (phase === 'PSYCHIC') {
      playButton();
      setIsCoverOpen(true);
    }
  };

  const handleClosePeek = () => {
    if (phase === 'PSYCHIC' && isCoverOpen) {
      playButton();
      setIsCoverOpen(false);
      setPhase('GUESS');
    }
  };

  const handleLockIn = () => {
    if (phase === 'GUESS') {
      playButton();
      setPhase('REVEAL');
      setIsCoverOpen(true);
      calculateScore();
    }
  };

  const calculateScore = () => {
    // Normalize wheelRotation to -180 to 180 (or 0-360)
    // We need to find the effective target angle relative to the top center (0 degrees)
    // The wheel rotates. 
    // If wheelRotation is 0, target is at -90? No, let's check Spectrum.
    // In Spectrum (original): rotation = (percent/100)*180 - 90.
    // If percent=50, rotation=0.
    // So 0 degrees is CENTER.

    // Now wheelRotation IS the rotation in degrees.
    // So if wheelRotation = 0, target is at center.

    // We have TWO targets, 180 degrees apart.
    // So effective targets are at `wheelRotation` and `wheelRotation + 180`.

    // We need to find which one is closer to the dialAngle?
    // Or rather, we need to map the dialAngle to the closest target.

    // Normalize everything to 0-360 for easier math?
    // DialAngle is -90 to 90.

    // Let's normalize wheelRotation to be within -180 to 180.
    let normalizedWheel = wheelRotation % 360;
    if (normalizedWheel > 180) normalizedWheel -= 360;
    if (normalizedWheel < -180) normalizedWheel += 360;

    // Target 1: normalizedWheel
    // Target 2: normalizedWheel + 180 (or - 180)

    // We only care about the target that is visible in the top semicircle (-90 to 90).
    // Actually, the dial can only be -90 to 90.
    // So we just need to check the distance to the closest target.

    // Distance to Target 1
    let diff1 = Math.abs(normalizedWheel - dialAngle);
    // Handle wrap around for diff (e.g. 179 and -179 is diff 2)
    if (diff1 > 180) diff1 = 360 - diff1;

    // Distance to Target 2 (180 deg offset)
    let diff2 = Math.abs((normalizedWheel + 180) % 360 - dialAngle);
    if (diff2 > 180) diff2 = 360 - diff2;

    // Take the minimum distance
    const diff = Math.min(diff1, diff2);

    let points = 0;
    if (diff < 4.5) points = 4;
    else if (diff < 13.5) points = 3;
    else if (diff < 22.5) points = 2;

    setLastScore(points);
    if (points > 0) {
      setScore(s => s + points);
    }
    setHistory(h => [...h, points]);
  };

  const getPhaseInfo = () => {
    switch (phase) {
      case 'SETUP':
        return { label: 'กำลังเตรียม...', color: 'bg-gray-500' };
      case 'PSYCHIC':
        return { label: 'PSYCHIC: แอบดูเป้าหมาย', color: 'bg-purple-500' };
      case 'GUESS':
        return { label: 'GUESS: หมุนเข็มทาย!', color: 'bg-blue-500' };
      case 'REVEAL':
        return { label: 'REVEAL: เฉลย!', color: 'bg-green-500' };
      default:
        return { label: '', color: 'bg-gray-500' };
    }
  };

  const phaseInfo = getPhaseInfo();

  return (
    <div className="h-screen w-screen bg-[#1a1a2e] flex flex-col items-center justify-between py-4 sm:py-6 font-sans text-white overflow-hidden">
      {/* Header */}
      <div className="flex-none flex flex-col items-center z-10 w-full px-4">
        <div className="flex justify-between items-center w-full max-w-lg mb-2">
          <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#5dc1b9]">WAVELENGTH</h1>
          <ScoreBoard score={score} history={history} />
        </div>

        {/* Phase Indicator */}
        <div className={`px-4 py-1.5 rounded-full text-sm font-bold ${phaseInfo.color} mb-3`}>
          {phaseInfo.label}
        </div>

        {/* Topic Card */}
        <TopicCard leftTopic={topics.left} rightTopic={topics.right} isLoading={phase === 'SETUP'} />
      </div>

      {/* Game Device */}
      <div className="flex-1 w-full flex items-center justify-center p-4 min-h-0">
        <DeviceBody
          onScoreRotate={handleScoreRotate}
          isPsychicPhase={phase === 'PSYCHIC' && !isCoverOpen}
          wheelRotation={wheelRotation}
        >
          <Spectrum rotation={wheelRotation} />
          <CoverScreen
            isOpen={isCoverOpen}
            onToggle={phase === 'PSYCHIC' ? handlePeek : null}
            showPeekHint={phase === 'PSYCHIC' && !isCoverOpen}
          />
          <Dial onRotate={handleDialRotate} disabled={phase !== 'GUESS'} />
        </DeviceBody>
      </div>

      {/* Score Popup */}
      {phase === 'REVEAL' && lastScore !== null && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
          <div className={`px-8 py-4 rounded-2xl text-4xl font-black shadow-2xl ${lastScore === 4 ? 'bg-sky-500' :
            lastScore === 3 ? 'bg-orange-500' :
              lastScore === 2 ? 'bg-yellow-400' : 'bg-red-500'
            }`}>
            {lastScore > 0 ? `+${lastScore} คะแนน!` : 'พลาด!'}
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="flex-none pb-4 z-10 flex gap-4">
        {phase === 'PSYCHIC' && !isCoverOpen && (
          <button
            onClick={handlePeek}
            className="px-6 py-3 bg-purple-600 text-white rounded-full font-bold hover:bg-purple-500 transition-colors shadow-lg"
          >
            👁️ แอบดู (Psychic)
          </button>
        )}

        {phase === 'PSYCHIC' && isCoverOpen && (
          <button
            onClick={handleClosePeek}
            className="px-6 py-3 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-500 transition-colors shadow-lg"
          >
            ✓ เห็นแล้ว → ให้เพื่อนทาย
          </button>
        )}

        {phase === 'GUESS' && (
          <button
            onClick={handleLockIn}
            className="px-6 py-3 bg-green-600 text-white rounded-full font-bold hover:bg-green-500 transition-colors shadow-lg animate-pulse"
          >
            🔒 ล็อคคำตอบ!
          </button>
        )}

        {phase === 'REVEAL' && (
          <button
            onClick={() => {
              playButton();
              startNewRound();
            }}
            className="px-6 py-3 bg-[#5dc1b9] text-white rounded-full font-bold hover:bg-[#4db0a8] transition-colors shadow-lg"
          >
            ▶ รอบถัดไป
          </button>
        )}
      </div>
    </div>
  );
}

export default App;
