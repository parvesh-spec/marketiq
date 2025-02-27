import { apiRequest } from "./queryClient";

declare global {
  interface Window {
    fbq: any;
  }
}

// Global state to track pixel initialization
let pixelInitialized = false;

// Global function to check fbq availability
function isFbqAvailable(): boolean {
  return typeof window !== "undefined" && window.fbq && typeof window.fbq === "function";
}

// Load Facebook Pixel base code
async function loadFacebookPixelScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    try {
      // Check if script already exists
      if (document.getElementById('facebook-pixel')) {
        console.log('Facebook Pixel script already exists');
        resolve();
        return;
      }

      // Create new script element
      const script = document.createElement('script');
      script.id = 'facebook-pixel';
      script.async = true;
      script.src = 'https://connect.facebook.net/en_US/fbevents.js';

      // Handle script load success
      script.onload = () => {
        console.log('Facebook Pixel script loaded successfully');
        // Initialize fbq if not already done
        if (typeof window.fbq === 'undefined') {
          window.fbq = function(...args: any[]) {
            if (!window.fbq.callMethod) {
              window.fbq.queue.push(args);
            } else {
              window.fbq.callMethod.apply(window.fbq, args);
            }
          };
          window.fbq.loaded = true;
          window.fbq.version = '2.0';
          window.fbq.queue = [];
        }
        resolve();
      };

      // Handle script load error
      script.onerror = (error) => {
        console.error('Failed to load Facebook Pixel script:', error);
        reject(error);
      };

      // Add script to head
      document.head.appendChild(script);

    } catch (error) {
      console.error('Error in loadFacebookPixelScript:', error);
      reject(error);
    }
  });
}

// Initialize Facebook Pixel
export async function initFacebookPixel(pixelId: string): Promise<void> {
  try {
    console.log(`Initializing Facebook Pixel ID: ${pixelId}`);

    // Load script if not already loaded
    await loadFacebookPixelScript();

    // Wait for fbq to be available
    let retries = 0;
    while (!isFbqAvailable() && retries < 10) {
      await new Promise(resolve => setTimeout(resolve, 100));
      retries++;
    }

    if (!isFbqAvailable()) {
      throw new Error('Facebook Pixel not available after initialization');
    }

    // Initialize the pixel
    window.fbq('init', pixelId);
    console.log(`Pixel ${pixelId} initialized successfully`);
    pixelInitialized = true;

  } catch (error) {
    console.error('Error initializing Facebook Pixel:', error);
    throw error;
  }
}

// Verify event can be tracked
function verifyTracking(eventName: string): boolean {
  if (!isFbqAvailable()) {
    console.error(`Cannot track ${eventName}: Facebook Pixel not available`);
    return false;
  }
  if (!pixelInitialized) {
    console.error(`Cannot track ${eventName}: Pixel not initialized`);
    return false;
  }
  return true;
}

// Track PageView event
export function trackPageView(): void {
  if (!verifyTracking('PageView')) return;

  try {
    window.fbq('track', 'PageView');
    console.log('PageView event tracked successfully');
  } catch (error) {
    console.error('Error tracking PageView:', error);
  }
}

// Track Contact event
export function trackContact(name: string, uuid: string): boolean {
  if (!verifyTracking('Contact')) return false;

  try {
    const params = {
      content_name: name,
      content_type: 'channel',
      content_ids: [uuid]
    };
    window.fbq('track', 'Contact', params);
    console.log('Contact event tracked successfully:', params);
    return true;
  } catch (error) {
    console.error('Error tracking Contact event:', error);
    return false;
  }
}

// Track server-side events
export async function trackServerSide(uuid: string): Promise<Response> {
  console.log('Sending server-side tracking request for:', uuid);

  try {
    const response = await fetch(`/api/channels/${uuid}/track-subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include'
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Server tracking failed: ${error}`);
    }

    const result = await response.json();
    console.log('Server-side tracking successful:', result);
    return response;
  } catch (error) {
    console.error('Server-side tracking failed:', error);
    throw error;
  }
}

// Export trackServerSide as trackSubscribe for backward compatibility
export { trackServerSide as trackSubscribe };

// Track ViewContent event with verification
export function trackViewContent(name: string, uuid: string) {
  if (verifyTracking("ViewContent")) {
    const params = {
      content_name: name,
      content_type: "channel",
      content_ids: [uuid],
    };

    console.log("Tracking ViewContent event:", params);
    window.fbq("track", "ViewContent", params);
  }
}