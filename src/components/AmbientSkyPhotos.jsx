import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { finalThemeData } from '../data/finalThemeData';

export function AmbientSkyPhotos({ active = false }) {
  const photos = finalThemeData.photos;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!active) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % photos.length);
    }, 3600);

    return () => window.clearInterval(timer);
  }, [active, photos.length]);

  if (!active || photos.length === 0) return null;

  const current = photos[index];
  const isLeft = index % 2 === 0;
  const rotate = isLeft ? -4 : 4;
  const desktopTopClass =
    index % 4 === 0
      ? 'sm:top-[20%]'
      : index % 4 === 1
        ? 'sm:top-[26%]'
        : index % 4 === 2
          ? 'sm:top-[32%]'
          : 'sm:top-[22%]';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] overflow-hidden"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{
            opacity: 0,
            scale: 0.94,
            y: 24,
            x: isLeft ? -16 : 16,
            rotate: rotate * 1.4,
            filter: 'blur(3px)',
          }}
          animate={{
            opacity: [0, 0.62, 0.56, 0],
            scale: [0.94, 1.0, 1.03, 1.05],
            y: [24, 0, -10, -26],
            x: 0,
            rotate,
            filter: ['blur(3px)', 'blur(0.7px)', 'blur(0.7px)', 'blur(3px)'],
          }}
          exit={{ opacity: 0, filter: 'blur(3px)' }}
          transition={{
            duration: 3.5,
            times: [0, 0.25, 0.72, 1],
            ease: 'easeInOut',
          }}
          className={`absolute top-[11%] overflow-hidden rounded-2xl border border-white/15 bg-black/20 shadow-[0_20px_60px_rgba(0,0,0,0.45)] ${desktopTopClass} ${
            isLeft
              ? 'left-4 sm:left-8 lg:left-[6vw]'
              : 'right-4 sm:right-8 lg:right-[6vw]'
          } ${
            current.orientation === 'landscape'
              ? 'w-[116px] aspect-[4/3] sm:w-[210px] lg:w-[265px]'
              : 'w-[92px] aspect-[3/4] sm:w-[168px] lg:w-[215px]'
          }`}
        >
          <img
            src={current.src}
            alt=""
            draggable={false}
            className={`h-full w-full object-cover ${
              current.orientation === 'portrait' ? 'object-top' : 'object-center'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030306]/32 via-transparent to-[#030306]/12" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
