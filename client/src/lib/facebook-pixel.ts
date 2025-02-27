import { apiRequest } from "./queryClient";

declare global {
  interface Window {
    fbq: (
      type: 'init' | 'track' | 'trackCustom',
      eventName: string,
      params?: Record<string, any>
    ) => void;
    _fbq: any;
  }
}

// Initialize Facebook Pixel
export function initFacebookPixel(pixelId: string) {
  if (typeof window === 'undefined' || !window.fbq) return;
  window.fbq('init', pixelId);
}

// Track pageview
export function trackPageView() {
  if (typeof window === 'undefined' || !window.fbq) return;
  window.fbq('track', 'PageView');
}

// Track ViewContent event
export function trackViewContent(name: string) {
  if (typeof window === 'undefined' || !window.fbq) return;
  window.fbq('track', 'ViewContent', {
    content_name: name,
    content_type: 'channel'
  });
}

// Track Contact event client-side
export function trackContact(name: string) {
  if (typeof window === 'undefined' || !window.fbq) return;
  window.fbq('track', 'Contact', {
    content_name: name,
    content_type: 'channel'
  });
}

// Track subscribe event server-side
export function trackSubscribe(channelUuid: string) {
  return fetch(`/api/channels/${channelUuid}/track-subscribe`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    credentials: 'include'
  });
}