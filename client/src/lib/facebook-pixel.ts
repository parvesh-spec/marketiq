declare global {
  interface Window {
    fbq: Function;
    _fbq: any;
  }
}

const DEFAULT_PIXEL_ID = '520700944254644';

// Initialize Facebook Pixel
export function initFacebookPixel(pixelId: string = DEFAULT_PIXEL_ID) {
  if (typeof window === 'undefined' || !window.fbq) return;

  // Initialize the pixel
  window.fbq('init', pixelId);
  window.fbq('track', 'PageView');
}

// Track channel view
export function trackViewContent(name: string, uuid: string) {
  if (typeof window === 'undefined' || !window.fbq) return;

  window.fbq('track', 'ViewContent', {
    content_name: name,
    content_type: 'channel',
    content_ids: [uuid]
  });
}

// Track subscribe event (both client and server side)
export async function trackSubscribe(channelUuid: string, channelName: string) {
  if (typeof window === 'undefined') return;

  // Client-side tracking
  if (window.fbq) {
    window.fbq('track', 'Contact', {
      content_name: channelName,
      content_type: 'channel',
      content_ids: [channelUuid]
    });
  }

  // Server-side tracking
  try {
    const response = await fetch(`/api/channels/${channelUuid}/track-subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include'
    });

    if (!response.ok) {
      throw new Error('Failed to track server-side event');
    }
  } catch (error) {
    console.error('Server-side tracking error:', error);
  }
}