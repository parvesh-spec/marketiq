declare global {
  interface Window {
    fbq: Function;
    _fbq: any;
  }
}

// Initialize Facebook Pixel
export function initFacebookPixel(pixelId: string) {
  if (typeof window === 'undefined') return;

  // Initialize the pixel
  window.fbq('init', pixelId);
  window.fbq('track', 'PageView');
}

// Track pageview
export function trackPageView() {
  if (window.fbq) {
    window.fbq('track', 'PageView');
  }
}

// Track ViewContent
export function trackViewContent(name: string, uuid: string) {
  if (window.fbq) {
    window.fbq('track', 'ViewContent', {
      content_name: name,
      content_type: 'channel',
      content_ids: [uuid]
    });
  }
}

// Track subscribe event
export async function trackSubscribe(channelUuid: string, channelName: string) {
  // Track client-side event
  if (window.fbq) {
    window.fbq('track', 'Contact', {
      content_name: channelName,
      content_type: 'channel',
      content_ids: [channelUuid]
    });
  }

  // Track server-side event
  try {
    const response = await fetch(`/api/channels/${channelUuid}/track-subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include'
    });

    if (!response.ok) {
      throw new Error('Server-side tracking failed');
    }
  } catch (error) {
    console.error('Server-side tracking error:', error);
  }
}