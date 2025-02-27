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

const defaultPixelId = '520700944254644';

// Initialize Facebook Pixel if provided a custom pixel ID
export function initFacebookPixel(pixelId: string) {
  if (typeof window === 'undefined') return;

  try {
    // Wait for fbq to be available
    const initializePixel = () => {
      if (window.fbq) {
        window.fbq('init', pixelId);
      } else {
        setTimeout(initializePixel, 100);
      }
    };

    initializePixel();
  } catch (error) {
    console.error('Error initializing Facebook Pixel:', error);
  }
}

// Track PageView event
export function trackPageView() {
  if (typeof window === 'undefined') return;

  const trackEvent = () => {
    if (window.fbq) {
      try {
        window.fbq('track', 'PageView');
      } catch (error) {
        console.error('Error tracking PageView:', error);
      }
    } else {
      setTimeout(trackEvent, 100);
    }
  };

  trackEvent();
}

// Track ViewContent event
export function trackViewContent(name: string, uuid: string) {
  if (typeof window === 'undefined') return;

  const trackEvent = () => {
    if (window.fbq) {
      try {
        window.fbq('track', 'ViewContent', {
          content_name: name,
          content_type: 'channel',
          content_ids: [uuid],
          content_category: 'Telegram Channel'
        });
      } catch (error) {
        console.error('Error tracking ViewContent:', error);
      }
    } else {
      setTimeout(trackEvent, 100);
    }
  };

  trackEvent();
}

// Track Subscribe event when user clicks telegram link
export async function trackSubscribe(channelUuid: string) {
  if (typeof window === 'undefined') return;

  try {
    // Server-side tracking first
    const response = await fetch(`/api/channels/${channelUuid}/track-subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include'
    });

    if (!response.ok) {
      throw new Error(`Server tracking failed: ${response.statusText}`);
    }

    // Client-side tracking
    const trackEvent = () => {
      if (window.fbq) {
        try {
          window.fbq('track', 'Lead', {
            content_type: 'channel',
            content_ids: [channelUuid],
            content_category: 'Telegram Channel'
          });
        } catch (error) {
          console.error('Error tracking Lead event:', error);
        }
      } else {
        setTimeout(trackEvent, 100);
      }
    };

    trackEvent();
  } catch (error) {
    console.error('Failed to track subscribe:', error);
    throw error;
  }
}