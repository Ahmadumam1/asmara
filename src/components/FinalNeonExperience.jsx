import { motion } from 'framer-motion';
import {
  Flower2,
  Heart,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { finalThemeData } from '../data/finalThemeData';
import { formatTime } from '../hooks/useAudioPlayer';
import { Waveform } from './Waveform';

const PLAYGROUND_MODES = [
  { id: 'love', label: 'Love', Icon: Heart, activeClass: 'bg-[#ff2460]/80 border-[#ff7098]/70 text-white shadow-[0_0_20px_rgba(255,36,96,0.45)]' },
  { id: 'rose', label: 'Rose', Icon: Flower2, activeClass: 'bg-[#ff5d8f]/75 border-[#ffd166]/70 text-white shadow-[0_0_20px_rgba(255,209,102,0.4)]' },
  { id: 'butterfly', label: 'Butterfly', Icon: Sparkles, activeClass: 'bg-[#38d9ff]/30 border-[#c77dff]/70 text-white shadow-[0_0_20px_rgba(199,125,255,0.45)]' },
];

export function FinalNeonExperience({
  player,
  mode,
  onSelectMode,
  showControls = true,
}) {
  const { logo, track } = finalThemeData;

  return (
    <div className="pointer-events-none relative z-10 w-full text-white">
      {/* SECTION 1: Interactive Neon Toy Playground */}
      <section className="relative flex min-h-dvh w-full flex-col items-center justify-end px-4 py-8 pb-24">
        {/* Bottom Playful Mode Pills — fade in after opening show finishes */}
        <motion.div
          initial={false}
          animate={showControls ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className={`flex flex-col items-center gap-3.5 ${
            showControls ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <div className="flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/14 bg-black/55 p-1.5 backdrop-blur-xl">
            {PLAYGROUND_MODES.map(({ id, label, Icon, activeClass }) => {
              const isActive = mode === id;
              return (
                <motion.button
                  key={id}
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => onSelectMode(id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? activeClass
                      : 'border-transparent bg-transparent text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.9} />
                  <span>{label}</span>
                </motion.button>
              );
            })}
          </div>

          <p className="text-[11px] tracking-[0.04em] text-white/55">
            Ketuk layar mana saja
          </p>
        </motion.div>
      </section>

      {/* Single Unified Floating Music Player Pill — appears after opening show */}
      <motion.div
        initial={false}
        animate={showControls ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 bottom-4 z-30 flex justify-center px-3 ${
          showControls ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <div className="flex w-full max-w-[355px] items-center gap-2.5 rounded-full border border-white/15 bg-black/68 py-1.5 pr-2.5 pl-1.5 text-white shadow-[0_18px_46px_rgba(0,0,0,0.65)] backdrop-blur-xl">
          <img
            src={logo}
            alt={track.title}
            className={`h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-white/25 ${
              player.isPlaying ? 'animate-[spin_10s_linear_infinite]' : ''
            }`}
          />

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <p className="truncate text-[11px] font-semibold">
                {track.title}{' '}
                <span className="font-normal text-white/60">— {track.artist}</span>
              </p>
              <span className="shrink-0 text-[9px] tabular-nums text-white/55">
                {formatTime(player.currentTime)}
              </span>
            </div>
            <div className="mt-1 flex items-center gap-2">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/18">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#ff2e63] to-[#3a86ff] transition-[width] duration-150"
                  style={{ width: `${player.progress}%` }}
                />
              </div>
              <Waveform isPlaying={player.isPlaying} color="bg-[#ff4d79]" className="h-2.5" />
            </div>
          </div>

          <button
            type="button"
            onClick={player.toggleMute}
            aria-label={player.isMuted ? 'Nyalakan suara' : 'Bisukan suara'}
            className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-white/75 hover:bg-white/10"
          >
            {player.isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={player.togglePlay}
            aria-label={player.isPlaying ? 'Jeda lagu' : 'Putar lagu'}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-black transition-transform hover:scale-105"
          >
            {player.isPlaying ? (
              <Pause className="h-3.5 w-3.5 fill-current" />
            ) : (
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
