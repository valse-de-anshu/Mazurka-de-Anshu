import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftAmp: number;
  driftSpeed: number;
  phase: number;
  baseAlpha: number;
  alphaSpeed: number;
  tone: 'amber' | 'ivory' | 'rose';
}

/**
 * Featherweight ambient floating dust & candlelight ember particles.
 * Uses pre-rendered radial glow sprites (zero shadowBlur, zero per-frame gradients),
 * caps DPR at 1.5, pauses on hidden tabs, and respects prefers-reduced-motion.
 */
export function AmbientEmbers() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const createSprite = (innerColor: string, midColor: string) => {
      const size = 28;
      const off = document.createElement('canvas');
      off.width = size;
      off.height = size;
      const octx = off.getContext('2d');
      if (!octx) return off;
      const half = size / 2;
      const grad = octx.createRadialGradient(half, half, 0, half, half, half);
      grad.addColorStop(0, innerColor);
      grad.addColorStop(0.4, midColor);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      octx.fillStyle = grad;
      octx.fillRect(0, 0, size, size);
      return off;
    };

    const sprites = {
      amber: createSprite('rgba(255, 214, 156, 0.98)', 'rgba(214, 134, 78, 0.38)'),
      ivory: createSprite('rgba(250, 244, 234, 0.92)', 'rgba(232, 206, 198, 0.26)'),
      rose: createSprite('rgba(248, 188, 178, 0.85)', 'rgba(156, 56, 68, 0.26)'),
    };

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let rafId = 0;
    let isHidden = document.hidden;
    let lastTime = performance.now();

    const seedParticles = (w: number, h: number) => {
      const count = w < 768 ? 42 : 76;
      particles = Array.from({ length: count }, (_, i) => {
        const isBokeh = i % 10 === 0;
        const isFineDust = i % 3 === 1 && !isBokeh;
        const tone: Particle['tone'] =
          i % 6 === 0 ? 'rose' : i % 3 === 0 ? 'ivory' : 'amber';
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          size: isBokeh
            ? 18 + Math.random() * 16
            : isFineDust
            ? 3.5 + Math.random() * 3.5
            : 7 + Math.random() * 8,
          speedY: isBokeh
            ? 3 + Math.random() * 4.5
            : isFineDust
            ? 5 + Math.random() * 7
            : 8 + Math.random() * 12,
          driftAmp: isBokeh ? 16 + Math.random() * 20 : 9 + Math.random() * 16,
          driftSpeed: 0.22 + Math.random() * 0.42,
          phase: Math.random() * Math.PI * 2,
          baseAlpha: isBokeh
            ? 0.14 + Math.random() * 0.14
            : isFineDust
            ? 0.22 + Math.random() * 0.34
            : 0.26 + Math.random() * 0.36,
          alphaSpeed: 0.38 + Math.random() * 0.72,
          tone,
        };
      });
    };

    const resize = (force = false) => {
      const nextW = window.innerWidth;
      const nextH = Math.max(window.innerHeight, window.screen?.height ?? window.innerHeight);
      // Ignore height-only resizes caused by mobile browser address bar showing/hiding on scroll
      if (!force && Math.abs(nextW - width) < 2 && nextH <= height) {
        return;
      }
      const dpr = 1;
      width = nextW;
      height = nextH;
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedParticles(width, height);
    };

    let resizeTimer = 0;
    const handleResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => resize(false), 180);
    };

    resize(true);

    const tick = (now: number) => {
      if (isHidden) {
        rafId = 0;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now * 0.001;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.y -= p.speedY * dt;
        if (p.y < -p.size) {
          p.y = height + p.size;
          p.x = Math.random() * width;
        }
        const drawX = Math.round(p.x + Math.sin(t * p.driftSpeed + p.phase) * p.driftAmp);
        const drawY = Math.round(p.y);
        const alpha = p.baseAlpha * (0.55 + 0.45 * Math.sin(t * p.alphaSpeed + p.phase));
        const half = p.size * 0.5;
        ctx.globalAlpha = alpha;
        ctx.drawImage(sprites[p.tone], drawX - half, drawY - half, p.size, p.size);
      }
      ctx.globalAlpha = 1;

      rafId = window.requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      isHidden = document.hidden;
      if (!isHidden && rafId === 0) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches && rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
        ctx.clearRect(0, 0, width, height);
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    motionQuery.addEventListener('change', handleMotionChange);

    if (!isHidden) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      if (resizeTimer) window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 opacity-95"
      style={{ contain: 'strict', transform: 'translate3d(0, 0, 0)' }}
    />
  );
}
