'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Particle {
  angle: number;
  baseRadius: number;
  radialSpread: number;
  speed: number;
  size: number;
  alpha: number;
  tone: 'silver' | 'slate' | 'cobalt' | 'ice';
  phase: number;
  wobbleAmp: number;
}

const TONE_RGB: Record<Particle['tone'], [number, number, number]> = {
  silver: [230, 237, 247],
  slate:  [184, 197, 214],
  cobalt: [94, 139, 255],
  ice:    [137, 168, 232],
};

/**
 * Full-bleed orbital particle vortex rendered with delta-time HTML5 Canvas
 * and smooth DPR scaling. Expands, tilts upward, and softens as scroll
 * progresses past the hero so foreground copy stays crystal readable.
 */
export function ParticleVortexCanvas({ dimmed = false }: { dimmed?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dimmedRef = useRef(dimmed);
  dimmedRef.current = dimmed;
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let smoothedScroll = 0;

    const isMobile = width < 768;
    const count = isMobile ? 760 : 1280;

    const particles: Particle[] = Array.from({ length: count }, (_, i) => {
      const bandRoll = Math.random();
      // Concentrate particles into the orbital torus while dispersing spray outward
      const radialSpread =
        bandRoll < 0.72
          ? (Math.random() - 0.5) * 0.19 + (Math.random() - 0.5) * 0.08
          : (Math.random() - 0.35) * 0.42;
      const baseRadius = 0.255 + radialSpread;

      let tone: Particle['tone'] = 'silver';
      if (i % 5 === 0) tone = 'cobalt';
      else if (i % 4 === 0) tone = 'ice';
      else if (i % 2 === 0) tone = 'slate';

      return {
        angle: Math.random() * Math.PI * 2,
        baseRadius: Math.max(0.11, baseRadius),
        radialSpread,
        speed: (0.045 + Math.random() * 0.095) * (bandRoll < 0.72 ? 1 : 0.65),
        size: tone === 'cobalt' ? 1.15 + Math.random() * 1.4 : 0.75 + Math.random() * 1.15,
        alpha:
          bandRoll < 0.72
            ? 0.36 + Math.random() * 0.58
            : 0.14 + Math.random() * 0.32,
        tone,
        phase: Math.random() * Math.PI * 2,
        wobbleAmp: 4 + Math.random() * 14,
      };
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    let lastTime = performance.now();

    const frame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      const targetProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      smoothedScroll += (targetProgress - smoothedScroll) * 0.08;

      ctx.clearRect(0, 0, width, height);

      const minDim = Math.min(width, height);
      const motionScale = reduced ? 0.08 : 1;
      const expandScale = 1 + smoothedScroll * 0.42;
      const centerX = width * 0.5;
      const centerY = height * (0.43 - smoothedScroll * 0.14);
      const scrollFade = Math.max(0.24, 1 - smoothedScroll * 0.72) * (dimmedRef.current ? 0.22 : 1);
      const tiltY = 0.88 - smoothedScroll * 0.22;

      // Subtle atmospheric cobalt corona around the ring
      const corona = ctx.createRadialGradient(
        centerX,
        centerY,
        minDim * 0.12 * expandScale,
        centerX,
        centerY,
        minDim * 0.58 * expandScale,
      );
      corona.addColorStop(0, `rgba(3, 4, 6, ${0.95 * scrollFade})`);
      corona.addColorStop(0.45, `rgba(94, 139, 255, ${0.065 * scrollFade})`);
      corona.addColorStop(0.75, `rgba(137, 168, 232, ${0.025 * scrollFade})`);
      corona.addColorStop(1, 'rgba(3, 4, 6, 0)');
      ctx.fillStyle = corona;
      ctx.fillRect(0, 0, width, height);

      const elapsedSec = now * 0.001;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.angle += p.speed * dt * motionScale;

        const swirl =
          Math.sin(p.angle * 3 + elapsedSec * 0.7 * motionScale + p.phase) * p.wobbleAmp;
        const radiusPx = p.baseRadius * minDim * expandScale + swirl;

        const x = centerX + Math.cos(p.angle) * radiusPx;
        const y = centerY + Math.sin(p.angle) * radiusPx * tiltY;

        if (x < -12 || x > width + 12 || y < -12 || y > height + 12) continue;

        const shimmer =
          0.78 + 0.22 * Math.sin(elapsedSec * 1.6 * motionScale + p.phase);
        const alpha = p.alpha * shimmer * scrollFade;
        const [r, g, b] = TONE_RGB[p.tone];

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Preserve the deep hollow core inside the vortex center
      const coreMask = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        minDim * 0.16 * expandScale,
      );
      coreMask.addColorStop(0, 'rgba(3, 4, 6, 0.94)');
      coreMask.addColorStop(0.75, 'rgba(3, 4, 6, 0.55)');
      coreMask.addColorStop(1, 'rgba(3, 4, 6, 0)');
      ctx.fillStyle = coreMask;
      ctx.beginPath();
      ctx.arc(centerX, centerY, minDim * 0.18 * expandScale, 0, Math.PI * 2);
      ctx.fill();

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
