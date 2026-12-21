import Script from 'next/script';

/** Google Analytics 4 web stream "mall.thyaga.lk". */
export const GA_MEASUREMENT_ID = 'G-C716E92WJF';

/**
 * Loads the Google tag (gtag.js) after the page becomes interactive.
 * Page changes inside the app are tracked by GA4's enhanced measurement (browser history events).
 * Only production builds report, so local development doesn't add test visits.
 */
export default function GoogleAnalytics() {
  if (process.env.NODE_ENV !== 'production') {
    return null;
  }

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
      </Script>
    </>
  );
}
