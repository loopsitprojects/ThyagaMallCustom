'use client';

import { useEffect, useState } from 'react';
import { api } from '@/services/api';
import { SnowEffect } from '@/types';

const ALL_OFF: SnowEffect = { enabled: false, logo_hat: false, santa_sleigh: false };

// One request per page load, shared by the snowfall and the logo hat.
let cachedEffects: Promise<SnowEffect> | null = null;

function loadChristmasEffects(): Promise<SnowEffect> {
  if (!cachedEffects) {
    cachedEffects = api
      .getSnowEffect()
      .then((res) => (res.success ? { ...ALL_OFF, ...res.data } : ALL_OFF))
      .catch(() => {
        cachedEffects = null; // allow a retry on the next mount
        return ALL_OFF;
      });
  }
  return cachedEffects;
}

/** The Christmas effects switched on in Admin → Christmas Effects (all off until loaded). */
export function useChristmasEffects(): SnowEffect {
  const [effects, setEffects] = useState<SnowEffect>(ALL_OFF);

  useEffect(() => {
    let cancelled = false;
    loadChristmasEffects().then((loaded) => {
      if (!cancelled) setEffects(loaded);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return effects;
}
