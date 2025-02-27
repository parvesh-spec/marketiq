import { apiRequest } from "./queryClient";

declare global {
  interface Window {
    fbq: any;
  }
}

let pixelInitialized = false;

// Check if Facebook Pixel is available and working
function isFbqAvailable(): boolean {
  return typeof window !== "undefined" && typeof window.fbq === "function";
}

// Load Facebook Pixel script with better error handling
function loadFacebookScript(): Promise<void> {
  console.log("📊 Loading Facebook Pixel script...");

  return new Promise((resolve, reject) => {
    if (isFbqAvailable()) {
      console.log("✅ Facebook Pixel already loaded");
      resolve();
      return;
    }

    try {
      const script = document.createElement("script");
      script.innerHTML = `
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window,document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
      `;

      // Check if script loads successfully
      script.onload = () => {
        if (isFbqAvailable()) {
          console.log("✅ Facebook Pixel script loaded successfully");
          resolve();
        } else {
          const error = new Error(
            "Facebook Pixel script loaded but fbq is not available",
          );
          console.error("❌", error);
          reject(error);
        }
      };

      script.onerror = (error) => {
        console.error("❌ Failed to load Facebook Pixel script:", error);
        reject(error);
      };

      document.head.appendChild(script);
    } catch (error) {
      console.error("❌ Error while loading Facebook Pixel script:", error);
      reject(error);
    }
  });
}

// Initialize Facebook Pixel with retry mechanism
export async function initFacebookPixel(pixelId: string): Promise<void> {
  if (!pixelId) {
    console.error("❌ No pixel ID provided");
    return;
  }

  console.log(`📊 Initializing Facebook Pixel ID: ${pixelId}`);

  try {
    await loadFacebookScript();

    if (!isFbqAvailable()) {
      throw new Error("Facebook Pixel script not loaded properly");
    }

    window.fbq("init", pixelId);
    console.log(`✅ Pixel ${pixelId} initialized successfully`);

    // Track initial PageView
    window.fbq("track", "PageView");
    console.log("✅ PageView event tracked");

    pixelInitialized = true;
  } catch (error) {
    console.error("❌ Error initializing Facebook Pixel:", error);
    throw error;
  }
}

// Verify event tracking
function verifyEventTracking(eventName: string, params?: any): boolean {
  if (!isFbqAvailable()) {
    console.error(`❌ Cannot track ${eventName}: Facebook Pixel not available`);
    return false;
  }

  if (!pixelInitialized) {
    console.error(`❌ Cannot track ${eventName}: Pixel not initialized`);
    return false;
  }

  return true;
}

// Track Contact event with verification
export function trackContact(name: string, uuid: string): boolean {
  console.log(`📊 Attempting to track Contact event for: ${name}`);

  if (!verifyEventTracking("Contact")) {
    console.error("❌ Event tracking verification failed");
    return false;
  }

  try {
    const params = {
      content_name: name,
      content_type: "channel",
      content_ids: [uuid],
    };

    console.log("Tracking Contact event with params:", params);
    window.fbq("track", "Contact", params);
    console.log("✅ Contact event tracked successfully");
    return true;
  } catch (error) {
    console.error("❌ Error tracking Contact event:", error);
    return false;
  }
}

// Track server-side event with better error handling
export async function trackServerSide(uuid: string): Promise<Response> {
  console.log("📊 Sending server-side tracking request for:", uuid);

  try {
    const response = await fetch(`/api/channels/${uuid}/track-subscribe`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Server tracking failed: ${error}`);
    }

    const result = await response.json();
    console.log("✅ Server-side tracking successful:", result);
    return response;
  } catch (error) {
    console.error("❌ Server-side tracking failed:", error);
    throw error;
  }
}

// Track PageView event with verification
export function trackPageView() {
  if (verifyEventTracking("PageView")) {
    console.log("Tracking PageView event");
    window.fbq("track", "PageView");
  }
}

// Track ViewContent event with verification
export function trackViewContent(name: string, uuid: string) {
  if (verifyEventTracking("ViewContent")) {
    const params = {
      content_name: name,
      content_type: "channel",
      content_ids: [uuid],
    };

    console.log("Tracking ViewContent event:", params);
    window.fbq("track", "ViewContent", params);
  }
}

// Renamed function for consistency
export { trackServerSide as trackSubscribe };
