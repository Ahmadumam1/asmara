import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  MoreHorizontal,
  Send,
  X,
} from 'lucide-react';
import { content } from '../../data/content';

function StoryCarousel3D({ stories, activeIndex, setActiveIndex, onClose }) {
  const total = stories.length;
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -50 || info.velocity.x < -280) goNext();
    else if (info.offset.x > 50 || info.velocity.x > 280) goPrev();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black px-3 py-6"
    >
      {/* Top Close Button */}
      <div className="mb-3 flex w-full max-w-4xl items-center justify-end px-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup IG Stories"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white transition-colors hover:bg-white/22"
        >
          <X className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* 3D Pitch-Black Stories Carousel (exact match to 00:18–00:22 of video!) */}
      <div className="perspective-1200 relative flex h-[470px] w-full max-w-[980px] items-center justify-center overflow-hidden sm:h-[540px]">
        {stories.map((story, idx) => {
          let offset = idx - activeIndex;
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;

          const isActive = offset === 0;
          if (Math.abs(offset) > 2) return null;

          const rotateY = offset * -26;
          const translateX = offset * 245;
          const scale = isActive ? 1 : Math.abs(offset) === 1 ? 0.8 : 0.62;
          const opacity = isActive ? 1 : Math.abs(offset) === 1 ? 0.52 : 0.16;
          const zIndex = 20 - Math.abs(offset) * 5;

          return (
            <motion.div
              key={story.id}
              drag={isActive ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={isActive ? handleDragEnd : undefined}
              onClick={() => !isActive && setActiveIndex(idx)}
              animate={{ x: translateX, scale, rotateY, opacity, zIndex }}
              transition={{ type: 'spring', stiffness: 250, damping: 28 }}
              className={`absolute h-[440px] w-[262px] overflow-hidden rounded-[22px] bg-[#141414] shadow-[0_32px_90px_rgba(0,0,0,0.85)] sm:h-[505px] sm:w-[298px] ${
                isActive ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
              }`}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <img
                src={story.image}
                alt={story.title}
                draggable={false}
                className="h-full w-full select-none object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/78" />

              {/* Progress Bars */}
              <div className="absolute inset-x-3 top-3 flex gap-1">
                {stories.map((_, bIdx) => (
                  <div key={bIdx} className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/35">
                    <div
                      className={`h-full rounded-full bg-white ${
                        bIdx === idx ? 'w-full' : bIdx < idx ? 'w-full opacity-70' : 'w-0'
                      }`}
                    />
                  </div>
                ))}
              </div>

              {/* Story Header */}
              <div className="absolute inset-x-3.5 top-5.5 flex items-center justify-between text-white">
                <div className="flex items-center gap-2">
                  <img
                    src={content.scene4.profile.avatar}
                    alt={content.scene4.profile.handle}
                    className="h-7 w-7 rounded-full border border-white/40 object-cover"
                  />
                  <span className="text-[11px] font-semibold">
                    {content.scene4.profile.handle}
                  </span>
                  <span className="text-[10px] text-white/65">{story.timeAgo}</span>
                </div>
                <MoreHorizontal className="h-4 w-4 text-white/80" />
              </div>

              {/* Story Caption */}
              <div className="absolute inset-x-4 bottom-16 text-left">
                <p className="text-[11px] font-medium text-[#f2d99d]">{story.locationTag}</p>
                <p className="font-poetic mt-0.5 text-[22px] leading-snug text-white">
                  {story.caption}
                </p>
              </div>

              {/* Bottom "Send message" bar matching reference */}
              <div className="absolute inset-x-3 bottom-3 flex items-center gap-2">
                <div className="flex-1 rounded-full border border-white/35 px-3.5 py-2 text-[11px] text-white/75 backdrop-blur-sm">
                  Send message
                </div>
                <Heart className="h-5 w-5 text-white/90" strokeWidth={1.7} />
                <Send className="h-4.5 w-4.5 text-white/90" strokeWidth={1.7} />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Navigation Arrows */}
      <div className="mt-3 flex items-center gap-4">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Sebelumnya"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex gap-1.5">
          {stories.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={s.label}
              className={`h-1.5 cursor-pointer rounded-full transition-all ${
                i === activeIndex ? 'w-6 bg-white' : 'w-1.5 bg-white/30'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={goNext}
          aria-label="Berikutnya"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </motion.div>
  );
}

export function Scene4GalleryIG({ onBack, onNext }) {
  const { profile, highlights, grid, nextLabel } = content.scene4;
  const [storyOpen, setStoryOpen] = useState(false);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);

  const openStoryAt = (index) => {
    setActiveStoryIndex(index);
    setStoryOpen(true);
  };

  return (
    <motion.section
      key="scene-4-instagram"
      initial={{ opacity: 0, x: 50, filter: 'blur(10px)' }}
      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-dvh w-full flex-col justify-between bg-white px-4 py-5 text-[#141414] sm:px-8 sm:py-7"
    >
      {/* Top Bar matching clean white Instagram UI */}
      <header className="mx-auto flex w-full max-w-3xl items-center justify-between border-b border-black/6 pb-3.5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#f4f4f5] px-3 py-1.5 text-xs font-medium text-[#3f3f46] hover:bg-[#e4e4e7]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Now Playing</span>
        </button>

        <span className="font-poetic text-[24px] leading-none text-[#141414]">Instagram</span>

        <span className="hidden rounded-full bg-[#f4f4f5] px-3 py-1 text-[11px] text-[#71717a] sm:inline">
          Search memories
        </span>
      </header>

      {/* Main Profile + 3x2 Rounded Grid */}
      <main className="mx-auto my-6 w-full max-w-3xl flex-1">
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start sm:gap-8">
          <button
            type="button"
            onClick={() => openStoryAt(0)}
            className="h-22 w-22 shrink-0 cursor-pointer rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] p-[2.5px] transition-transform hover:scale-105 sm:h-24 sm:w-24"
          >
            <img
              src={profile.avatar}
              alt={profile.handle}
              className="h-full w-full rounded-full border-2 border-white object-cover object-top"
            />
          </button>

          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
              <h1 className="text-lg font-semibold text-[#141414]">@{profile.handle}</h1>
              <button
                type="button"
                onClick={() => openStoryAt(0)}
                className="cursor-pointer rounded-lg bg-[#efefef] px-3.5 py-1 text-xs font-semibold text-[#141414] hover:bg-[#e2e2e2]"
              >
                Following
              </button>
            </div>

            <div className="mt-3 flex justify-center gap-6 text-xs sm:justify-start">
              {profile.stats.map((s) => (
                <p key={s.label}>
                  <span className="font-semibold text-[#141414]">{s.value}</span>{' '}
                  <span className="text-[#71717a]">{s.label}</span>
                </p>
              ))}
            </div>

            <p className="mt-2.5 text-sm font-medium text-[#18181b]">{profile.name}</p>
            <p className="mt-0.5 whitespace-pre-line text-xs leading-relaxed text-[#52525b]">
              {profile.bio}
            </p>
          </div>
        </div>

        {/* Highlights Circles */}
        <div className="no-scrollbar mt-6 flex gap-4 overflow-x-auto pb-1 sm:gap-5">
          {highlights.map((h, idx) => (
            <button
              key={h.id}
              type="button"
              onClick={() => openStoryAt(idx)}
              className="group flex shrink-0 cursor-pointer flex-col items-center gap-1.5"
            >
              <div className="h-15 w-15 rounded-full border border-black/10 p-0.5 transition-transform group-hover:scale-105 sm:h-16 sm:w-16">
                <img
                  src={h.image}
                  alt={h.label}
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
              <span className="text-[11px] font-medium text-[#3f3f46]">{h.label}</span>
            </button>
          ))}
        </div>

        {/* Clean 3x2 Rounded Grid */}
        <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-4">
          {grid.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 + idx * 0.05 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => openStoryAt(photo.storyIndex)}
              className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl bg-[#f4f4f5] shadow-[0_6px_18px_rgba(0,0,0,0.06)]"
            >
              <img
                src={photo.image}
                alt={photo.label}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </motion.button>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => openStoryAt(0)}
            className="cursor-pointer rounded-full border border-black/10 bg-[#f4f4f5] px-4 py-2 text-xs font-semibold text-[#18181b] hover:bg-[#e4e4e7]"
          >
            Buka IG Stories 3D
          </button>

          <button
            type="button"
            onClick={onNext}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#4a141e] px-5 py-2.5 text-sm font-medium text-[#fbf5ec] shadow-[0_10px_24px_rgba(74,20,30,0.24)] hover:bg-[#5d1a26]"
          >
            <span>{nextLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </main>

      <footer className="text-center text-[11px] text-[#a1a1aa]">
        Klik highlight atau foto untuk membuka Stories 3D
      </footer>

      <AnimatePresence>
        {storyOpen && (
          <StoryCarousel3D
            stories={highlights}
            activeIndex={activeStoryIndex}
            setActiveIndex={setActiveStoryIndex}
            onClose={() => setStoryOpen(false)}
          />
        )}
      </AnimatePresence>
    </motion.section>
  );
}
