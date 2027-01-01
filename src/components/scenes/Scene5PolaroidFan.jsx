import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Pause, Play, RotateCcw } from 'lucide-react';
import { content } from '../../data/content';
import { Waveform } from '../Waveform';

const CARD_LAYOUT = [
  { x: -245, y: 20, rotate: -11, scale: 0.78, z: 10 },
  { x: -138, y: 8, rotate: -6, scale: 0.88, z: 20 },
  { x: 0, y: 0, rotate: 0, scale: 1.0, z: 30 },
  { x: 138, y: 8, rotate: 6, scale: 0.88, z: 20 },
  { x: 245, y: 20, rotate: 11, scale: 0.78, z: 10 },
];

function PolaroidCard({ item, index, isFlipped, onFlip, isDesktop }) {
  const layout = CARD_LAYOUT[index] ?? CARD_LAYOUT[2];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.82, y: 40 }}
      animate={
        isDesktop
          ? {
              opacity: 1,
              x: layout.x,
              y: isFlipped ? -12 : layout.y,
              rotate: isFlipped ? 0 : layout.rotate,
              scale: isFlipped ? 1.06 : layout.scale,
              zIndex: isFlipped ? 50 : layout.z,
            }
          : { opacity: 1, y: 0, rotate: 0, scale: 1 }
      }
      whileHover={isDesktop ? { y: -10, scale: layout.scale + 0.04, zIndex: 45 } : undefined}
      transition={{ type: 'spring', stiffness: 210, damping: 24, delay: 0.1 + index * 0.06 }}
      onClick={() => onFlip(item.id)}
      className={`perspective-1200 shrink-0 cursor-pointer select-none ${
        isDesktop
          ? 'absolute h-[265px] w-[355px]'
          : 'relative h-[230px] w-[290px]'
      }`}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
        className="preserve-3d relative h-full w-full"
      >
        {/* Front Face: Cream Paper Polaroid (exact reference wide frame!) */}
        <div className="backface-hidden polaroid-paper absolute inset-0 flex flex-col rounded-[16px] border border-[#e3d8c4] p-2.5 pb-3.5 text-[#2b231d] shadow-[0_26px_65px_rgba(0,0,0,0.55)]">
          <div className="relative h-[82%] w-full overflow-hidden rounded-[10px] bg-[#1e1a18]">
            <img
              src={item.image}
              alt={item.caption}
              draggable={false}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-2 flex items-center justify-between px-1">
            <p className="font-poetic truncate text-[19px] leading-none text-[#2c211b]">
              {item.caption}
            </p>
            <span className="shrink-0 text-[9px] uppercase tracking-[0.14em] text-[#8a7a69]">
              {item.date}
            </span>
          </div>
        </div>

        {/* Back Face: Secret Message */}
        <div className="backface-hidden rotate-y-180 polaroid-paper absolute inset-0 flex flex-col justify-between rounded-[16px] border border-[#dfd2bc] p-6 text-[#2b231d] shadow-[0_28px_70px_rgba(0,0,0,0.62)]">
          <div className="flex items-center justify-between text-[9px] font-semibold uppercase tracking-[0.18em] text-[#7a293a]">
            <span>Pesan Rahasia</span>
            <span>{item.tag}</span>
          </div>

          <p className="font-poetic my-auto text-center text-[24px] leading-[1.32] text-[#2c201a]">
            “{item.secret}”
          </p>

          <p className="text-center text-[10px] tracking-[0.12em] text-[#857564]">
            {item.date} • ketuk lagi untuk tutup
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Scene5PolaroidFan({ player, onBack, onRestart }) {
  const { backLabel, restartLabel, closingLine, polaroids } = content.scene5;
  const { track } = content.scene2;
  const [flippedIds, setFlippedIds] = useState({});

  const toggleFlip = (id) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <motion.section
      key="scene-5-polaroid"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="maroon-velvet relative flex min-h-dvh w-full flex-col justify-between overflow-hidden px-4 py-5 pb-12 text-[#f7f1e7] sm:px-8 sm:py-7"
    >
      {/* Top Bar */}
      <header className="relative z-20 mx-auto flex w-full max-w-5xl items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="glass-surface inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-[#f4efe6]/85 hover:bg-white/14"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{backLabel}</span>
        </button>

        <button
          type="button"
          onClick={onRestart}
          className="glass-surface inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-[#f4efe6]/85 hover:bg-white/14"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{restartLabel}</span>
        </button>
      </header>

      {/* Center Fan-Out Stage */}
      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center py-4">
        {/* Desktop 3D Fanned Deck */}
        <div className="relative hidden h-[300px] w-full items-center justify-center md:flex">
          {polaroids.map((item, idx) => (
            <PolaroidCard
              key={item.id}
              item={item}
              index={idx}
              isFlipped={Boolean(flippedIds[item.id])}
              onFlip={toggleFlip}
              isDesktop
            />
          ))}
        </div>

        {/* Mobile Smooth Horizontal Strip */}
        <div className="no-scrollbar flex w-full gap-4 overflow-x-auto px-2 py-4 md:hidden">
          {polaroids.map((item, idx) => (
            <PolaroidCard
              key={item.id}
              item={item}
              index={idx}
              isFlipped={Boolean(flippedIds[item.id])}
              onFlip={toggleFlip}
              isDesktop={false}
            />
          ))}
        </div>

        {/* Poetic Serif Closing Line (exact reference bottom vibe!) */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.35 }}
          className="font-poetic mt-5 text-center text-[34px] leading-tight text-[#fbf5ec] sm:text-[42px]"
        >
          {closingLine}
        </motion.p>

        {/* Mini Music Player Pill with animated waveform */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.45 }}
          className="glass-surface mt-5 flex items-center gap-3 rounded-full py-1.5 pr-3 pl-1.5 shadow-[0_18px_46px_rgba(0,0,0,0.45)]"
        >
          <img
            src={content.media.albumCover}
            alt={track.title}
            className="h-9 w-9 rounded-full object-cover"
          />
          <div className="min-w-0 pr-1">
            <p className="truncate text-xs font-semibold text-white">{track.title}</p>
            <p className="truncate text-[10px] text-white/65">{track.artist} • UNSOED</p>
          </div>
          <Waveform isPlaying={player.isPlaying} color="bg-white/90" className="mx-1" />
          <button
            type="button"
            onClick={player.togglePlay}
            aria-label={player.isPlaying ? 'Jeda lagu' : 'Putar lagu'}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-[#41121a] transition-transform hover:scale-105"
          >
            {player.isPlaying ? (
              <Pause className="h-3.5 w-3.5 fill-current" />
            ) : (
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
            )}
          </button>
        </motion.div>

        <p className="mt-3 text-[11px] text-white/48">
          Ketuk polaroid mana pun untuk membalik & membaca pesan rahasia
        </p>
      </main>
    </motion.section>
  );
}
