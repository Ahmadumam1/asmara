const BAR_HEIGHTS = [42, 78, 56, 94, 48, 86, 62, 100, 50, 74, 40, 82, 58, 68, 44];

export function Waveform({ isPlaying = false, color = 'bg-current', className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`flex h-4 items-center gap-[2.5px] ${className}`}
    >
      {BAR_HEIGHTS.map((height, idx) => (
        <span
          key={idx}
          className={`w-[2px] rounded-full ${color} ${isPlaying ? 'wave-bar' : 'opacity-45'}`}
          style={{
            height: `${Math.max(26, height * 0.9)}%`,
            animationDelay: isPlaying ? `${(idx * 0.09).toFixed(2)}s` : undefined,
            animationDuration: isPlaying ? `${0.85 + (idx % 4) * 0.18}s` : undefined,
          }}
        />
      ))}
    </div>
  );
}
