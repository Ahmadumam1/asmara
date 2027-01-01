import React, { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { scrapbookData } from '../data/scrapbookData';
import { formatTime } from '../hooks/useAudioPlayer';
import { Waveform } from './Waveform';

const HardCover = forwardRef(function HardCover({ children, className = '' }, ref) {
  return (
    <div
      ref={ref}
      data-density="hard"
      className={`linen-cover relative h-full w-full overflow-hidden text-[#fbf3e6] shadow-2xl ${className}`}
    >
      {children}
    </div>
  );
});

const PaperPage = forwardRef(function PaperPage(
  { children, side = 'left', pageNum },
  ref
) {
  return (
    <div
      ref={ref}
      data-density="soft"
      className={`zine-paper relative h-full w-full overflow-hidden text-[#2e2119] ${
        side === 'left'
          ? 'shadow-[inset_-14px_0_24px_-16px_rgba(45,28,16,0.32)]'
          : 'shadow-[inset_14px_0_24px_-16px_rgba(45,28,16,0.32)]'
      }`}
    >
      <div className="flex h-full w-full flex-col justify-between p-5 sm:p-7">
        {children}
        {pageNum && (
          <div
            className={`mt-2 text-[10px] font-medium tracking-[0.16em] text-[#9b856d] ${
              side === 'left' ? 'text-left' : 'text-right'
            }`}
          >
            {pageNum}
          </div>
        )}
      </div>
    </div>
  );
});

// Block every pointer/mouse/touch start event so react-pageflip never starts a conflicting drag
function stopFlipEvents(e) {
  e.stopPropagation();
}

function TapedPhoto({ photo, onOpen, className = '', rotate = 0 }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onOpen(photo);
      }}
      onPointerDown={stopFlipEvents}
      onMouseDown={stopFlipEvents}
      onTouchStart={stopFlipEvents}
      style={{ transform: `rotate(${rotate}deg)` }}
      className={`group relative cursor-pointer rounded-[4px] bg-[#fffdf9] p-1.5 pb-2.5 text-left shadow-[0_10px_22px_rgba(48,30,18,0.18)] ring-1 ring-[#e2d5c1] transition-transform duration-300 hover:z-20 hover:scale-[1.03] hover:rotate-0 ${className}`}
    >
      <span
        aria-hidden="true"
        className={`washi-tape ${photo.tape} pointer-events-none absolute -top-2 left-1/2 h-3.5 w-14 -translate-x-1/2 rotate-[-2deg] rounded-[1px]`}
      />
      <div
        className={`relative w-full overflow-hidden rounded-[2px] bg-[#241c17] ${
          photo.orientation === 'landscape' ? 'aspect-[4/3]' : 'aspect-[3/4]'
        }`}
      >
        <img
          src={photo.src}
          alt={photo.caption}
          draggable={false}
          className={`h-full w-full select-none object-cover ${
            photo.orientation === 'portrait' ? 'object-top' : 'object-center'
          }`}
        />
      </div>
      <div className="mt-1.5 flex items-baseline justify-between gap-1.5 px-0.5">
        <p className="font-poetic truncate text-[14px] leading-none text-[#33241c] sm:text-[15px]">
          {photo.caption}
        </p>
        <span className="shrink-0 text-[8px] font-medium tracking-[0.1em] text-[#8d7965]">
          {photo.num}
        </span>
      </div>
    </button>
  );
}

function PhotoLightbox({ photo, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#231a15]/82 p-4 backdrop-blur-lg"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.88, rotate: -2 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        exit={{ opacity: 0, scale: 0.9, rotate: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-xl rounded-[8px] bg-[#fffdf9] p-3 pb-4 shadow-[0_36px_95px_rgba(0,0,0,0.5)] ring-1 ring-[#e5d9c6] sm:p-4 sm:pb-5"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup foto"
          className="absolute -top-3.5 -right-3.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#5b222a] text-[#fff6ea] shadow-lg transition-transform hover:scale-110"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        <div className="max-h-[70vh] w-full overflow-hidden rounded-[4px] bg-[#1e1814]">
          <img
            src={photo.src}
            alt={photo.caption}
            className="max-h-[70vh] w-full object-contain"
          />
        </div>

        <div className="mt-3 flex items-baseline justify-between gap-3 px-1">
          <p className="font-poetic text-[24px] leading-tight text-[#2e221a]">
            {photo.caption}
          </p>
          <span className="shrink-0 text-[10px] font-medium tracking-[0.16em] text-[#85725d]">
            {photo.num}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ScrapbookBook({ player, embedded = false }) {
  const bookRef = useRef(null);
  const isFlippingRef = useRef(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const { cover, spreads, track } = scrapbookData;
  const totalPages = spreads.length * 2 + 2;

  const handleStateChange = useCallback((e) => {
    isFlippingRef.current = e.data === 'flipping' || e.data === 'user_fold';
  }, []);

  const handleFlipEvent = useCallback((e) => {
    setCurrentPage(e.data);
  }, []);

  const goPrev = useCallback(() => {
    if (isFlippingRef.current) return;
    bookRef.current?.pageFlip()?.flipPrev();
  }, []);

  const goNext = useCallback(() => {
    if (isFlippingRef.current) return;
    const api = bookRef.current?.pageFlip();
    if (!api) return;
    if (api.getCurrentPageIndex() === 0) {
      api.flip(1);
    } else {
      api.flipNext();
    }
  }, []);

  const goToPage = useCallback((pageNum) => {
    if (isFlippingRef.current) return;
    bookRef.current?.pageFlip()?.flip(pageNum);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (lightboxPhoto) {
        if (e.key === 'Escape') setLightboxPhoto(null);
        return;
      }
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxPhoto, goNext, goPrev]);

  // Memoize pages so audio timeupdate ticks NEVER re-render HTMLFlipBook mid-curl!
  const pages = useMemo(() => {
    const list = [];

    // Front Hardcover
    list.push(
      <HardCover key="front-cover">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/32 to-transparent" />
        <div className="pointer-events-none absolute inset-3.5 left-5 rounded-[10px] border border-[#f2dec0]/20" />

        <div className="flex h-full w-full flex-col items-center justify-center px-6 py-8 text-center">
          <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#f0d8b9]/80">
            {cover.eyebrow}
          </p>
          <h1 className="font-poetic mt-1.5 text-[52px] leading-[0.95] text-[#fffaf2] sm:text-[58px]">
            {cover.title}
          </h1>
          <p className="mt-1 text-xs font-medium tracking-[0.16em] text-[#f3ddc1]">
            {cover.subtitle}
          </p>

          <div className="relative mt-5 w-full max-w-[235px] rotate-[-2.5deg] rounded-[5px] bg-[#fffdf8] p-2 pb-3 shadow-[0_18px_36px_rgba(0,0,0,0.4)]">
            <span
              aria-hidden="true"
              className="washi-tape washi-gold absolute -top-2 left-1/2 h-4 w-16 -translate-x-1/2 rotate-[2deg] rounded-[1px]"
            />
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#241c17]">
              <img
                src={cover.heroPhoto}
                alt="Sampul Asmara"
                draggable={false}
                className="h-full w-full object-cover"
              />
            </div>
            <p className="font-poetic mt-2 text-[17px] text-[#35261d]">{cover.badge}</p>
          </div>

          <p className="font-poetic mt-5 max-w-[260px] text-[19px] leading-snug text-[#f6ead9]/90">
            {cover.caption}
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            onPointerDown={stopFlipEvents}
            onMouseDown={stopFlipEvents}
            onTouchStart={stopFlipEvents}
            className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#fff5e6] px-5 py-2 text-xs font-semibold text-[#4a1c22] shadow-lg transition-transform hover:scale-105 active:scale-95"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>{cover.openLabel}</span>
          </button>

          <p className="mt-3 text-[10px] text-[#f0d8b9]/65">
            atau tarik sudut kanan bawah untuk membalik
          </p>
        </div>
      </HardCover>
    );

    // Inner 12 soft curling pages (6 spreads covering all 17 personal photos)
    spreads.forEach((sp, idx) => {
      const variant = idx % 2;

      list.push(
        <PaperPage key={`${sp.id}-L`} side="left" pageNum={sp.pageLeft}>
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between text-[9.5px] font-medium uppercase tracking-[0.2em] text-[#8f7862]">
              <span>{sp.chapter}</span>
              <span>{sp.dateStamp}</span>
            </div>

            <h2 className="font-poetic mt-1.5 text-[32px] leading-[1.04] text-[#2e2119] sm:text-[38px]">
              {sp.title}
            </h2>
            <div className="mt-1 h-[2px] w-16 rounded-full bg-[#c99288]/70" />

            <p className="mt-2.5 text-[12px] leading-relaxed text-[#554537] sm:text-[13px]">
              {sp.note}
            </p>

            <div className="mt-auto flex justify-center pt-3">
              <TapedPhoto
                photo={sp.mainPhoto}
                onOpen={setLightboxPhoto}
                rotate={variant === 0 ? -2.2 : 1.8}
                className="w-full max-w-[295px]"
              />
            </div>
          </div>
        </PaperPage>
      );

      list.push(
        <PaperPage key={`${sp.id}-R`} side="right" pageNum={sp.pageRight}>
          {sp.isClosing ? (
            <div className="flex h-full flex-col items-center justify-center gap-5 text-center">
              <TapedPhoto
                photo={sp.sidePhotos[0]}
                onOpen={setLightboxPhoto}
                rotate={2.4}
                className="w-full max-w-[198px]"
              />

              <div className="max-w-[280px]">
                <p className="font-poetic text-[25px] leading-snug text-[#3d2322] sm:text-[28px]">
                  {sp.quote}
                </p>
                <p className="mt-2 text-[11px] font-medium tracking-[0.14em] text-[#7a6451]">
                  {sp.signature}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col justify-between">
              <div className="flex flex-1 items-center justify-center gap-2.5 pt-2 sm:gap-3.5">
                <TapedPhoto
                  photo={sp.sidePhotos[0]}
                  onOpen={setLightboxPhoto}
                  rotate={variant === 0 ? -3.4 : -2.2}
                  className="w-[48%] max-w-[162px] self-start"
                />
                <TapedPhoto
                  photo={sp.sidePhotos[1]}
                  onOpen={setLightboxPhoto}
                  rotate={variant === 0 ? 3.2 : 3.8}
                  className="mt-8 w-[48%] max-w-[162px] self-end"
                />
              </div>

              <blockquote className="mt-4 border-l-2 border-[#c99288] pl-3">
                <p className="font-poetic text-[20px] leading-snug text-[#462925] sm:text-[22px]">
                  {sp.quote}
                </p>
              </blockquote>
            </div>
          )}
        </PaperPage>
      );
    });

    // Back Hardcover
    list.push(
      <HardCover key="back-cover">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-4 bg-gradient-to-l from-black/32 to-transparent" />
        <div className="pointer-events-none absolute inset-3.5 right-5 rounded-[10px] border border-[#f2dec0]/18" />

        <div className="flex h-full w-full flex-col items-center justify-center px-8 text-center">
          <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#f0d8b9]/75">
            Akhir Halaman
          </p>
          <p className="font-poetic mt-3 text-[34px] leading-tight text-[#fffaf2]">
            terima kasih sudah membaca sampai sini.
          </p>
          <p className="mt-2 text-xs tracking-[0.14em] text-[#f0d8b9]/80">
            — untuk @revalyeaa
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goToPage(0);
            }}
            onPointerDown={stopFlipEvents}
            onMouseDown={stopFlipEvents}
            onTouchStart={stopFlipEvents}
            className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#fff5e6] px-5 py-2 text-xs font-semibold text-[#4a1c22] shadow-lg transition-transform hover:scale-105 active:scale-95"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Kembali ke Sampul</span>
          </button>
        </div>
      </HardCover>
    );

    return list;
  }, [cover, spreads, goNext, goToPage]);

  if (embedded) {
    return (
      <div className="relative flex w-full flex-col items-center justify-center px-3 py-4 sm:px-6">
        <p className="mb-4 rounded-full border border-white/15 bg-black/45 px-3.5 py-1 text-[10px] font-medium tracking-[0.08em] text-white/75">
          Tarik sudut halaman (atau klik tombol di bawah) untuk membalik
        </p>

        <div className="relative z-10 mx-auto flex w-full max-w-[920px] items-center justify-center">
          <HTMLFlipBook
            ref={bookRef}
            width={420}
            height={545}
            size="stretch"
            minWidth={290}
            maxWidth={460}
            minHeight={420}
            maxHeight={590}
            maxShadowOpacity={0.48}
            showCover={true}
            mobileScrollSupport={true}
            usePortrait={true}
            showPageCorners={true}
            flippingTime={760}
            swipeDistance={24}
            onFlip={handleFlipEvent}
            onChangeState={handleStateChange}
            className="mx-auto drop-shadow-[0_28px_56px_rgba(0,0,0,0.58)]"
          >
            {pages}
          </HTMLFlipBook>
        </div>

        <div className="relative z-20 mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            disabled={currentPage === 0}
            className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-black/55 px-4 text-xs font-medium text-white/90 transition-colors hover:bg-black/80 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Balik Kiri</span>
          </button>

          <span className="min-w-[64px] text-center text-[11px] font-medium tabular-nums text-white/70">
            {currentPage === 0
              ? 'Sampul'
              : currentPage >= totalPages - 1
                ? 'Penutup'
                : `${currentPage} / ${totalPages - 2}`}
          </span>

          <button
            type="button"
            onClick={goNext}
            disabled={currentPage >= totalPages - 1}
            className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-full border border-[#ff4d79]/40 bg-[#5b222a]/90 px-4 text-xs font-medium text-[#fff6ea] transition-colors hover:bg-[#702933] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <span>Balik Kanan</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <AnimatePresence>
          {lightboxPhoto && (
            <PhotoLightbox photo={lightboxPhoto} onClose={() => setLightboxPhoto(null)} />
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="desk-surface relative flex min-h-dvh w-full flex-col justify-between overflow-hidden px-3 py-4 pb-24 text-[#2e221a] sm:px-6 sm:py-5 sm:pb-24">
      <header className="relative z-20 mx-auto flex w-full max-w-5xl items-center justify-between">
        <button
          type="button"
          onClick={() => goToPage(0)}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white/60 px-3 py-1.5 text-[11px] font-medium tracking-[0.12em] text-[#533c2e] uppercase backdrop-blur-md hover:bg-white/85"
        >
          <BookOpen className="h-3.5 w-3.5 text-[#8f4448]" />
          <span>@revalyeaa</span>
        </button>

        <span className="rounded-full bg-white/55 px-3 py-1 text-[10px] font-medium text-[#6b5443] backdrop-blur-md">
          Tarik sudut halaman untuk membalik
        </span>
      </header>

      <main className="relative z-10 mx-auto my-3 flex w-full max-w-[920px] flex-1 items-center justify-center">
        <HTMLFlipBook
          ref={bookRef}
          width={420}
          height={545}
          size="stretch"
          minWidth={290}
          maxWidth={460}
          minHeight={420}
          maxHeight={590}
          maxShadowOpacity={0.48}
          showCover={true}
          mobileScrollSupport={true}
          usePortrait={true}
          showPageCorners={true}
          flippingTime={760}
          swipeDistance={24}
          onFlip={handleFlipEvent}
          onChangeState={handleStateChange}
          className="mx-auto drop-shadow-[0_32px_55px_rgba(52,32,20,0.3)]"
        >
          {pages}
        </HTMLFlipBook>
      </main>

      <div className="relative z-20 mx-auto mb-2 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={goPrev}
          disabled={currentPage === 0}
          className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-full bg-white/68 px-4 text-xs font-medium text-[#4a3629] shadow-sm backdrop-blur-md transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Balik Kiri</span>
        </button>

        <span className="min-w-[64px] text-center text-[11px] font-medium tabular-nums text-[#6d5746]">
          {currentPage === 0
            ? 'Sampul'
            : currentPage >= totalPages - 1
              ? 'Penutup'
              : `${currentPage} / ${totalPages - 2}`}
        </span>

        <button
          type="button"
          onClick={goNext}
          disabled={currentPage >= totalPages - 1}
          className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-full bg-[#5b222a] px-4 text-xs font-medium text-[#fff6ea] shadow-sm transition-colors hover:bg-[#6f2b34] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <span>Balik Kanan</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="fixed inset-x-0 bottom-3.5 z-30 flex justify-center px-3">
        <div className="flex w-full max-w-[355px] items-center gap-2.5 rounded-full border border-[#5b222a]/12 bg-white/82 py-1.5 pr-2.5 pl-1.5 text-[#2f2219] shadow-[0_14px_34px_rgba(62,40,24,0.16)] backdrop-blur-xl">
          <img
            src={track.cover}
            alt={track.title}
            className={`h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-[#e2d4bf] ${
              player.isPlaying ? 'animate-[spin_10s_linear_infinite]' : ''
            }`}
          />

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <p className="truncate text-[11px] font-semibold">
                {track.title}{' '}
                <span className="font-normal text-[#7c6655]">— {track.artist}</span>
              </p>
              <span className="shrink-0 text-[9px] tabular-nums text-[#8a7562]">
                {formatTime(player.currentTime)}
              </span>
            </div>
            <div className="mt-1 flex items-center gap-2">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-[#e4d7c5]">
                <div
                  className="h-full rounded-full bg-[#8f3f46] transition-[width] duration-150"
                  style={{ width: `${player.progress}%` }}
                />
              </div>
              <Waveform isPlaying={player.isPlaying} color="bg-[#8f3f46]" className="h-2.5" />
            </div>
          </div>

          <button
            type="button"
            onClick={player.toggleMute}
            aria-label={player.isMuted ? 'Nyalakan suara' : 'Bisukan suara'}
            className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#6f5a4a] hover:bg-black/5"
          >
            {player.isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={player.togglePlay}
            aria-label={player.isPlaying ? 'Jeda lagu' : 'Putar lagu'}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#5b222a] text-[#fff6ea] transition-transform hover:scale-105"
          >
            {player.isPlaying ? (
              <Pause className="h-3.5 w-3.5 fill-current" />
            ) : (
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {lightboxPhoto && (
          <PhotoLightbox photo={lightboxPhoto} onClose={() => setLightboxPhoto(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
