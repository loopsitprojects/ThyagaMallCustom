'use client';

import React, { useEffect, useState } from 'react';
import { useChristmasEffects } from '@/hooks/useChristmasEffects';

/** A trail of twinkling gold stars behind the sleigh. */
const SPARKLES = [
  { left: '-3%', top: '70%', delay: '0s', size: 10 },
  { left: '-9%', top: '58%', delay: '0.25s', size: 7 },
  { left: '-15%', top: '76%', delay: '0.5s', size: 9 },
  { left: '-22%', top: '62%', delay: '0.75s', size: 6 },
  { left: '-29%', top: '72%', delay: '1s', size: 8 },
];

/** First flight a few seconds after the page opens, then one every 25–45 seconds. */
const FIRST_FLIGHT_MS = 4000;
const PAUSE_MIN_MS = 25000;
const PAUSE_MAX_MS = 45000;

function Reindeer({ x, delay }: { x: number; delay: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      {/* back legs */}
      <g className="santa-leg" style={{ animationDelay: delay, transformOrigin: '18px 58px' }}>
        <path d="M16 58 L8 74 L12 75 L20 61" fill="#6b4423" />
        <path d="M22 58 L20 75 L24 75 L27 60" fill="#7a4e29" />
      </g>
      {/* body */}
      <ellipse cx="32" cy="52" rx="22" ry="10" fill="#8b5a2b" />
      <ellipse cx="34" cy="56" rx="14" ry="5" fill="#c49a6c" />
      <path d="M11 47 q-6 -3 -8 2 q4 1 8 2 z" fill="#f5f0e6" />
      {/* front legs */}
      <g className="santa-leg santa-leg-front" style={{ animationDelay: delay, transformOrigin: '46px 58px' }}>
        <path d="M42 58 L48 73 L52 72 L47 58" fill="#7a4e29" />
        <path d="M48 57 L58 69 L61 66 L52 56" fill="#6b4423" />
      </g>
      {/* neck and head */}
      <path d="M46 48 Q54 40 56 30 L63 32 Q62 44 53 54 Z" fill="#8b5a2b" />
      <ellipse cx="64" cy="29" rx="9" ry="6" fill="#8b5a2b" transform="rotate(-12 64 29)" />
      <ellipse cx="72" cy="31" rx="3.2" ry="2.6" fill="#2b1a10" />
      <circle cx="63" cy="26" r="1.3" fill="#1f130b" />
      <path d="M57 23 q-3 -4 -7 -3 q3 3 7 5 z" fill="#6b4423" />
      {/* antlers */}
      <path d="M60 22 C58 12 52 8 48 4 M56 14 L50 13 M58 18 L53 19 M64 21 C66 11 71 7 76 4 M67 13 L72 13 M66 17 L71 19" stroke="#c9a36b" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      {/* harness collar with a bell */}
      <path d="M50 44 Q55 50 58 41" stroke="#b91c1c" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <circle cx="54" cy="48" r="2.4" fill="#f5c542" />
    </g>
  );
}

/** Santa waving from his gift-filled sleigh, pulled by two reindeer, facing right. Original artwork. */
export function SleighArt() {
  return (
    <svg viewBox="0 0 330 100" aria-hidden="true" focusable="false" className="w-full h-auto overflow-visible">
      {/* reins from the sleigh to the reindeer */}
      <path d="M128 50 C170 44 190 46 238 44 M128 50 C160 52 175 50 208 49" stroke="#d4a017" strokeWidth="1.8" fill="none" />

      <Reindeer x={176} delay="0s" />
      <Reindeer x={248} delay="-0.18s" />

      {/* sack of presents behind Santa */}
      <path d="M22 52 C14 30 30 18 46 22 C58 25 60 40 56 54 Z" fill="#8a5a33" />
      <path d="M38 22 q4 -6 10 -2" stroke="#5c3a1e" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <rect x="26" y="18" width="13" height="12" rx="1.5" fill="#5b21b6" transform="rotate(-10 32 24)" />
      <path d="M32.5 17 v14 M26 24 h13" stroke="#f5c542" strokeWidth="1.8" transform="rotate(-10 32 24)" />
      <rect x="42" y="14" width="11" height="11" rx="1.5" fill="#e11d48" transform="rotate(8 47 19)" />
      <path d="M47.5 13 v13 M42 19.5 h11" stroke="#ffffff" strokeWidth="1.6" transform="rotate(8 47 19)" />

      {/* Santa */}
      <path d="M62 54 C60 36 70 26 82 26 C94 26 100 36 98 54 Z" fill="#d6242f" />
      <path d="M78 30 h8 v24 h-8 z" fill="#ffffff" opacity="0.9" />
      <rect x="60" y="44" width="40" height="5" fill="#1f2937" />
      <rect x="77" y="43" width="7" height="7" rx="1" fill="#f5c542" />
      {/* waving arm */}
      <g className="santa-wave" style={{ transformOrigin: '94px 34px' }}>
        <path d="M93 32 C100 24 104 16 106 10" stroke="#d6242f" strokeWidth="7" strokeLinecap="round" fill="none" />
        <circle cx="106.5" cy="8.5" r="4.2" fill="#ffffff" />
      </g>
      {/* head, beard and hat */}
      <circle cx="82" cy="20" r="8.5" fill="#f6c9a8" />
      <path d="M72 21 C72 33 78 38 82 38 C86 38 92 33 92 21 C88 25 76 25 72 21 Z" fill="#ffffff" />
      <path d="M77 23 q5 3 10 0" stroke="#e5e7eb" strokeWidth="1.5" fill="none" />
      <circle cx="79" cy="18" r="1.1" fill="#1f2937" />
      <circle cx="85" cy="18" r="1.1" fill="#1f2937" />
      <circle cx="82" cy="21" r="1.6" fill="#e8907a" />
      <path d="M73 13 C74 2 86 -3 95 4 C90 3 87 6 88 12 Z" fill="#d6242f" />
      <circle cx="95" cy="5" r="3.2" fill="#ffffff" />
      <rect x="72" y="11" width="20" height="5" rx="2.5" fill="#ffffff" />

      {/* sleigh */}
      <path d="M12 50 H120 C132 50 136 40 132 34 C140 36 142 50 134 58 C126 66 112 70 96 70 H30 C20 70 12 62 12 50 Z" fill="#b91c1c" />
      <path d="M12 50 H120 C128 50 132 46 132 40" stroke="#f5c542" strokeWidth="2.5" fill="none" />
      <path d="M22 62 H110" stroke="#f5c542" strokeWidth="1.6" strokeDasharray="5 4" />
      {/* runners */}
      <path d="M26 70 L22 80 M102 70 L104 80" stroke="#6b7280" strokeWidth="2.5" />
      <path d="M6 82 H118 C130 82 136 76 134 68" stroke="#d4a017" strokeWidth="3.2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Santa's sleigh flying across the top of the storefront now and then, switched on in Admin → Christmas Effects.
 * It never blocks clicks, waits while the tab is hidden and stays off for visitors who ask their device to reduce motion.
 */
export default function SantaSleigh() {
  const { santa_sleigh: enabled } = useChristmasEffects();
  const [flight, setFlight] = useState<number | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;

    let timer: number | undefined;
    let id = 0;

    const schedule = (delay: number) => {
      timer = window.setTimeout(() => {
        if (document.hidden) {
          schedule(5000); // try again once the visitor is back
          return;
        }
        id += 1;
        setFlight(id);
      }, delay);
    };

    const onFlightEnd = () => {
      setFlight(null);
      schedule(PAUSE_MIN_MS + Math.random() * (PAUSE_MAX_MS - PAUSE_MIN_MS));
    };
    window.addEventListener('santa-flight-end', onFlightEnd);
    schedule(FIRST_FLIGHT_MS);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('santa-flight-end', onFlightEnd);
      setFlight(null);
    };
  }, [enabled]);

  if (!enabled || !flight) return null;

  return (
    // Flies through the "sky" over the header, above the page content and below the cart and menus.
    <div className="fixed inset-x-0 top-0 h-36 sm:h-40 z-[45] pointer-events-none overflow-hidden print:hidden" aria-hidden="true">
      <div
        key={flight}
        className="santa-flight w-[clamp(230px,26vw,330px)]"
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) window.dispatchEvent(new Event('santa-flight-end'));
        }}
      >
        <div className="santa-arc">
          <div className="santa-bob relative">
            {SPARKLES.map((sparkle, index) => (
              <span
                key={index}
                className="santa-sparkle"
                style={{ left: sparkle.left, top: sparkle.top, animationDelay: sparkle.delay, width: sparkle.size, height: sparkle.size }}
              />
            ))}
            <SleighArt />
          </div>
        </div>
      </div>
    </div>
  );
}
