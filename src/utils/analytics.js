// Analytics helper: GA4 (direct) or Google Tag Manager, driven by env vars.
//   VITE_GA_MEASUREMENT_ID = G-XXXXXXXXXX   (GA4 loaded directly)
//   VITE_GTM_ID            = GTM-XXXXXXX    (GTM; takes priority if both set)
// With neither set, everything here is a safe no-op.
const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;
const GTM_ID = import.meta.env.VITE_GTM_ID;

let started = false;

const addScript = (src) => {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
};

export const initAnalytics = () => {
  if (started || typeof window === 'undefined') return;
  if (!GA_ID && !GTM_ID) return;
  started = true;

  window.dataLayer = window.dataLayer || [];

  if (GTM_ID) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    addScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`);
    return;
  }

  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  // Page views (incl. SPA route changes) come from GA4 Enhanced measurement.
  window.gtag('config', GA_ID);
  addScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`);
};

export const trackEvent = (name, params = {}) => {
  if (!started) return;
  if (GTM_ID) window.dataLayer.push({ event: name, ...params });
  else window.gtag('event', name, params);
};

// Tracks phone / email / WhatsApp link clicks site-wide without touching each component.
export const attachLinkTracking = () => {
  const handler = (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    if (href.startsWith('tel:')) trackEvent('click_to_call', { link_url: href });
    else if (href.startsWith('mailto:')) trackEvent('click_email', { link_url: href });
    else if (/wa\.me|whatsapp\.com/i.test(href)) trackEvent('click_whatsapp', { link_url: href });
    else if (/\.pdf($|\?)/i.test(href)) trackEvent('file_download', { link_url: href });
  };
  document.addEventListener('click', handler);
  return () => document.removeEventListener('click', handler);
};
