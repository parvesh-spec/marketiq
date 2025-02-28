import { apiRequest } from "./queryClient";

declare global {
  interface Window {
    fbq: any;
  }
}

// Global function to check fbq availability
function isFbqAvailable(): boolean {
  return typeof window !== "undefined" && window.fbq && typeof window.fbq === "function";
}

// Load Facebook Pixel base code
async function loadFacebookPixelScript(): Promise<void> {
  return new Promise((resolve) => {
    try {
      console.log('🔄 Starting Facebook Pixel script load...');

      // Check if script already exists
      if (document.getElementById('facebook-pixel')) {
        console.log('✅ Facebook Pixel script already exists');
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
        if (isFbqAvailable()) {
          console.log('✅ Facebook Pixel script loaded successfully');
          resolve();
        } else {
          console.warn('⚠️ Facebook Pixel script loaded but fbq is not available');
          resolve(); // Still resolve to handle gracefully
        }
      };

      // Handle script load error
      script.onerror = (error) => {
        console.warn('⚠️ Failed to load Facebook Pixel script - might be blocked', error);
        resolve(); // Resolve to handle blocked state gracefully
      };

      // Add script to head
      document.head.appendChild(script);

    } catch (error) {
      console.warn('⚠️ Error in loadFacebookPixelScript:', error);
      resolve(); // Resolve to handle errors gracefully
    }
  });
}

// Initialize Facebook Pixel
export async function initFacebookPixel(pixelId: string): Promise<void> {
  try {
    console.log(`🔄 Initializing Facebook Pixel ID: ${pixelId}`);

    // Load script
    await loadFacebookPixelScript();

    // Check if fbq is available (not blocked)
    if (!isFbqAvailable()) {
      console.warn('⚠️ Facebook Pixel appears to be blocked by browser');
      return;
    }

    // Initialize the pixel
    window.fbq('init', pixelId);
    console.log(`✅ Pixel ${pixelId} initialized successfully`);

    // Track initial PageView
    window.fbq('track', 'PageView');
    console.log('✅ Initial PageView event tracked');

  } catch (error) {
    console.warn('⚠️ Error initializing Facebook Pixel:', error);
    // Don't throw, handle gracefully
  }
}

// Track Contact event
export function trackContact(name: string, uuid: string): boolean {
  console.log('🔄 Attempting to track Contact event:', { name, uuid });

  try {
    // Check if tracking is possible
    if (!isFbqAvailable()) {
      console.warn('⚠️ Facebook Pixel not available (might be blocked)');
      return false;
    }

    const params = {
      content_name: name,
      content_type: 'channel',
      content_ids: [uuid]
    };

    window.fbq('track', 'Contact', params);
    console.log('✅ Contact event tracked successfully:', params);
    return true;
  } catch (error) {
    console.warn('⚠️ Error tracking Contact event:', error);
    return false;
  }
}

// Track server-side events (for conversion reliability)
export async function trackServerSide(uuid: string): Promise<Response> {
  console.log('🔄 Sending server-side tracking request for:', uuid);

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
    console.log('✅ Server-side tracking successful:', result);
    return response;
  } catch (error) {
    console.warn('⚠️ Server-side tracking failed:', error);
    throw error;
  }
}

// Track PageView event
export function trackPageView(): void {
  console.log('🔄 Attempting to track PageView event');

  try {
    if (!isFbqAvailable()) {
      console.warn('⚠️ Facebook Pixel not available for PageView');
      return;
    }

    window.fbq('track', 'PageView');
    console.log('✅ PageView event tracked successfully');
  } catch (error) {
    console.warn('⚠️ Error tracking PageView:', error);
  }
}

// Export trackServerSide as trackSubscribe for backward compatibility
export { trackServerSide as trackSubscribe };

// Track ViewContent event with verification
export function trackViewContent(name: string, uuid: string) {
  console.log('🔄 Attempting to track ViewContent event:', { name, uuid });

  if (isFbqAvailable()) {
    const params = {
      content_name: name,
      content_type: "channel",
      content_ids: [uuid]
    };

    console.log('Tracking ViewContent event with params:', params);
    window.fbq("track", "ViewContent", params);
  }
}