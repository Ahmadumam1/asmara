import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Folder,
  Heart,
  Image as ImageIcon,
  Music2,
  Search,
  Share,
  Wifi,
  Sparkles,
  FileText,
  Compass,
  StickyNote,
  Camera,
} from 'lucide-react';
import { content } from '../../data/content';

function getClockLabel() {
  const now = new Date();
  return now.toLocaleTimeString('en-US', {
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit',
  });
}

const DOCK_ITEMS = [
  { id: 'finder', label: 'Finder', bg: 'from-[#39a0ff] to-[#176be5]', Icon: Compass },
  { id: 'photos', label: 'Photos', bg: 'from-[#5ac8fa] to-[#3478f6]', Icon: ImageIcon },
  { id: 'mail', label: 'Stories', bg: 'from-[#64d2ff] to-[#0a84ff]', Icon: Camera },
  { id: 'music', label: 'Asmara', bg: 'from-[#ff5e7e] to-[#ff2d55]', Icon: Music2 },
  { id: 'notes', label: 'Notes', bg: 'from-[#ffd447] to-[#f5a623]', Icon: StickyNote },
  { id: 'docs', label: 'Arsip', bg: 'from-[#bf5af2] to-[#8944ab]', Icon: FileText },
];

export function Scene1AirDrop({ onAccept }) {
  const { statusBar, airdrop, finder, heroCaption } = content.scene1;
  const [clock, setClock] = useState(getClockLabel);
  const [dodgeOffset, setDodgeOffset] = useState({ x: 0, y: 0 });
  const [dodgeCount, setDodgeCount] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const id = window.setInterval(() => setClock(getClockLabel()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const handlePointerMove = (e) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    setTilt({ x: nx, y: ny });
  };

  const handleDeclineDodge = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const maxX = window.innerWidth < 480 ? 54 : 88;
    const maxY = window.innerWidth < 480 ? 58 : 72;
    const nextX = (Math.random() * 2 - 1) * maxX;
    const nextY = (Math.random() * 2 - 1) * maxY;
    setDodgeOffset({
      x: Math.abs(nextX - dodgeOffset.x) < 28 ? -nextX || maxX * 0.7 : nextX,
      y: Math.abs(nextY - dodgeOffset.y) < 24 ? -nextY || -maxY * 0.6 : nextY,
    });
    setDodgeCount((c) => c + 1);
  };

  const hintText =
    dodgeCount > 0
      ? airdrop.dodgeMessages[(dodgeCount - 1) % airdrop.dodgeMessages.length]
      : null;

  return (
    <motion.section
      key="scene-1"
      onPointerMove={handlePointerMove}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.08, filter: 'blur(12px)' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-dvh w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#9aaec0] via-[#8d9eb0] to-[#7c8c9c] text-[#1d232b]"
    >
      {/* Subtle cool studio vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(255,255,255,0.28),transparent_62%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_85%,rgba(30,45,62,0.18),transparent_50%)]" />

      {/* macOS Menu Bar */}
      <header className="relative z-30 flex h-8 w-full items-center justify-between border-b border-white/25 bg-white/40 px-3.5 text-[11px] font-medium text-[#1b222a]/90 backdrop-blur-xl sm:px-5 sm:text-xs">
        <div className="flex items-center gap-3 sm:gap-5">
          <span className="font-semibold tracking-tight">{statusBar.appName}</span>
          <nav className="hidden items-center gap-4 text-[#1b222a]/70 sm:flex">
            {statusBar.menus.map((m) => (
              <span key={m} className="cursor-default hover:text-[#1b222a]">
                {m}
              </span>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2.5 text-[11px] text-[#1b222a]/80 sm:gap-3.5">
          <span className="rounded-full bg-white/45 px-2 py-0.5 text-[10px] font-medium text-[#1b222a]/85">
            {statusBar.locationText}
          </span>
          <Search className="hidden h-3 w-3 sm:block" strokeWidth={2} />
          <Wifi className="hidden h-3.5 w-3.5 sm:block" strokeWidth={2} />
          <span className="tabular-nums">{clock}</span>
        </div>
      </header>

      {/* Center Stage: Floating 3D macOS Windows */}
      <main className="perspective-1200 relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-6 sm:px-6">
        {/* Top Poetic Heading like reference video */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-4 text-center sm:mb-5"
        >
          <p className="text-[19px] font-light tracking-tight text-white/95 drop-shadow-[0_2px_10px_rgba(34,48,64,0.22)] sm:text-[26px]">
            {heroCaption.lead}{' '}
            <span className="font-poetic text-[27px] font-normal italic sm:text-[37px]">
              {heroCaption.accent}
            </span>
          </p>
        </motion.div>

        {/* 3D Layered Desktop Composition */}
        <motion.div
          animate={{
            rotateY: tilt.x * 3.8,
            rotateX: -tilt.y * 2.6,
          }}
          transition={{ type: 'spring', stiffness: 110, damping: 18 }}
          className="preserve-3d relative mx-auto flex w-full max-w-[940px] flex-col items-center justify-center gap-4 lg:h-[400px] lg:flex-row lg:gap-0"
        >
          {/* Floating Left-Top Mini Polaroid Sticker */}
          <motion.div
            initial={{ opacity: 0, x: -35, rotate: -10 }}
            animate={{ opacity: 1, x: 0, rotate: -7 }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="hidden overflow-hidden rounded-2xl border-2 border-white/85 bg-white p-1.5 shadow-[0_22px_45px_rgba(24,36,48,0.28)] lg:absolute lg:top-0 lg:left-2 lg:z-10 lg:block lg:w-[175px]"
          >
            <img
              src={content.media.stickerPhoto}
              alt="Kenangan favorit"
              className="aspect-[3/4] w-full rounded-xl object-cover object-top"
            />
          </motion.div>

          {/* Right Background Finder Window (Recent UNSOED Folders) */}
          <motion.div
            initial={{ opacity: 0, x: 40, y: 16 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="hidden w-[320px] overflow-hidden rounded-2xl border border-white/65 bg-white/82 shadow-[0_26px_60px_rgba(24,36,48,0.24)] backdrop-blur-2xl lg:absolute lg:top-6 lg:right-0 lg:z-10 lg:block"
            style={{ transform: 'rotateY(-12deg) translateZ(-28px)' }}
          >
            <div className="flex items-center justify-between border-b border-black/6 bg-[#f2f4f7]/90 px-3 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </div>
              <span className="text-[10px] font-medium text-[#4a5565]">{finder.windowTitle}</span>
              <span className="w-8" />
            </div>

            <div className="grid grid-cols-[74px_1fr] gap-2 p-3">
              <div className="space-y-1.5 border-r border-black/6 pr-2 text-[10px] text-[#5e6a7a]">
                {finder.sidebar.map((item, idx) => (
                  <p
                    key={item}
                    className={`rounded-md px-1.5 py-0.5 ${
                      idx === 0 ? 'bg-[#e7effb] font-medium text-[#0a66e0]' : ''
                    }`}
                  >
                    {item}
                  </p>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2.5 pl-1">
                {finder.folders.map((folder) => (
                  <div key={folder} className="flex flex-col items-center text-center">
                    <div className="flex h-11 w-13 items-center justify-center rounded-xl bg-[#dcebff] text-[#2b8cff]">
                      <Folder className="h-7 w-7 fill-current/80" strokeWidth={1.2} />
                    </div>
                    <span className="mt-1 truncate text-[9px] font-medium text-[#3b4654]">
                      {folder}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Center Hero macOS Photos Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 w-full max-w-[490px] overflow-hidden rounded-[22px] border border-white/75 bg-white/92 shadow-[0_32px_75px_rgba(20,32,46,0.3)] backdrop-blur-2xl lg:w-[500px]"
          >
            {/* Window Top Bar */}
            <div className="flex items-center justify-between border-b border-black/6 bg-[#f7f8fa]/90 px-3.5 py-2.5 text-[11px] text-[#3f4a5a]">
              <button
                type="button"
                onClick={onAccept}
                className="inline-flex cursor-pointer items-center gap-0.5 font-medium text-[#0a66e0] hover:underline"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Recents</span>
              </button>
              <div className="text-center leading-tight">
                <p className="font-semibold text-[#1d232b]">Today</p>
                <p className="text-[9px] text-[#7a8698]">Purwokerto • 24°C</p>
              </div>
              <button
                type="button"
                onClick={onAccept}
                className="cursor-pointer font-medium text-[#0a66e0] hover:underline"
              >
                Open
              </button>
            </div>

            {/* Hero UNSOED / Purwokerto Photo */}
            <div className="relative h-[220px] w-full overflow-hidden bg-[#1e262e] sm:h-[268px]">
              <img
                src={content.media.heroPhoto}
                alt="Kenangan untukmu"
                className="h-full w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 to-transparent" />
              <p className="absolute bottom-2.5 left-3.5 text-[11px] font-medium text-white/95 drop-shadow">
                Purwokerto • 24°C • Untukmu
              </p>
            </div>

            {/* Photos Bottom Toolbar */}
            <div className="flex items-center justify-between border-t border-black/6 bg-[#f7f8fa]/92 px-6 py-2.5 text-[#5b6778]">
              <Share className="h-4 w-4" strokeWidth={1.7} />
              <Heart className="h-4 w-4 fill-[#ff3b5c] text-[#ff3b5c]" strokeWidth={1.7} />
              <Sparkles className="h-4 w-4 text-[#0a66e0]" strokeWidth={1.7} />
            </div>
          </motion.div>

          {/* Tilted Floating AirDrop Pop-up Card (Lower Left, exact reference vibe!) */}
          <motion.div
            initial={{ opacity: 0, x: -30, y: 24, rotate: -6 }}
            animate={{ opacity: 1, x: 0, y: 0, rotate: -4 }}
            transition={{ duration: 0.72, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-30 w-full max-w-[270px] overflow-visible rounded-[22px] border border-white/85 bg-white/94 p-3.5 text-center shadow-[0_26px_65px_rgba(18,28,40,0.34)] backdrop-blur-2xl lg:absolute lg:bottom-[-18px] lg:left-0 lg:w-[242px]"
          >
            <p className="text-[12px] font-semibold tracking-tight text-[#1a2028]">
              {airdrop.heading}
            </p>
            <p className="mt-0.5 text-[10px] leading-snug text-[#5d6878]">{airdrop.prompt}</p>

            <div className="mt-2.5 overflow-hidden rounded-xl border border-black/6 bg-[#f1f3f5]">
              <img
                src={content.media.airdropPreview}
                alt="Kenangan untukmu"
                className="h-[118px] w-full object-cover object-top"
              />
            </div>

            <div className="mt-3 grid grid-cols-2 items-center gap-2">
              <motion.button
                type="button"
                onMouseEnter={handleDeclineDodge}
                onTouchStart={handleDeclineDodge}
                onClick={handleDeclineDodge}
                animate={{ x: dodgeOffset.x, y: dodgeOffset.y }}
                transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                className="relative z-40 h-8 cursor-pointer rounded-lg bg-[#edf0f4] text-[11px] font-medium text-[#3b4554] transition-colors hover:bg-[#e1e6ec]"
              >
                {airdrop.declineLabel}
              </motion.button>

              <motion.button
                type="button"
                onClick={onAccept}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="h-8 cursor-pointer rounded-lg bg-[#0a7aff] text-[11px] font-semibold text-white shadow-[0_6px_16px_rgba(10,122,255,0.35)] transition-colors hover:bg-[#006be6]"
              >
                {airdrop.acceptLabel}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Subtle dodge hint */}
        <div className="mt-6 h-5 text-center lg:mt-8">
          <AnimatePresence mode="wait">
            {hintText ? (
              <motion.p
                key={dodgeCount}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="font-poetic text-lg text-white drop-shadow-[0_2px_8px_rgba(24,36,48,0.35)]"
              >
                {hintText}
              </motion.p>
            ) : (
              <p className="text-[11px] text-white/80 drop-shadow-[0_1px_6px_rgba(24,36,48,0.28)]">
                Klik <span className="font-semibold text-white">Accept</span> untuk membuka arsip & memutar <span className="italic">Asmara — Silver</span>
              </p>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Colorful Minimal macOS Dock */}
      <footer className="relative z-20 flex justify-center pb-4 sm:pb-5">
        <div className="flex items-center gap-2 rounded-2xl border border-white/50 bg-white/35 px-3 py-2 shadow-[0_14px_34px_rgba(24,36,48,0.2)] backdrop-blur-2xl sm:gap-2.5">
          {DOCK_ITEMS.map(({ id, label, bg, Icon }) => (
            <button
              key={id}
              type="button"
              title={label}
              onClick={id === 'music' || id === 'photos' ? onAccept : undefined}
              className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-br ${bg} text-white shadow-sm transition-transform duration-200 hover:-translate-y-1.5 sm:h-10 sm:w-10`}
            >
              <Icon className="h-4.5 w-4.5" strokeWidth={1.9} />
            </button>
          ))}
        </div>
      </footer>
    </motion.section>
  );
}
