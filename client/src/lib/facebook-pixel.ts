declare global {
  interface Window {
    fbq: (
      type: 'init' | 'track' | 'trackCustom',
      eventName: string,
      params?: Record<string, any>
    ) => void;
    _fbq: any;
    fbAsyncInit: () => void;
  }
}

const DEFAULT_PIXEL_ID = '520700944254644';

function waitForFbq(): Promise<void> {
  return new Promise((resolve) => {
    if (window.fbq) {
      resolve();
      return;
    }

    // Wait for Facebook Pixel to initialize
    const checkFbq = setInterval(() => {
      if (window.fbq) {
        clearInterval(checkFbq);
        resolve();
      }
    }, 100);
  });
}

// Initialize additional pixel ID if provided
export async function initFacebookPixel(pixelId: string = DEFAULT_PIXEL_ID) {
  await waitForFbq();
  window.fbq('init', pixelId);
}

// Track ViewContent event
export async function trackViewContent(name: string, uuid: string) {
  await waitForFbq();
  window.fbq('track', 'ViewContent', {
    content_name: name,
    content_type: 'channel',
    content_ids: [uuid]
  });
}

// Track Contact event when user clicks telegram link
export async function trackSubscribe(channelUuid: string, channelName: string) {
  await waitForFbq();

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