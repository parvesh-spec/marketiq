// Initialize Facebook Pixel
export function initFacebookPixel(pixelId: string) {
  console.log('Initializing Facebook Pixel with ID:', pixelId);

  if (typeof window === 'undefined') {
    console.log('Window object not available');
    return;
  }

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
  console.log('Facebook Pixel initialization completed');
}

// Track pageview
export function trackPageView() {
  console.log('Attempting to track PageView');
  if (typeof window === 'undefined') {
    console.log('Window object not available for PageView');
    return;
  }

  if (!window.fbq) {
    console.error('Facebook Pixel not initialized for PageView');
    return;
  }

  window.fbq('track', 'PageView');
  console.log('PageView event tracked successfully');
}

// Track subscribe event
export function trackSubscribe(channelUuid: string) {
  console.log('Tracking subscribe event for channel:', channelUuid);
  return fetch(`/api/channels/${channelUuid}/track-subscribe`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    credentials: 'include' // Important: Send cookies for session tracking
  }).then(response => {
    if (!response.ok) {
      console.error('Failed to track subscribe event:', response.status);
      throw new Error('Failed to track subscribe event');
    }
    console.log('Subscribe event tracked successfully');
    return response;
  }).catch(error => {
    console.error('Error tracking subscribe event:', error);
    throw error;
  });
}