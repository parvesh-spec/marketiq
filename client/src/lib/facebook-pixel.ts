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

// Generate unique event ID
function generateEventId(uuid: string): string {
  return `${uuid}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// Session-based Contact event ID storage (for landing page deduplication)
// This ensures same user clicking multiple buttons on same page = one Contact event
let landingPageContactEventId: string | null = null;
let landingPageSessionId: string | null = null;

// Generate or get session-based event ID for landing page Contact events
export function getSessionContactEventId(pageIdentifier: string): string {
  // Create session ID based on page + pageview
  const currentSessionId = `${pageIdentifier}_${performance.now().toString(36)}`;
  
  // If no session or new page, generate new event ID
  if (!landingPageContactEventId || landingPageSessionId !== pageIdentifier) {
    landingPageSessionId = pageIdentifier;
    landingPageContactEventId = `contact_${pageIdentifier}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    console.log('🆔 Generated new session Contact event_id:', landingPageContactEventId);
  }
  
  return landingPageContactEventId;
}

// Reset session event ID (call on page unmount if needed)
export function resetSessionContactEventId(): void {
  landingPageContactEventId = null;
  landingPageSessionId = null;
}

// Track Contact event with session-based deduplication for landing pages
export function trackLandingPageContact(
  pageIdentifier: string, 
  contentName: string, 
  value: number = 25000,
  currency: string = 'INR'
): { success: boolean, eventId: string, isDuplicate: boolean } {
  console.log('🔄 Tracking Landing Page Contact event:', { pageIdentifier, contentName });

  try {
    // Get or reuse session-based event ID
    const eventId = getSessionContactEventId(pageIdentifier);
    
    // Check if this is a duplicate click (same event_id already used)
    const isDuplicate = landingPageContactEventId === eventId && landingPageSessionId === pageIdentifier;

    // Check if tracking is possible
    if (!isFbqAvailable()) {
      console.warn('⚠️ Facebook Pixel not available (might be blocked)');
      return { success: false, eventId, isDuplicate: false };
    }

    const params = {
      content_name: contentName,
      content_category: 'Service Inquiry',
      value: value,
      currency: currency
    };

    // Use fbq track with eventID option for deduplication
    // Facebook will automatically deduplicate events with same eventID
    window.fbq('track', 'Contact', params, { eventID: eventId });
    console.log('✅ Contact event tracked with eventID:', eventId, params);
    console.log('ℹ️ If user clicks again, Facebook will deduplicate using same eventID');

    // Also push to dataLayer with event_id
    if (typeof window !== 'undefined' && (window as any).dataLayer) {
      (window as any).dataLayer.push({
        event: 'contact',
        contact_source: pageIdentifier,
        service_value: value,
        event_id: eventId
      });
    }

    return { success: true, eventId, isDuplicate };
  } catch (error) {
    console.warn('⚠️ Error tracking Contact event:', error);
    return { success: false, eventId: '', isDuplicate: false };
  }
}

// Track Contact event with event_id
export function trackContact(name: string, uuid: string): { success: boolean, eventId: string } {
  console.log('🔄 Attempting to track Contact event:', { name, uuid });

  try {
    const eventId = generateEventId(uuid);

    // Check if tracking is possible
    if (!isFbqAvailable()) {
      console.warn('⚠️ Facebook Pixel not available (might be blocked)');
      return { success: false, eventId };
    }

    const params = {
      content_name: name,
      content_type: 'channel',
      content_ids: [uuid],
      event_id: eventId // Add event_id parameter
    };

    window.fbq('track', 'Contact', params);
    console.log('✅ Contact event tracked successfully:', params);
    return { success: true, eventId };
  } catch (error) {
    console.warn('⚠️ Error tracking Contact event:', error);
    return { success: false, eventId: '' };
  }
}

// Track server-side events with event_id
export async function trackServerSide(uuid: string, eventId: string): Promise<Response> {
  console.log('🔄 Sending server-side tracking request for:', uuid, 'with event_id:', eventId);

  try {
    const response = await fetch(`/api/channels/${uuid}/track-subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ eventId }) // Pass event_id to server for deduplication
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('❌ Server tracking failed:', error);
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

// Add additional pixel (for pages that need multiple pixels)
export async function addAdditionalPixel(pixelId: string): Promise<void> {
  try {
    if (!pixelId || pixelId.trim() === '') {
      console.log('⚠️ No additional pixel ID provided');
      return;
    }
    
    console.log(`🔄 Adding additional Pixel ID: ${pixelId}`);

    // Ensure script is loaded
    await loadFacebookPixelScript();

    // Check if fbq is available
    if (!isFbqAvailable()) {
      console.warn('⚠️ Facebook Pixel not available for additional pixel');
      return;
    }

    // Initialize additional pixel
    window.fbq('init', pixelId);
    console.log(`✅ Additional Pixel ${pixelId} initialized successfully`);

    // Track PageView ONLY for this specific pixel using trackSingle
    // This prevents duplicate PageView events on already-initialized pixels
    window.fbq('trackSingle', pixelId, 'PageView');
    console.log(`✅ PageView tracked for pixel ${pixelId} only`);

  } catch (error) {
    console.warn('⚠️ Error adding additional pixel:', error);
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