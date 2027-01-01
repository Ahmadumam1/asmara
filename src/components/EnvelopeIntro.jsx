import { useState } from 'react';
import { motion } from 'framer-motion';

const INTRO_STARS = Array.from({ length: 68 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + (i % 7) * 5) % 100}%`,
  top: `${(i * 23 + (i % 5) * 3) % 72}%`,
  size: i % 6 === 0 ? 2.8 : i % 3 === 0 ? 1.9 : 1.2,
  opacity: 0.4 + ((i * 19) % 55) / 100,
}));

const SHOOTING_STARS = [
  { id: 's1', top: '14%', left: '12%', delay: 0.2 },
  { id: 's2', top: '24%', left: '54%', delay: 0.72 },
  { id: 's3', top: '10%', left: '72%', delay: 1.22 },
];

export function EnvelopeIntro({ logo, onOpen }) {
  // idle -> opening (letter rises) -> panUp (camera tilts up from Earth to live starry sky) -> finish
  const [phase, setPhase] = useState('idle');

  const handleOpen = () => {
    if (phase !== 'idle') return;
    setPhase('opening');
    // Start audio immediately on direct user gesture (reliable on mobile & desktop)
    onOpen.startAudio();

    // Let the teasing note sit nicely, then slowly pan camera UP into the night sky
    window.setTimeout(() => {
      setPhase('panUp');
    }, 2200);

    // Welcoming firework bursts as the neon sky appears
    window.setTimeout(() => {
      onOpen.triggerBurst();
    }, 3400);

    window.setTimeout(() => {
      onOpen.triggerBurst();
    }, 3950);

    window.setTimeout(() => {
      onOpen.finish();
    }, 4300);
  };

  const isOpening = phase !== 'idle';
  const isPanningUp = phase === 'panUp';

  return (
    <motion.div
      key="envelope-intro"
      initial={{ opacity: 0 }}
      animate={{ opacity: isPanningUp ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: isPanningUp ? 0.78 : 0.45,
        delay: isPanningUp ? 1.32 : 0,
        ease: 'easeOut',
      }}
      className="fixed inset-0 z-50 overflow-hidden bg-[#030306]"
    >
      {/* Vertical Sky-to-Earth Backdrop that slides DOWN to simulate camera tilting UP to the sky */}
      <motion.div
        animate={{ y: isPanningUp ? '100%' : '0%' }}
        transition={{ duration: 2.05, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#030306] via-[#0b1322] to-[#1a2232]"
      >
        {/* Subtle night nebula color wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_24%_22%,rgba(255,66,120,0.14),transparent_48%),radial-gradient(ellipse_at_78%_30%,rgba(58,134,255,0.16),transparent_52%)]"
        />

        {/* Twinkling starry upper sky */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {INTRO_STARS.map((s) => (
            <motion.span
              key={s.id}
              animate={{ opacity: [s.opacity * 0.45, s.opacity, s.opacity * 0.45] }}
              transition={{
                duration: 2.2 + (s.id % 4) * 0.65,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-white"
              style={{
                left: s.left,
                top: s.top,
                width: `${s.size}px`,
                height: `${s.size}px`,
              }}
            />
          ))}
        </div>

        {/* Shooting stars streaking across the sky during camera pan-up */}
        {isPanningUp &&
          SHOOTING_STARS.map((star) => (
            <motion.span
              key={star.id}
              initial={{ x: -60, y: -30, opacity: 0 }}
              animate={{ x: 220, y: 110, opacity: [0, 1, 0] }}
              transition={{ duration: 0.95, delay: star.delay, ease: 'easeOut' }}
              className="pointer-events-none absolute h-[2px] w-20 rotate-[26deg] rounded-full bg-gradient-to-r from-transparent via-white to-[#ff9ebb]"
              style={{ top: star.top, left: star.left }}
            />
          ))}

        {/* Warm dusk horizon glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[18vh] h-48 bg-[radial-gradient(ellipse_at_50%_100%,rgba(244,168,140,0.34),rgba(98,118,176,0.18)_52%,transparent_78%)]"
        />

        {/* Soft glowing moon crescent near upper right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[12vh] right-[12vw] h-10 w-10 rounded-full bg-[#fff5e2]/90 shadow-[0_0_32px_rgba(255,235,195,0.5)] sm:h-12 sm:w-12"
        >
          <div className="absolute -top-1.5 -right-1.5 h-10 w-10 rounded-full bg-[#0a1224] sm:h-12 sm:w-12" />
        </div>

        {/* Stylized Earth / Horizon Silhouettes at the bottom */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 280"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[28vh] w-full"
        >
          <path
            d="M0 130 Q260 60 540 120 T1080 100 T1440 125 L1440 280 L0 280 Z"
            fill="#141e30"
          />
          <path
            d="M0 170 Q340 115 700 168 T1440 150 L1440 280 L0 280 Z"
            fill="#0c1220"
          />
          <path
            d="M0 218 Q480 185 960 215 T1440 205 L1440 280 L0 280 Z"
            fill="#060911"
          />
        </svg>

        {/* Envelope resting softly above the Earth horizon */}
        <motion.button
          type="button"
          onClick={handleOpen}
          animate={
            isPanningUp
              ? { y: 110, opacity: 0 }
              : { y: 0, opacity: 1 }
          }
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          whileHover={!isOpening ? { scale: 1.03, y: -4 } : undefined}
          whileTap={!isOpening ? { scale: 0.97 } : undefined}
          aria-label="Buka surat"
          className="group relative z-10 flex w-full max-w-[320px] cursor-pointer flex-col items-center px-4 text-center focus:outline-none sm:max-w-[360px]"
        >
          <motion.p
            animate={isOpening ? { opacity: 0, y: -16 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="mb-8 text-[11px] font-medium uppercase tracking-[0.26em] text-[#f0dec6]/75"
          >
            Ada surat kecil untukmu
          </motion.p>

          <div
            className="relative h-[206px] w-full rounded-[14px] bg-[#e9dcc6] shadow-[0_28px_80px_rgba(0,0,0,0.72)] sm:h-[228px]"
            style={{ perspective: '900px' }}
          >
            <motion.div
              initial={{ y: 12, opacity: 0 }}
              animate={isOpening ? { y: -96, opacity: 1 } : { y: 12, opacity: 0 }}
              transition={{
                duration: 0.78,
                delay: isOpening ? 0.18 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-x-4 top-4 z-20 flex h-[196px] flex-col items-center justify-start rounded-[10px] border border-[#e2d3bc] bg-[#fffdf8] px-5 pt-7 shadow-[0_14px_34px_rgba(0,0,0,0.28)]"
            >
              <p className="font-poetic text-[21px] leading-snug text-[#3d1c22] sm:text-[23px]">
                Untuk wanitaku Tersayang 
              </p>
            </motion.div>

            <div
              className="pointer-events-none absolute inset-0 z-30 rounded-[14px] bg-[#ebe0cc]"
              style={{
                clipPath: 'polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)',
              }}
            />
            <div
              className="pointer-events-none absolute inset-0 z-30 rounded-[14px] bg-[#e3d4bb]"
              style={{
                clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
              }}
            />

            <motion.div
              initial={{ rotateX: 0 }}
              animate={{ rotateX: isOpening ? -175 : 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                clipPath: 'polygon(0 0, 100% 0, 50% 58%)',
                zIndex: isOpening ? 10 : 40,
              }}
              className="pointer-events-none absolute inset-0 rounded-t-[14px] bg-[#f8f1e4] shadow-[0_6px_18px_rgba(0,0,0,0.12)]"
            />

            <motion.div
              animate={isOpening ? { opacity: 0, scale: 0.65 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.22 }}
              className="absolute top-[52%] left-1/2 z-50 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#5b222a] p-1 shadow-[0_8px_22px_rgba(40,12,18,0.45)] ring-2 ring-[#f4e4cb]/70 transition-transform duration-300 group-hover:scale-105"
            >
              <img
                src={logo}
                alt="Buka surat"
                className="h-full w-full rounded-full object-cover"
              />
            </motion.div>
          </div>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
