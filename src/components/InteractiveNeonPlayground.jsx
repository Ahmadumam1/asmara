import { useEffect, useRef } from 'react';

function getHeartPoint(t) {
  const x = 16 * Math.sin(t) ** 3;
  const y = -(
    13 * Math.cos(t) -
    5 * Math.cos(2 * t) -
    2 * Math.cos(3 * t) -
    Math.cos(4 * t)
  );
  return { x: x / 17.5, y: y / 17.5 };
}

function getRosePoint(t) {
  const k = 5;
  const r = Math.cos(k * t) * 0.88 + 0.14 * Math.cos(2 * k * t);
  return {
    x: r * Math.cos(t),
    y: r * Math.sin(t),
  };
}

function getButterflyPoint(t) {
  const exp = Math.exp(Math.cos(t));
  const factor = exp - 2 * Math.cos(4 * t) - Math.sin(t / 12) ** 5;
  const x = Math.sin(t) * factor;
  const y = -Math.cos(t) * factor;
  return { x: x / 3.9, y: y / 3.9 + 0.08 };
}

const MODE_CONFIG = {
  love: {
    getPoint: getHeartPoint,
    maxT: Math.PI * 2,
    steps: 220,
    colorA: '#ff2460',
    colorB: '#2a7dff',
    coreColor: '#fff6f9',
    speed: 0.42,
    trailLen: 0.28,
    rocketColor: '#ff6490',
    sparkColors: ['#ff2a68', '#ff85a8', '#ffffff', '#3d8bff'],
  },
  rose: {
    getPoint: getRosePoint,
    maxT: Math.PI * 2,
    steps: 320,
    colorA: '#ff5d8f',
    colorB: '#ffd166',
    coreColor: '#fffaf0',
    speed: 0.28,
    trailLen: 0.42,
    rocketColor: '#ffd166',
    sparkColors: ['#ff5d8f', '#ffb3c6', '#ffd166', '#fff5d6'],
  },
  butterfly: {
    getPoint: getButterflyPoint,
    maxT: Math.PI * 2,
    steps: 300,
    colorA: '#38d9ff',
    colorB: '#c77dff',
    coreColor: '#f6fbff',
    speed: 0.34,
    trailLen: 0.36,
    rocketColor: '#7ae7ff',
    sparkColors: ['#38d9ff', '#c77dff', '#ff8fab', '#ffffff'],
  },
};

const MAX_PARTICLES = 360;
const MAX_ROCKETS = 10;

export function InteractiveNeonPlayground({
  mode = 'love',
  isPlaying = false,
  burstCommand = null,
  showMainShape = true,
}) {
  const canvasRef = useRef(null);
  const modeRef = useRef(mode);
  const playingRef = useRef(isPlaying);
  const showShapeRef = useRef(showMainShape);
  const formProgressRef = useRef(0);
  const rocketsRef = useRef([]);
  const particlesRef = useRef([]);
  const spawnBurstAtRef = useRef(null);

  useEffect(() => {
    modeRef.current = mode;
    formProgressRef.current = 0;
  }, [mode]);

  useEffect(() => {
    playingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    showShapeRef.current = showMainShape;
    if (showMainShape) {
      formProgressRef.current = 0;
    }
  }, [showMainShape]);

  // Trigger a specific firework rocket (normal or slow-mo opening show!)
  useEffect(() => {
    if (burstCommand && spawnBurstAtRef.current) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      spawnBurstAtRef.current(
        w * (burstCommand.xFrac ?? 0.5),
        h * (burstCommand.yFrac ?? 0.4),
        burstCommand.mode ?? modeRef.current,
        Boolean(burstCommand.slowMo)
      );
    }
  }, [burstCommand]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const stars = Array.from({ length: 65 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
    }));

    const explodeShape = (cx, cy, activeMode, slowMo = false) => {
      const cfg = MODE_CONFIG[activeMode] || MODE_CONFIG.love;
      const count = activeMode === 'rose' ? 112 : activeMode === 'butterfly' ? 102 : 90;
      const burstScale =
        Math.min(width, height) *
        (slowMo ? (width < height ? 0.34 : 0.27) : width < height ? 0.25 : 0.17);
      const speedMul = slowMo ? 0.48 : 1;
      const decayMul = slowMo ? 0.44 : 1;
      const gravMul = slowMo ? 0.25 : 1;

      for (let i = 0; i < count; i++) {
        const t = (i / count) * cfg.maxT;
        const pt = cfg.getPoint(t);
        const speedFactor = 1.0 + (Math.random() - 0.5) * 0.12;
        const col = cfg.sparkColors[i % cfg.sparkColors.length];
        particlesRef.current.push({
          x: cx,
          y: cy,
          vx: ((pt.x * burstScale * speedFactor) / 26) * speedMul,
          vy: ((pt.y * burstScale * speedFactor) / 26) * speedMul,
          life: 1,
          decay: (0.011 + Math.random() * 0.007) * decayMul,
          size: (slowMo ? 2.2 : 1.8) + Math.random() * 1.6,
          color: col,
          gravity: 0.024 * gravMul,
          drag: slowMo ? 0.992 : 0.985,
        });
      }

      for (let i = 0; i < (slowMo ? 34 : 24); i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = (1.2 + Math.random() * 4.0) * speedMul;
        particlesRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 1,
          decay: (0.017 + Math.random() * 0.013) * decayMul,
          size: (slowMo ? 1.4 : 1.1) + Math.random() * 1.4,
          color: cfg.sparkColors[Math.floor(Math.random() * cfg.sparkColors.length)],
          gravity: 0.042 * gravMul,
          drag: slowMo ? 0.99 : 0.985,
        });
      }

      if (particlesRef.current.length > MAX_PARTICLES) {
        particlesRef.current.splice(0, particlesRef.current.length - MAX_PARTICLES);
      }
    };

    const launchRocket = (targetX, targetY, activeMode, slowMo = false) => {
      const cfg = MODE_CONFIG[activeMode] || MODE_CONFIG.love;
      if (rocketsRef.current.length >= MAX_ROCKETS) {
        rocketsRef.current.shift();
      }
      const startX = targetX + (Math.random() - 0.5) * 40;
      const startY = height - 24;
      rocketsRef.current.push({
        x: startX,
        y: startY,
        targetX,
        targetY,
        mode: activeMode,
        slowMo,
        speed: slowMo ? 6.2 : 12.5,
        color: cfg.rocketColor,
        trail: [],
      });
    };

    spawnBurstAtRef.current = (tx, ty, m, slowMo) => launchRocket(tx, ty, m, slowMo);

    const handlePointerDown = (e) => {
      if (!showShapeRef.current) return;
      if (e.target.closest('button, a, input, [role="button"]')) return;
      if (window.scrollY > window.innerHeight * 0.65) return;
      launchRocket(e.clientX, e.clientY, modeRef.current, false);
    };

    window.addEventListener('pointerdown', handlePointerDown);

    const drawNeonTrail = (cfg, scale, cx, cy, startFrac, endFrac, color, lineWidth, rot = 0) => {
      const segments = 68;
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i <= segments; i++) {
        const f = startFrac + (endFrac - startFrac) * (i / segments);
        const t = f * cfg.maxT;
        const p = cfg.getPoint(t);
        const rx = p.x * Math.cos(rot) - p.y * Math.sin(rot);
        const ry = p.x * Math.sin(rot) + p.y * Math.cos(rot);
        const sx = cx + rx * scale;
        const sy = cy + ry * scale;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }

      ctx.strokeStyle = color;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.shadowColor = color;
      ctx.shadowBlur = 24;
      ctx.lineWidth = lineWidth;
      ctx.stroke();

      ctx.shadowBlur = 6;
      ctx.strokeStyle = cfg.coreColor;
      ctx.lineWidth = Math.max(1.2, lineWidth * 0.34);
      ctx.stroke();
      ctx.restore();
    };

    let rafId = 0;
    let time = 0;
    let last = performance.now();

    const animate = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (window.scrollY > height * 0.92) {
        rafId = window.requestAnimationFrame(animate);
        return;
      }

      time += dt * (playingRef.current ? 1.15 : 0.9);

      if (showShapeRef.current && formProgressRef.current < 1) {
        formProgressRef.current = Math.min(1, formProgressRef.current + dt * 0.72);
      }
      const easeForm = 1 - (1 - formProgressRef.current) ** 3;

      const activeMode = modeRef.current;
      const cfg = MODE_CONFIG[activeMode] || MODE_CONFIG.love;

      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#030306';
      ctx.fillRect(0, 0, width, height);

      for (const s of stars) {
        const alpha = 0.16 + 0.25 * (0.5 + 0.5 * Math.sin(time * 1.4 + s.phase));
        ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'lighter';

      // Draw continuous neon shape only once the slow-mo opening show finishes!
      if (showShapeRef.current) {
        const isPortrait = width < height;
        const cx = width * 0.5;
        const cy = height * (isPortrait ? 0.43 : 0.45);
        const baseScale = Math.min(width, height) * (isPortrait ? 0.36 : 0.31);
        const breath = 1 + (playingRef.current ? 0.045 : 0.022) * Math.sin(time * 2.6);
        const scale = baseScale * breath;

        const rotation =
          activeMode === 'rose'
            ? time * 0.18
            : activeMode === 'butterfly'
              ? Math.sin(time * 1.35) * 0.06
              : 0;

        ctx.save();
        ctx.beginPath();
        const maxSteps = Math.floor(cfg.steps * easeForm);
        for (let i = 0; i <= maxSteps; i++) {
          const t = (i / cfg.steps) * cfg.maxT;
          const p = cfg.getPoint(t);
          const rx = p.x * Math.cos(rotation) - p.y * Math.sin(rotation);
          const ry = p.x * Math.sin(rotation) + p.y * Math.cos(rotation);
          const sx = cx + rx * scale;
          const sy = cy + ry * scale;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = cfg.colorA;
        ctx.globalAlpha = 0.24 + 0.1 * Math.sin(time * 2);
        ctx.lineWidth = isPortrait ? 3.2 : 2.6;
        ctx.shadowColor = cfg.colorA;
        ctx.shadowBlur = 16;
        ctx.stroke();
        ctx.restore();

        const headA = (time * cfg.speed) % 1;
        const trailLen = cfg.trailLen * easeForm;
        const lw = isPortrait ? 5.2 : 4.4;

        drawNeonTrail(cfg, scale, cx, cy, headA - trailLen, headA, cfg.colorA, lw, rotation);
        drawNeonTrail(
          cfg,
          scale,
          cx,
          cy,
          headA + 0.5 - trailLen,
          headA + 0.5,
          cfg.colorB,
          lw,
          rotation
        );
      }

      // Rising rockets
      for (let i = rocketsRef.current.length - 1; i >= 0; i--) {
        const r = rocketsRef.current[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > (r.slowMo ? 16 : 10)) r.trail.shift();

        const dx = r.targetX - r.x;
        const dy = r.targetY - r.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 16) {
          explodeShape(r.targetX, r.targetY, r.mode, r.slowMo);
          rocketsRef.current.splice(i, 1);
          continue;
        }

        const step = Math.min(dist, r.speed);
        r.x += (dx / dist) * step;
        r.y += (dy / dist) * step;

        ctx.beginPath();
        r.trail.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.strokeStyle = r.color;
        ctx.globalAlpha = 0.7;
        ctx.lineWidth = r.slowMo ? 4.8 : 4.0;
        ctx.stroke();

        ctx.globalAlpha = 1;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.slowMo ? 3.2 : 2.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Fast double-circle additive glow particles
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.life -= p.decay;

        if (p.life <= 0) {
          particlesRef.current.splice(i, 1);
          continue;
        }

        const radius = p.size * (0.55 + 0.45 * p.life);
        ctx.globalAlpha = Math.max(0, p.life * 0.44);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius * 2.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.life > 0.45 ? '#ffffff' : p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 h-full w-full cursor-crosshair bg-[#030306]"
    />
  );
}
