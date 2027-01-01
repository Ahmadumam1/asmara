import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { finalThemeData } from './data/finalThemeData';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { InteractiveNeonPlayground } from './components/InteractiveNeonPlayground';
import { AmbientSkyPhotos } from './components/AmbientSkyPhotos';
import { FinalNeonExperience } from './components/FinalNeonExperience';

const OPENING_LINES = {
  love: 'untuk seseorang yang selalu tinggal di kepala',
  rose: 'yang sederhana, tapi selalu paling hangat',
  butterfly: 'terima kasih sudah ada, ya',
};

export function App() {
  const [opened, setOpened] = useState(false);
  const [openingAct, setOpeningAct] = useState(null); // 'love' | 'rose' | 'butterfly' | null
  const [showControls, setShowControls] = useState(false);
  const [mode, setMode] = useState('love');
  const [burstCommand, setBurstCommand] = useState(null);
  const burstIdRef = useRef(0);

  const player = useAudioPlayer(
    finalThemeData.audio,
    finalThemeData.fallbackDurationSec
  );

  const fireBurst = (burstMode, slowMo = false, xFrac = 0.5, yFrac = 0.4) => {
    burstIdRef.current += 1;
    setBurstCommand({
      id: burstIdRef.current,
      mode: burstMode,
      slowMo,
      xFrac,
      yFrac,
    });
  };

  // Grand 3-stage slow-mo opening show with flanking bursts & synced photos:
  // Act 1: Love -> Act 2: Rose -> Act 3: Butterfly -> Mini Finale Salute -> Reveal UI!
  useEffect(() => {
    if (!opened) return;

    const timers = [];
    const at = (ms, fn) => timers.push(window.setTimeout(fn, ms));

    // Act 1: Love (giant center + flanking pair)
    at(180, () => {
      setOpeningAct('love');
      fireBurst('love', true, 0.5, 0.36);
    });
    at(480, () => fireBurst('love', false, 0.24, 0.5));
    at(680, () => fireBurst('love', false, 0.76, 0.46));

    // Act 2: Rose / Bunga (giant center + flanking pair)
    at(2650, () => {
      setOpeningAct('rose');
      fireBurst('rose', true, 0.5, 0.38);
    });
    at(2950, () => fireBurst('rose', false, 0.22, 0.44));
    at(3160, () => fireBurst('rose', false, 0.78, 0.5));

    // Act 3: Butterfly / Kupu-kupu (giant center + flanking pair)
    at(5150, () => {
      setOpeningAct('butterfly');
      fireBurst('butterfly', true, 0.5, 0.37);
    });
    at(5450, () => fireBurst('butterfly', false, 0.26, 0.48));
    at(5660, () => fireBurst('butterfly', false, 0.74, 0.42));

    // Mini finale triple salute — fade poetic opening line cleanly out
    at(7450, () => {
      setOpeningAct(null);
      fireBurst('love', false, 0.32, 0.34);
    });
    at(7640, () => fireBurst('rose', false, 0.5, 0.28));
    at(7830, () => fireBurst('butterfly', false, 0.68, 0.34));

    // Reveal playground controls, main neon curve & alternating 17 photos
    at(8700, () => {
      setShowControls(true);
    });

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [opened]);

  const handleSelectMode = (nextMode) => {
    setMode(nextMode);
    fireBurst(nextMode, false, 0.5, 0.42);
  };

  const handleEnvelopeOpen = {
    startAudio: () => player.play(),
    triggerBurst: () => {},
    finish: () => setOpened(true),
  };

  return (
    <div className="relative min-h-dvh w-full bg-[#030306] text-white">
      {/* Persistent HTML5 audio element for Asmara — Silver */}
      <audio ref={player.audioRef} src={finalThemeData.audio} preload="metadata" />

      {/* Interactive Neon Toy Canvas: Love / Rose / Butterfly + Fireworks */}
      <InteractiveNeonPlayground
        mode={mode}
        isPlaying={player.isPlaying}
        burstCommand={burstCommand}
        showMainShape={showControls}
      />

      {/* Alternating softly blurred 17 photos on left & right after opening finishes */}
      <AmbientSkyPhotos active={showControls} />

      {/* Thin poetic line synced with each of the 3 slow-mo opening firework acts */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-[18vh] z-20 flex justify-center px-6 text-center"
      >
        <AnimatePresence mode="wait">
          {openingAct && OPENING_LINES[openingAct] && (
            <motion.p
              key={openingAct}
              initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
              animate={{ opacity: 0.92, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="font-poetic max-w-md text-[26px] leading-snug text-[#fff8f0] drop-shadow-[0_2px_18px_rgba(0,0,0,0.85)] sm:text-[34px]"
            >
              “{OPENING_LINES[openingAct]}”
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Playground Controls (hidden until opening show completes) */}
      <FinalNeonExperience
        player={player}
        mode={mode}
        onSelectMode={handleSelectMode}
        showControls={showControls}
      />

      {/* Minimalist Earth-to-Sky Opening Envelope Intro */}
      <AnimatePresence>
        {!opened && (
          <EnvelopeIntro
            key="intro"
            logo={finalThemeData.logo}
            onOpen={handleEnvelopeOpen}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
