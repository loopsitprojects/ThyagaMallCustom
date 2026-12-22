'use client';

import { useSyncExternalStore } from 'react';

/** 'accepted': analytics cookies allowed. 'declined': only what the store needs to work. */
export type CookieConsent = 'accepted' | 'declined';

const STORAGE_KEY = 'thyaga_cookie_consent';
const CHANGE_EVENT = 'thyaga:cookie-consent';
const REOPEN_EVENT = 'thyaga:cookie-settings';

function read(): CookieConsent | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'accepted' || value === 'declined' ? value : null;
  } catch {
    return null;
  }
}

/** Saves the visitor's choice and tells the analytics tag and the notice. */
export function setCookieConsent(consent: CookieConsent) {
  try {
    localStorage.setItem(STORAGE_KEY, consent);
  } catch {
    // Storage can be unavailable (private mode); the choice still applies to this page.
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: consent }));
}

/** Shows the cookie notice again, e.g. from the Privacy Policy. */
export function openCookieSettings() {
  window.dispatchEvent(new Event(REOPEN_EVENT));
}

let override: CookieConsent | null = null;

function subscribe(listener: () => void) {
  const onChange = (event: Event) => {
    override = (event as CustomEvent<CookieConsent>).detail;
    listener();
  };
  // A choice made in another tab arrives as a storage event.
  const onStorage = () => {
    override = null;
    listener();
  };
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener('storage', onStorage);
  };
}

/**
 * The visitor's cookie choice: null until they choose, and 'pending' while the page is
 * still being prerendered, so nothing cookie-related renders on the server.
 */
export function useCookieConsent(): CookieConsent | null | 'pending' {
  return useSyncExternalStore(
    subscribe,
    () => override ?? read(),
    () => 'pending',
  );
}

export const COOKIE_SETTINGS_EVENT = REOPEN_EVENT;
