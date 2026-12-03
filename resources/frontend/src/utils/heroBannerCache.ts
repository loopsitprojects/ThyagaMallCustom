import { api } from '@/services/api';
import { HeroBannerConfig } from '@/types';

const STORAGE_KEY = 'thyaga_hero_banner';
/** How long the saved banner is used without asking the API again. */
const FRESH_MS = 10 * 60 * 1000;

let pending: Promise<HeroBannerConfig> | null = null;

/** The banner saved on an earlier visit. A stale one is still shown while it refreshes. */
export function readHeroBanner(): { config: HeroBannerConfig; isFresh: boolean } | null {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!saved || !Array.isArray(saved.config?.images) || !Array.isArray(saved.config?.slides)) return null;
    // Signed-in staff always get the latest, so their changes show at once.
    const isStaff = Boolean(localStorage.getItem('thyaga_admin_token'));
    const age = Date.now() - saved.savedAt;
    return { config: saved.config, isFresh: !isStaff && age >= 0 && age < FRESH_MS };
  } catch {
    return null;
  }
}

/** Asks the API and saves the answer. Calls made at the same time share one request. */
export function fetchHeroBanner(): Promise<HeroBannerConfig> {
  pending ??= api
    .getHeroBanner()
    .then((res) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ savedAt: Date.now(), config: res.data }));
      } catch {
        // Storage full or unavailable: the banner still works, it just isn't remembered
      }
      return res.data;
    })
    .finally(() => {
      pending = null;
    });
  return pending;
}
