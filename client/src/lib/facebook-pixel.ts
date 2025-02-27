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
  if (typeof window === 'undefined' || !window.fbq) {
    console.error('Facebook Pixel not available');
    return;
  }

  try {
    // Initialize pixel
    window.fbq('init', pixelId);
    window.fbq('track', 'PageView');
  } catch (error) {
    console.error('Error initializing Facebook Pixel:', error);
  }
}

// Track ViewContent event
export function trackViewContent(name: string) {
  if (typeof window === 'undefined' || !window.fbq) {
    console.error('Facebook Pixel not available');
    return;
  }

  try {
    window.fbq('track', 'ViewContent', {
      content_name: name,
      content_type: 'channel'
    });
  } catch (error) {
    console.error('Error tracking ViewContent:', error);
  }
}

// Track Contact event when user clicks telegram link
export async function trackContact(channelName: string) {
  if (typeof window === 'undefined' || !window.fbq) {
    console.error('Facebook Pixel not available');
    return;
  }

  try {
    window.fbq('track', 'Contact', {
      content_name: channelName,
      content_type: 'channel'
    });
  } catch (error) {
    console.error('Error tracking Contact:', error);
  }
}