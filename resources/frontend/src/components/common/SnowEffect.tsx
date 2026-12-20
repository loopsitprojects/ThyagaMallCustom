'use client';

import React, { useEffect, useRef, useState } from 'react';
import { api } from '@/services/api';

interface Flake {
  x: number;
  y: number;
  radius: number;
  speed: number;
  drift: number;
  phase: number;
  opacity: number;
}

/** Roughly one flake per 9,000 px² of screen, so phones get fewer than desktops. */
const FLAKE_DENSITY = 9000;
const MAX_FLAKES = 160;

function makeFlake(width: number, height: number, startAbove = false): Flake {
  const radius = 1 + Math.random() * 2.6;
  return {
    x: Math.random() * width,
    y: startAbove ? -radius - Math.random() * 40 : Math.random() * height,
    radius,
    speed: 0.35 + radius * 0.3 + Math.random() * 0.4,
    drift: 0.3 + Math.random() * 0.7,
    phase: Math.random() * Math.PI * 2,
    opacity: 0.55 + Math.random() * 0.4,
  };
}

/**
 * Christmas snowfall over the storefront, switched on and off in Admin → Snow Effect.
 * It never blocks clicks, pauses while the tab is hidden and stays off for visitors
 * who ask their device to reduce motion.
 */
export default function SnowEffect() {
  const [enabled, setEnabled] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let cancelled = false;
    api.getSnowEffect()
      .then((res) => {
        if (!cancelled && res.success) setEnabled(Boolean(res.data?.enabled));
      })
      .catch(() => {
        // Decoration only: if the setting can't be loaded, the store simply shows no snow.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let flakes: Flake[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastTime = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const target = Math.min(MAX_FLAKES, Math.round((width * height) / FLAKE_DENSITY));
      flakes = flakes.slice(0, target);
      while (flakes.length < target) flakes.push(makeFlake(width, height));
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      for (const flake of flakes) {
        context.beginPath();
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
        // A soft grey edge keeps white flakes visible over the store's white backgrounds.
        context.shadowColor = 'rgba(71, 85, 105, 0.6)';
        context.shadowBlur = 3;
        context.fill();
      }
    };

    const tick = (time: number) => {
      // Frame-rate independent: a 120 Hz screen moves flakes as fast as a 60 Hz one.
      const step = lastTime ? Math.min((time - lastTime) / 16.67, 3) : 1;
      lastTime = time;

      for (let i = 0; i < flakes.length; i++) {
        const flake = flakes[i];
        flake.phase += 0.01 * step;
        flake.y += flake.speed * step;
        flake.x += Math.sin(flake.phase) * flake.drift * step;
        if (flake.y - flake.radius > height) {
          flakes[i] = makeFlake(width, height, true);
        } else if (flake.x < -10) {
          flake.x = width + 10;
        } else if (flake.x > width + 10) {
          flake.x = -10;
        }
      }
      draw();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      lastTime = 0;
      if (reducedMotion.matches) {
        draw();
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(frame);
      } else {
        start();
      }
    };

    resize();
    start();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    reducedMotion.addEventListener('change', start);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      reducedMotion.removeEventListener('change', start);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[60] pointer-events-none"
    />
  );
}
