import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  Radio,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { content } from '../../data/content';
import { formatTime } from '../../hooks/useAudioPlayer';
import { Waveform } from '../Waveform';

export function Scene3NowPlaying({ player, onBack, onNext }) {
  const { badge, track, poeticHeading, sidePhotos, nextLabel, audioHint } = content.scene2;

  const handleScrub = (e) => {
    player.seek(Number(e.target.value));
  };

  return (
    <motion.section
      key="scene-3-nowplaying"
      initial={{ opacity: 0, scale: 1.04, filter: 'blur(10px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, x: -45, filter: 'blur(10px)' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="maroon-velvet relative flex min-h-dvh w-full flex-col justify-between overflow-hidden px-4 py-5 text-[#f7f1e7] sm:px-8 sm:py-7"
    >
      {/* Top Bar */}
      <header className="relative z-20 mx-auto flex w-full max-w-5xl items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="glass-surface inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-[#f4efe6]/85 transition-colors hover:bg-white/14"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Your Library</span>
        </button>

        <span className="rounded-full border border-white/12 bg-black/20 px-3 py-1 text-[11px] text-[#f4efe6]/75 backdrop-blur-md">
          {badge}
        </span>
      </header>

      {/* Center Stage: Glass Player + Floating UNSOED Photos (exact reference composition!) */}
      <main className="relative z-10 mx-auto my-6 grid w-full max-w-5xl items-center gap-8 md:grid-cols-[330px_1fr] md:gap-12">
        {/* Glassmorphism Now Playing Card */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-[330px] rounded-[28px] border border-white/14 bg-black/22 p-4 shadow-[0_32px_80px_rgba(0,0,0,0.52)] backdrop-blur-2xl"
        >
          <div className="relative aspect-square w-full overflow-hidden rounded-[20px] shadow-[0_14px_34px_rgba(0,0,0,0.42)]">
            <motion.img
              src={content.media.albumCover}
              alt={`${track.title} — ${track.artist}`}
              animate={{ scale: player.isPlaying ? 1.03 : 1 }}
              transition={{ duration: 1.4 }}
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="mt-4 flex items-center justify-between gap-2 px-1">
            <div className="min-w-0">
              <h1 className="truncate text-lg font-semibold tracking-tight text-white">
                {track.title}
              </h1>
              <p className="truncate text-xs text-white/65">{track.artist}</p>
            </div>
            <Waveform isPlaying={player.isPlaying} color="bg-white/90" />
          </div>

          {/* Progress Scrubber */}
          <div className="mt-4 px-1">
            <div className="relative flex items-center">
              <div className="h-1 w-full overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-white transition-[width] duration-150"
                  style={{ width: `${player.progress}%` }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={player.duration || 1}
                step={0.1}
                value={player.currentTime}
                onChange={handleScrub}
                aria-label="Progress lagu"
                className="absolute inset-0 h-5 w-full cursor-pointer opacity-0"
              />
            </div>
            <div className="mt-1.5 flex justify-between text-[10px] tabular-nums text-white/55">
              <span>{formatTime(player.currentTime)}</span>
              <span>-{formatTime(Math.max(0, player.duration - player.currentTime))}</span>
            </div>
          </div>

          {/* Playback Controls */}
          <div className="mt-3 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={player.restart}
              aria-label="Ulang lagu"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white"
            >
              <RotateCcw className="h-4 w-4" />
            </button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={player.togglePlay}
              aria-label={player.isPlaying ? 'Jeda' : 'Putar'}
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white/92 text-[#3f1018] shadow-lg transition-transform hover:scale-105"
            >
              {player.isPlaying ? (
                <Pause className="h-5 w-5 fill-current" />
              ) : (
                <Play className="ml-0.5 h-5 w-5 fill-current" />
              )}
            </motion.button>

            <button
              type="button"
              onClick={player.toggleMute}
              aria-label={player.isMuted ? 'Nyalakan suara' : 'Bisukan'}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white"
            >
              {player.isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          </div>

          <div className="mt-3 flex items-center justify-center gap-1.5 text-[10px] text-white/55">
            <Radio className="h-3 w-3" />
            <span>AirPlay • Kampus Grendeng</span>
          </div>

          {player.isFallbackMode && (
            <p className="mt-2 text-center text-[10px] text-white/55">{audioHint}</p>
          )}
        </motion.div>

        {/* Right Side: Poetic Heading + Floating Layered UNSOED Photos */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-poetic text-[42px] leading-none text-[#f8f1e6] sm:text-[54px]"
          >
            {poeticHeading}
          </motion.h2>

          {/* Main Floating Landscape Photo */}
          <motion.div
            initial={{ opacity: 0, x: 28, rotate: 1.5 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 0.75, delay: 0.25 }}
            className="mt-5 w-full max-w-[440px] overflow-hidden rounded-[22px] border border-white/15 bg-black/20 shadow-[0_26px_60px_rgba(0,0,0,0.48)]"
          >
            <img
              src={sidePhotos[0].image}
              alt={sidePhotos[0].caption}
              className="aspect-[16/10] w-full object-cover"
            />
          </motion.div>

          {/* Secondary Floating Polaroid-Framed Photo + CTA */}
          <div className="mt-4 flex w-full max-w-[440px] flex-col items-center gap-4 sm:flex-row sm:items-end sm:justify-between">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36 }}
              className="w-[210px] overflow-hidden rounded-xl border border-white/80 bg-[#f6f1e8] p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
            >
              <img
                src={sidePhotos[1].image}
                alt={sidePhotos[1].caption}
                className="aspect-[16/10] w-full rounded-lg object-cover"
              />
            </motion.div>

            <button
              type="button"
              onClick={onNext}
              className="glass-surface inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[#fbf5ec] transition-all hover:bg-white/16 active:scale-[0.98]"
            >
              <span>{nextLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </main>

      <footer className="relative z-10 text-center text-[11px] text-white/45">
        {content.meta.appTitle} • {content.meta.subtitle}
      </footer>
    </motion.section>
  );
}
