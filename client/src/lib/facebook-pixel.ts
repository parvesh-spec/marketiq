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

// Initialize additional pixel ID if provided
export function initFacebookPixel(pixelId: string) {
  if (typeof window === 'undefined' || !window.fbq) {
    console.error('Facebook Pixel not available');
    return;
  }

  try {
    // Only initialize if it's a custom pixel ID
    if (pixelId !== '520700944254644') {
      console.log('Initializing custom pixel:', pixelId);
      window.fbq('init', pixelId);
    }
  } catch (error) {
    console.error('Error initializing Facebook Pixel:', error);
  }
}

// Track PageView event
export function trackPageView() {
  if (typeof window === 'undefined' || !window.fbq) {
    console.error('Facebook Pixel not available');
    return;
  }

  try {
    console.log('Tracking PageView');
    window.fbq('track', 'PageView');
  } catch (error) {
    console.error('Error tracking PageView:', error);
  }
}

// Track ViewContent event
export function trackViewContent(name: string, uuid: string) {
  if (typeof window === 'undefined' || !window.fbq) {
    console.error('Facebook Pixel not available');
    return;
  }

  try {
    console.log('Tracking ViewContent:', { name, uuid });
    window.fbq('track', 'ViewContent', {
      content_name: name,
      content_type: 'channel',
      content_ids: [uuid],
      content_category: 'Telegram Channel'
    });
  } catch (error) {
    console.error('Error tracking ViewContent:', error);
  }
}

// Track Contact event when user clicks telegram link
export async function trackSubscribe(channelUuid: string) {
  if (typeof window === 'undefined' || !window.fbq) {
    console.error('Facebook Pixel not available');
    return;
  }

  try {
    console.log('Starting subscribe tracking...', { channelUuid });

    // Server-side tracking
    const response = await fetch(`/api/channels/${channelUuid}/track-subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include'
    });

    if (!response.ok) {
      throw new Error(`Server tracking failed: ${response.statusText}`);
    }

    console.log('Successfully tracked subscribe event', {
      channelUuid
    });
  } catch (error) {
    console.error('Failed to track subscribe:', error);
    throw error; // Re-throw to be handled by caller
  }
}