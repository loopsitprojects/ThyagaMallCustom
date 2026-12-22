/**
 * Google reCAPTCHA v3: an invisible check that a form is sent by a person, not a bot.
 * Set NEXT_PUBLIC_RECAPTCHA_SITE_KEY at build time to switch it on; without it no token is sent.
 * The server checks the token (see VerifyRecaptcha on the Laravel side).
 */
export const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || '';

type Grecaptcha = {
  ready: (callback: () => void) => void;
  execute: (siteKey: string, options: { action: string }) => Promise<string>;
};

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
  }
}

let scriptPromise: Promise<Grecaptcha | null> | null = null;

/**
 * Loads Google's reCAPTCHA script once. Resolves to null if it can't be loaded.
 */
export function loadRecaptcha(): Promise<Grecaptcha | null> {
  if (!RECAPTCHA_SITE_KEY || typeof window === 'undefined') {
    return Promise.resolve(null);
  }

  if (!scriptPromise) {
    scriptPromise = new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(RECAPTCHA_SITE_KEY)}`;
      script.async = true;
      script.onload = () => {
        const grecaptcha = window.grecaptcha;
        if (!grecaptcha) {
          resolve(null);
          return;
        }
        grecaptcha.ready(() => resolve(grecaptcha));
      };
      script.onerror = () => {
        scriptPromise = null;
        resolve(null);
      };
      document.head.appendChild(script);
    });
  }

  return scriptPromise;
}

/**
 * A fresh token for one form submission, or null when reCAPTCHA is off or unavailable.
 * The action must match the one the server route expects, e.g. "login" or "place_order".
 */
export async function getRecaptchaToken(action: string): Promise<string | null> {
  const grecaptcha = await loadRecaptcha();
  if (!grecaptcha) {
    return null;
  }

  try {
    return await grecaptcha.execute(RECAPTCHA_SITE_KEY, { action });
  } catch {
    return null;
  }
}
