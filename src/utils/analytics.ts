type AnalyticsPayload = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: AnalyticsPayload[];
    ym?: (counterId: number, action: string, eventName: string, params?: AnalyticsPayload) => void;
    gtag?: (command: string, eventName: string, params?: AnalyticsPayload) => void;
  }
}

export const trackEvent = (eventName: string, payload: AnalyticsPayload = {}) => {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...payload });

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, payload);
  }

  const metricCounter = import.meta.env.VITE_YANDEX_METRIKA_ID;
  if (metricCounter && typeof window.ym === 'function') {
    window.ym(Number(metricCounter), 'reachGoal', eventName, payload);
  }
};

export const getAttribution = () => {
  const params = new URLSearchParams(window.location.search);

  return {
    page_url: window.location.href,
    referrer: document.referrer,
    utm_source: params.get('utm_source') || '',
    utm_medium: params.get('utm_medium') || '',
    utm_campaign: params.get('utm_campaign') || '',
    utm_content: params.get('utm_content') || '',
    utm_term: params.get('utm_term') || ''
  };
};
