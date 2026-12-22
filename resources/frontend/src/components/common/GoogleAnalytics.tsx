'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { useCookieConsent } from '@/hooks/useCookieConsent';

/** Google Analytics 4 web stream "mall.thyaga.lk". */
export const GA_MEASUREMENT_ID = 'G-C716E92WJF';

/** Removes the _ga cookies Google Analytics set, for the site's domain and its parent domains. */
function removeAnalyticsCookies() {
  const names = document.cookie
    .split(';')
    .map((cookie) => cookie.split('=')[0].trim())
    .filter((name) => name === '_ga' || name.startsWith('_ga_') || name === '_gid');
  const host = window.location.hostname;
  const domains = ['', host, ...host.split('.').map((_, i, parts) => '.' + parts.slice(i).join('.'))];
  names.forEach((name) => {
    domains.forEach((domain) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain ? `; domain=${domain}` : ''}`;
    });
  });
}

/**
 * Loads the Google tag (gtag.js) only after the visitor accepts analytics cookies in the cookie notice.
 * Page changes inside the app are tracked by GA4's enhanced measurement (browser history events).
 * Only production builds report, so local development doesn't add test visits.
 */
export default function GoogleAnalytics() {
  const consent = useCookieConsent();

  // Declining after accepting stops reporting straight away and removes the cookies.
  useEffect(() => {
    if (consent !== 'declined') return;
    (window as unknown as Record<string, boolean>)[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
    removeAnalyticsCookies();
  }, [consent]);

  if (process.env.NODE_ENV !== 'production' || consent !== 'accepted') {
    return null;
  }

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window['ga-disable-${GA_MEASUREMENT_ID}'] = false;
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
      </Script>
    </>
  );
}
