// Initialize Facebook Pixel
export function initFacebookPixel(pixelId: string) {
  if (typeof window === 'undefined') return;

  // Add Facebook Pixel base code
  // @ts-ignore - Facebook's code doesn't match TypeScript's expectations
  !function(f:any,b:any,e:any,v:any,n:any,t:any,s:any)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window,document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');

  // Initialize with provided pixel ID
  window.fbq('init', pixelId);
  console.log('Facebook Pixel initialized with ID:', pixelId);
}

// Track pageview
export function trackPageView() {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'PageView');
    console.log('PageView event tracked');
  }
}

// Track subscribe event
export function trackSubscribe(channelUuid: string) {
  console.log('Tracking subscribe event for channel:', channelUuid);
  return fetch(`/api/channels/${channelUuid}/track-subscribe`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    }
  }).then(response => {
    if (!response.ok) {
      throw new Error('Failed to track subscribe event');
    }
    console.log('Subscribe event tracked successfully');
    return response;
  });
}