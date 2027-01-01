import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Home,
  Library,
  Pause,
  Play,
  Search,
} from 'lucide-react';
import { content } from '../../data/content';
import { formatTime } from '../../hooks/useAudioPlayer';
import { Waveform } from '../Waveform';

export function Scene2Library({ player, onBack, onSelectCard }) {
  const { heading, subtitle, pillNote, tabs, cards, sidebarNav } = content.scene2Library;
  const { track } = content.scene2;
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <motion.section
      key="scene-2-library"
      initial={{ opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 1.06, filter: 'blur(10px)' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-dvh w-full flex-col bg-[#f7f6f4] text-[#1c1c1e]"
    >
      <div className="mx-auto grid w-full max-w-6xl flex-1 lg:grid-cols-[248px_1fr]">
        {/* Left Apple Music Style Sidebar */}
        <aside className="hidden flex-col justify-between border-r border-black/6 bg-[#fcfbfa] p-5 lg:flex">
          <div>
            <button
              type="button"
              onClick={onBack}
              className="mb-6 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#6e6e73] transition-colors hover:text-[#1c1c1e]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Desktop macOS</span>
            </button>

            <nav className="space-y-1.5">
              {sidebarNav.map((item, idx) => {
                const Icon = idx === 0 ? Home : idx === 1 ? Search : Library;
                const isActive = idx === 2;
                return (
                  <div
                    key={item}
                    className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm ${
                      isActive
                        ? 'bg-[#f4e4e7] font-semibold text-[#8c2335]'
                        : 'text-[#5a5a60]'
                    }`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.8} />
                    <span>{item}</span>
                  </div>
                );
              })}
            </nav>
          </div>

          {/* Sidebar Mini Now Playing Card (exact reference touch!) */}
          <div className="overflow-hidden rounded-2xl border border-black/6 bg-white p-3 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
            <button
              type="button"
              onClick={() => onSelectCard(0)}
              className="block w-full cursor-pointer overflow-hidden rounded-xl"
            >
              <img
                src={content.media.albumCover}
                alt={track.title}
                className="aspect-square w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </button>
            <div className="mt-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#1c1c1e]">{track.title}</p>
                <p className="truncate text-xs text-[#6e6e73]">{track.artist} • UNSOED</p>
              </div>
              <button
                type="button"
                onClick={player.togglePlay}
                aria-label={player.isPlaying ? 'Jeda lagu' : 'Putar lagu'}
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#8c2335] text-white transition-transform hover:scale-105"
              >
                {player.isPlaying ? (
                  <Pause className="h-3.5 w-3.5 fill-current" />
                ) : (
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                )}
              </button>
            </div>

            <div className="mt-2.5 flex items-center justify-between text-[10px] tabular-nums text-[#8e8e93]">
              <span>{formatTime(player.currentTime)}</span>
              <span>{formatTime(player.duration)}</span>
            </div>
            <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-black/8">
              <div
                className="h-full rounded-full bg-[#b53249] transition-[width] duration-150"
                style={{ width: `${player.progress}%` }}
              />
            </div>
            <div className="mt-2.5 flex justify-center text-[#b53249]">
              <Waveform isPlaying={player.isPlaying} color="bg-[#b53249]" />
            </div>
          </div>
        </aside>

        {/* Main Library Content */}
        <main className="flex flex-col px-4 py-5 sm:px-8 sm:py-7">
          {/* Mobile top back row */}
          <div className="mb-4 flex items-center justify-between lg:hidden">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#3a3a3c] shadow-sm"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Kembali</span>
            </button>
            <button
              type="button"
              onClick={player.togglePlay}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#8c2335] px-3 py-1.5 text-[11px] font-medium text-white shadow-sm"
            >
              {player.isPlaying ? <Pause className="h-3 w-3 fill-current" /> : <Play className="h-3 w-3 fill-current" />}
              <span>{track.title}</span>
            </button>
          </div>

          {/* Header & Tabs */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#141416] sm:text-3xl">
                {heading}
              </h1>
              <p className="mt-0.5 text-xs text-[#6e6e73] sm:text-sm">{subtitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {tabs.map((tab) => {
                const isActive = tab === activeTab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-[#1c1c1e] text-white'
                        : 'border border-black/8 bg-white text-[#55555b] hover:bg-black/5'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Poetic center pill ("stay here" motif from reference video!) */}
          <div className="mt-4 flex justify-center sm:justify-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-black/6 bg-white px-4 py-1 text-[13px] shadow-[0_6px_20px_rgba(0,0,0,0.05)]">
              <span className="h-2 w-2 rounded-full bg-[#b53249]" />
              <span className="font-poetic text-[21px] leading-none text-[#2c1a1e]">
                {pillNote}
              </span>
            </span>
          </div>

          {/* 3x2 Memory / Playlist Cards Grid */}
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
            {cards.map((card, idx) => (
              <motion.button
                key={card.id}
                type="button"
                onClick={() => onSelectCard(idx)}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 + idx * 0.06 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="group flex cursor-pointer flex-col text-left"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#e6e3df] shadow-[0_12px_28px_rgba(0,0,0,0.08)]">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
                </div>
                <p className="mt-2.5 text-sm font-semibold tracking-tight text-[#1c1c1e]">
                  {card.title}
                </p>
                <p className="text-[11px] text-[#7a7a80]">{card.meta}</p>
              </motion.button>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={() => onSelectCard(0)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#4a141e] px-5 py-2.5 text-sm font-medium text-[#fbf5ec] shadow-[0_10px_24px_rgba(74,20,30,0.28)] transition-all hover:bg-[#5e1b27]"
            >
              <span>Buka Now Playing</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </main>
      </div>
    </motion.section>
  );
}
