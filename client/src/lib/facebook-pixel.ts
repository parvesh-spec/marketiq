// Initialize Facebook Pixel
export function initFacebookPixel(pixelId: string) {
  // Skip if window is not available
  if (typeof window === 'undefined') return;

  // Skip if already initialized
  if (window.fbq) return;

  // Add Facebook Pixel base code
  !function(f:any,b:any,e:any,v:any,n:any,t:any,s:any)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window,document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');

  // Initialize pixel
  window.fbq('init', pixelId);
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

// Track subscribe event (both client and server side)
export async function trackSubscribe(channelUuid: string, channelName: string) {
  // Track client-side first
  if (window.fbq) {
    window.fbq('track', 'Contact', {
      content_name: channelName,
      content_type: 'channel',
      content_ids: [channelUuid]
    });
  }

  // Then track server-side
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