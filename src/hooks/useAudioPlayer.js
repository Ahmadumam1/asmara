import { useCallback, useEffect, useRef, useState } from 'react';

export function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function useAudioPlayer(src, fallbackDuration = 222) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(fallbackDuration);
  const [isMuted, setIsMuted] = useState(false);
  const [isFallbackMode, setIsFallbackMode] = useState(false);

  // Sync real HTML5 audio events when available
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
        setIsFallbackMode(false);
      }
    };

    const handleTimeUpdate = () => {
      if (!isFallbackMode) {
        setCurrentTime(audio.currentTime);
      }
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    const handleError = () => {
      setIsFallbackMode(true);
      setDuration(fallbackDuration);
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, [src, fallbackDuration, isFallbackMode]);

  // Smooth preview timer if /public/audio/asmara.mp3 isn't placed yet
  useEffect(() => {
    if (!isFallbackMode || !isPlaying) return;

    const interval = window.setInterval(() => {
      setCurrentTime((prev) => {
        if (prev + 0.25 >= duration) {
          return 0;
        }
        return prev + 0.25;
      });
    }, 250);

    return () => window.clearInterval(interval);
  }, [isFallbackMode, isPlaying, duration]);

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || isFallbackMode) {
      setIsPlaying(true);
      return;
    }

    try {
      audio.muted = isMuted;
      if (audio.paused) {
        await audio.play();
      }
      setIsPlaying(true);
    } catch (err) {
      // Only fall back to simulated preview if the file itself actually fails to load.
      // Ignore transient AbortError / NotAllowedError so later clicks still play real audio!
      if (err && err.name === 'NotSupportedError') {
        setIsFallbackMode(true);
        setDuration(fallbackDuration);
        setIsPlaying(true);
      } else {
        setIsPlaying(false);
      }
    }
  }, [fallbackDuration, isFallbackMode, isMuted]);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (audio && !isFallbackMode) {
      audio.pause();
    }
    setIsPlaying(false);
  }, [isFallbackMode]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  const seek = useCallback(
    (nextTime) => {
      const clamped = Math.max(0, Math.min(duration, nextTime));
      setCurrentTime(clamped);
      const audio = audioRef.current;
      if (audio && !isFallbackMode) {
        audio.currentTime = clamped;
      }
    },
    [duration, isFallbackMode]
  );

  const restart = useCallback(() => {
    seek(0);
    if (!isPlaying) {
      play();
    }
  }, [isPlaying, play, seek]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (audioRef.current) {
        audioRef.current.muted = next;
      }
      return next;
    });
  }, []);

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return {
    audioRef,
    isPlaying,
    currentTime,
    duration,
    progress,
    isMuted,
    isFallbackMode,
    play,
    pause,
    togglePlay,
    seek,
    restart,
    toggleMute,
  };
}
