import { CS22_TRACKING_CONFIG } from '../config/siteConfig';

export type TrackingEventName =
  | 'whatsapp_click'
  | 'diagnostic_request'
  | 'plan_click'
  | 'system_click'
  | 'tech_service_click'
  | 'form_submit';

export interface TrackingEventPayload {
  event: TrackingEventName;
  origin: string;
  service: string;
  timestamp: string;
}

const CONSENT_STORAGE_KEY = 'cs22_analytics_consent';
const QUEUE_STORAGE_KEY = 'cs22_tracking_queue';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function getAnalyticsConsent(): 'granted' | 'denied' | 'unset' {
  if (typeof window === 'undefined') return 'unset';
  try {
    const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (stored === 'granted' || stored === 'denied') return stored;
  } catch {
    return 'unset';
  }
  return 'unset';
}

export function setAnalyticsConsent(status: 'granted' | 'denied'): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, status);
  } catch {
    // Ignore storage quota / privacy mode errors
  }

  if (status === 'granted') {
    initializeConfiguredTrackers();
  }
}

export function initializeConfiguredTrackers(): void {
  if (typeof window === 'undefined' || getAnalyticsConsent() !== 'granted') {
    return;
  }

  const { ga4MeasurementId, metaPixelId } = CS22_TRACKING_CONFIG;

  if (ga4MeasurementId && !document.getElementById('cs22-ga4-script')) {
    const script = document.createElement('script');
    script.id = 'cs22-ga4-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4MeasurementId)}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', ga4MeasurementId);
  }

  if (metaPixelId && !document.getElementById('cs22-meta-pixel')) {
    const pixelScript = document.createElement('script');
    pixelScript.id = 'cs22-meta-pixel';
    pixelScript.textContent = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${metaPixelId.replace(/[^0-9]/g, '')}');fbq('track','PageView');`;
    document.head.appendChild(pixelScript);
  }
}

export function trackCs22Event(
  event: TrackingEventName,
  origin: string,
  service: string,
): TrackingEventPayload {
  const payload: TrackingEventPayload = {
    event,
    origin,
    service,
    timestamp: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      const existingRaw = window.sessionStorage.getItem(QUEUE_STORAGE_KEY);
      const existing: TrackingEventPayload[] = existingRaw ? JSON.parse(existingRaw) : [];
      existing.push(payload);
      window.sessionStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(existing.slice(-25)));
    } catch {
      // Ignore storage access restrictions
    }

    if (getAnalyticsConsent() === 'granted') {
      if (typeof window.gtag === 'function') {
        window.gtag('event', event, {
          event_category: 'cs22_conversion',
          origin,
          service,
        });
      }
      if (typeof window.fbq === 'function') {
        window.fbq('trackCustom', `CS22_${event}`, { origin, service });
      }
    }
  }

  return payload;
}
