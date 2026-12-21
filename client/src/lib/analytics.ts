declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
    __GA_INITIALIZED__?: boolean;
  }
}

// Primary dedicated GA4 property for The AI Marketing Index, with env override.
const PRIMARY_GA_MEASUREMENT_ID =
  import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-JM1SQH886B';
// Keep existing HYPD GA4 property alongside the new one during transition.
const LEGACY_GA_MEASUREMENT_ID = 'G-TJ1N2764PJ';
const GA_MEASUREMENT_IDS = Array.from(
  new Set([PRIMARY_GA_MEASUREMENT_ID, LEGACY_GA_MEASUREMENT_ID].filter(Boolean))
);

export const initGA = () => {
  if (typeof window === 'undefined') return;
  if (window.__GA_INITIALIZED__) return;

  window.__GA_INITIALIZED__ = true;

  const script1 = document.createElement('script');
  script1.async = true;
  script1.src = `https://www.googletagmanager.com/gtag/js?id=${PRIMARY_GA_MEASUREMENT_ID}`;
  document.head.appendChild(script1);

  const configLines = GA_MEASUREMENT_IDS.map((id) => `gtag('config', '${id}');`).join('\n    ');
  const script2 = document.createElement('script');
  script2.textContent = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    window.gtag = gtag;
    gtag('js', new Date());
    ${configLines}
  `;
  document.head.appendChild(script2);
};

export const trackPageView = (url: string) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  for (const id of GA_MEASUREMENT_IDS) {
    window.gtag('config', id, {
      page_path: url,
    });
  }
};

export const trackEvent = (
  action: string,
  category?: string,
  label?: string,
  value?: number
) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
  });
};
