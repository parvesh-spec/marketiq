import { apiRequest } from "./queryClient";

declare global {
  interface Window {
    fbq: any;
  }
}

// Initialize Facebook Pixel
export function initFacebookPixel(pixelId: string) {
  if (typeof window === 'undefined') return;

  console.log('Initializing Facebook Pixel:', pixelId);

  // Add Facebook Pixel base code
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window,document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');

  // Initialize the pixel
  window.fbq('init', pixelId);
  console.log('Facebook Pixel initialized');
}

// Track pageview
export function trackPageView() {
  if (typeof window === 'undefined') return;

  console.log('Tracking PageView event');
  window.fbq('track', 'PageView');
}

// Track Contact event
export function trackContact(channelName: string, channelUuid: string) {
  if (typeof window === 'undefined') return;

  console.log('Tracking Contact event:', { channelName, channelUuid });
  window.fbq('track', 'Contact', {
    content_name: channelName,
    content_type: 'channel',
    content_ids: [channelUuid]
  });
}

// Track subscribe event server-side
export function trackSubscribe(channelUuid: string) {
  console.log('Tracking server-side subscribe event:', channelUuid);
  return fetch(`/api/channels/${channelUuid}/track-subscribe`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    credentials: 'include'
  });
}