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
  if (typeof window === 'undefined') return;

  // Add Facebook Pixel base code if not already present
  if (!window.fbq) {
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window,document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
  }

  // Initialize the pixel
  window.fbq('init', pixelId);
  window.fbq('track', 'PageView');
}

// Track Lead event when user clicks telegram link
export async function trackSubscribe(channelUuid: string, channelName: string) {
  if (typeof window === 'undefined' || !window.fbq) {
    console.error('Facebook Pixel not available');
    return;
  }

  try {
    // Client-side tracking
    window.fbq('track', 'Lead', {
      content_name: channelName,
      content_type: 'channel',
      content_ids: [channelUuid],
      content_category: 'Telegram Channel',
      currency: 'USD',
      value: 0.00
    });

    // Server-side tracking
    const response = await fetch(`/api/channels/${channelUuid}/track-subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include'
    });

    if (!response.ok) {
      throw new Error(`Server tracking failed: ${await response.text()}`);
    }

    console.log('Successfully tracked Lead event');
  } catch (error) {
    console.error('Failed to track Lead:', error);
    throw error;
  }
}