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
  if (typeof window === 'undefined' || !window.fbq) return;

  // Only initialize if it's a custom pixel ID
  if (pixelId !== '520700944254644') {
    window.fbq('init', pixelId);
  }
}

// Track ViewContent event
export function trackViewContent(name: string, uuid: string) {
  if (typeof window === 'undefined' || !window.fbq) return;

  window.fbq('track', 'ViewContent', {
    content_name: name,
    content_type: 'channel',
    content_ids: [uuid]
  });
}

// Track Contact event when user clicks telegram link
export async function trackSubscribe(channelUuid: string, channelName: string) {
  if (typeof window === 'undefined' || !window.fbq) return;

  // Client-side tracking
  window.fbq('track', 'Contact', {
    content_name: channelName,
    content_type: 'channel',
    content_ids: [channelUuid]
  });

  // Server-side tracking
  await fetch(`/api/channels/${channelUuid}/track-subscribe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include'
  });
}