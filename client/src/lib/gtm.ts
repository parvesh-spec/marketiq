declare global {
  interface Window {
    dataLayer: any[];
  }
}

function isGtmAvailable(): boolean {
  return typeof window !== "undefined" && Array.isArray(window.dataLayer);
}

async function loadGTMScript(containerId: string): Promise<void> {
  return new Promise((resolve) => {
    try {
      console.log(`🔄 Loading GTM container: ${containerId}`);

      const scriptId = `gtm-${containerId}`;
      if (document.getElementById(scriptId)) {
        console.log(`✅ GTM ${containerId} script already exists`);
        resolve();
        return;
      }

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        'gtm.start': new Date().getTime(),
        event: 'gtm.js'
      });

      const script = document.createElement('script');
      script.id = scriptId;
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${containerId}`;

      script.onload = () => {
        console.log(`✅ GTM ${containerId} loaded successfully`);
        resolve();
      };

      script.onerror = (error) => {
        console.warn(`⚠️ Failed to load GTM ${containerId} - might be blocked`, error);
        resolve();
      };

      document.head.appendChild(script);

      const noscript = document.createElement('noscript');
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.googletagmanager.com/ns.html?id=${containerId}`;
      iframe.height = '0';
      iframe.width = '0';
      iframe.style.display = 'none';
      iframe.style.visibility = 'hidden';
      noscript.appendChild(iframe);
      document.body.insertBefore(noscript, document.body.firstChild);

    } catch (error) {
      console.warn('⚠️ Error in loadGTMScript:', error);
      resolve();
    }
  });
}

export async function initGTM(containerId: string): Promise<void> {
  if (!containerId || containerId.trim() === '') {
    console.log('⚠️ GTM container ID is empty, skipping initialization');
    return;
  }

  try {
    console.log(`🔄 Initializing GTM: ${containerId}`);
    await loadGTMScript(containerId);
    console.log(`✅ GTM ${containerId} initialized`);
  } catch (error) {
    console.warn('⚠️ Error initializing GTM:', error);
  }
}

export function gtmPush(event: string, data?: Record<string, any>): void {
  if (!isGtmAvailable()) {
    console.warn('⚠️ GTM dataLayer not available');
    return;
  }

  try {
    window.dataLayer.push({
      event,
      ...data
    });
    console.log(`✅ GTM event pushed: ${event}`, data);
  } catch (error) {
    console.warn('⚠️ Error pushing to GTM dataLayer:', error);
  }
}

export function gtmTrackPageView(): void {
  gtmPush('page_view');
}

export function gtmTrackContact(channelName: string, channelUuid: string): void {
  gtmPush('contact', {
    channel_name: channelName,
    channel_uuid: channelUuid
  });
}
