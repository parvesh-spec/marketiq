import { useQuery } from "@tanstack/react-query";
import { useParams } from "wouter";
import { type Channel } from "@shared/schema";
import { Loader2 } from "lucide-react";
import { useEffect, useCallback } from "react";
import { initFacebookPixel, trackContact, trackSubscribe } from "@/lib/facebook-pixel";
import { initGTM, gtmTrackPageView, gtmTrackContact } from "@/lib/gtm";
import { DefaultTemplate } from "@/templates/DefaultTemplate";
import { WhatsAppTemplate } from "@/templates/WhatsAppTemplate";
import { TemplateName } from "@/templates/types";
import { isValidTemplate } from "@shared/templates";

interface TrackingSettings {
  environmentPixelId?: string;
  environmentGtmId?: string;
  userPixelId?: string;
  userGtmId?: string;
  channelPixelId?: string;
  channelGtmId?: string;
}

const templates: Record<TemplateName, React.ComponentType<any>> = {
  default: DefaultTemplate,
  whatsapp: WhatsAppTemplate
};

export default function ChannelPage() {
  const { uuid } = useParams();
  const channelQuery = useQuery<Channel>({
    queryKey: [`/api/channels/${uuid}`],
    staleTime: 0, // Always fetch fresh data for landing page
    gcTime: 60000, // 1 minute cache
    refetchOnWindowFocus: true, // Refetch when window gets focus
    refetchOnMount: true, // Always refetch on component mount
  });

  // Fetch agency settings for the channel owner
  const agencyInfoQuery = useQuery<{agencyName: string, agencyUrl: string, agencyFooterPrefix: string}>({
    queryKey: [`/api/channels/${uuid}/agency-info`],
    staleTime: 0, // Always check for fresh data
    gcTime: 3600000, // 1 hour
    refetchOnWindowFocus: true, // Refetch when window gets focus
    refetchOnMount: true, // Always refetch on component mount
    enabled: !!uuid, // Only run query if uuid is available
  });

  // Fetch 3-level tracking settings
  const trackingSettingsQuery = useQuery<TrackingSettings>({
    queryKey: [`/api/channels/${uuid}/tracking-settings`],
    staleTime: 0, // Always fetch fresh data
    gcTime: 60000, // 1 minute cache
    refetchOnWindowFocus: true, // Refetch when window gets focus
    refetchOnMount: true, // Always refetch on component mount
    enabled: !!uuid,
  });

  useEffect(() => {
    if (!channelQuery.data || !trackingSettingsQuery.data) return;

    const setupTracking = async () => {
      const settings = trackingSettingsQuery.data;
      
      console.log('\n=== 3-Level Tracking Setup ===');
      console.log('Tracking Settings:', settings);

      // LEVEL 1: Environment/Company Level Tracking
      if (settings.environmentPixelId) {
        console.log('🔄 Level 1 (Environment): Initializing company pixel:', settings.environmentPixelId);
        await initFacebookPixel(settings.environmentPixelId);
        
        const noscript1 = document.createElement('noscript');
        const img1 = document.createElement('img');
        img1.height = 1;
        img1.width = 1;
        img1.style.display = 'none';
        img1.src = `https://www.facebook.com/tr?id=${settings.environmentPixelId}&ev=PageView&noscript=1`;
        noscript1.appendChild(img1);
        document.body.appendChild(noscript1);
        console.log('✅ Level 1 (Environment) pixel initialized');
      }

      if (settings.environmentGtmId) {
        console.log('🔄 Level 1 (Environment): Initializing company GTM:', settings.environmentGtmId);
        await initGTM(settings.environmentGtmId);
        gtmTrackPageView();
        console.log('✅ Level 1 (Environment) GTM initialized');
      }

      // LEVEL 2: User Level Tracking
      if (settings.userPixelId) {
        console.log('🔄 Level 2 (User): Initializing user pixel:', settings.userPixelId);
        await initFacebookPixel(settings.userPixelId);
        
        const noscript2 = document.createElement('noscript');
        const img2 = document.createElement('img');
        img2.height = 1;
        img2.width = 1;
        img2.style.display = 'none';
        img2.src = `https://www.facebook.com/tr?id=${settings.userPixelId}&ev=PageView&noscript=1`;
        noscript2.appendChild(img2);
        document.body.appendChild(noscript2);
        console.log('✅ Level 2 (User) pixel initialized');
      }

      if (settings.userGtmId) {
        console.log('🔄 Level 2 (User): Initializing user GTM:', settings.userGtmId);
        await initGTM(settings.userGtmId);
        gtmTrackPageView();
        console.log('✅ Level 2 (User) GTM initialized');
      }

      // LEVEL 3: Channel Level Tracking (Override)
      if (settings.channelPixelId) {
        console.log('🔄 Level 3 (Channel): Initializing channel pixel:', settings.channelPixelId);
        await initFacebookPixel(settings.channelPixelId);
        
        const noscript3 = document.createElement('noscript');
        const img3 = document.createElement('img');
        img3.height = 1;
        img3.width = 1;
        img3.style.display = 'none';
        img3.src = `https://www.facebook.com/tr?id=${settings.channelPixelId}&ev=PageView&noscript=1`;
        noscript3.appendChild(img3);
        document.body.appendChild(noscript3);
        console.log('✅ Level 3 (Channel) pixel initialized');
      }

      if (settings.channelGtmId) {
        console.log('🔄 Level 3 (Channel): Initializing channel GTM:', settings.channelGtmId);
        await initGTM(settings.channelGtmId);
        gtmTrackPageView();
        console.log('✅ Level 3 (Channel) GTM initialized');
      }

      console.log('=== 3-Level Tracking Setup Complete ===\n');
    };
    setupTracking();

    const countdownElement = document.getElementById("countdown");
    let countdownTime = 10;

    function updateCountdown() {
      if (!countdownElement) return;
      countdownElement.textContent = `Invitation closes in ${countdownTime}s`;
      if (countdownTime > 0) {
        countdownTime--;
        setTimeout(updateCountdown, 1000);
      }
    }

    updateCountdown();
  }, [channelQuery.data, trackingSettingsQuery.data]);

  const handleTelegramClick = useCallback(async (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    
    // Get the href from the clicked element
    let link = event.currentTarget.href;
    
    // Check if this is an agency URL click (footer link) 
    const isAgencyLink = event.currentTarget.dataset.agency === 'true';
    
    // For agency links, directly open the URL without any additional processing
    if (isAgencyLink) {
      event.preventDefault();
      
      // Get the agency URL from either the link or the query data
      let agencyUrl = agencyInfoQuery.data?.agencyUrl || event.currentTarget.getAttribute('href') || '';
      
      // Handle relative URLs (starting with /) vs absolute URLs
      if (agencyUrl && !agencyUrl.startsWith('http://') && !agencyUrl.startsWith('https://') && !agencyUrl.startsWith('/')) {
        agencyUrl = 'https://' + agencyUrl;
      }
      
      console.log('📣 Agency link detected, redirecting directly to:', agencyUrl);
      
      // Use window.location.href for immediate redirect in the same window
      window.location.href = agencyUrl;
      return;
    }

    if (!channelQuery.data) {
      console.warn('⚠️ No channel data available for redirect');
      window.location.href = link;
      return;
    }

    try {
      const newWindow = window.open(link, '_blank', 'noopener,noreferrer');

      const triggerContactEvents = async () => {
        try {
          console.log('\n=== Contact Event Tracking ===');
          console.log('🔄 Triggering client-side tracking...');

          // Get event_id from client-side tracking
          const { eventId, success } = trackContact(
            channelQuery.data.name,
            channelQuery.data.uuid
          );
          console.log('✅ Client-side tracking complete');

          // Track GTM contact event
          gtmTrackContact(channelQuery.data.name, channelQuery.data.uuid);

          // Only proceed with server-side tracking if client-side was successful
          if (success) {
            console.log('🔄 Adding noscript tracking...');
            const noscript = document.createElement('noscript');
            const img = document.createElement('img');
            img.height = 1;
            img.width = 1;
            img.style.display = 'none';
            img.src = `https://www.facebook.com/tr?id=${channelQuery.data.custom_pixel_id || '520700944644'}&ev=Contact&noscript=1&event_id=${eventId}`;
            noscript.appendChild(img);
            document.body.appendChild(noscript);
            console.log('✅ Noscript tracking added');

            console.log('🔄 Sending server-side tracking request...');
            const response = await trackSubscribe(channelQuery.data.uuid, eventId);
            const result = await response.json();
            console.log('✅ Server tracking response:', result);
          }

          console.log('=== End Contact Event Tracking ===\n');
        } catch (error) {
          console.warn('⚠️ Error during contact event tracking:', error);
        }
      };

      if (newWindow === null) {
        console.log('⚠️ Popup blocked, redirecting in same window...');
        await triggerContactEvents();
        window.location.href = link;
      } else {
        console.log('✅ Opened in new window successfully');
        await triggerContactEvents();
      }

    } catch (error) {
      console.warn('⚠️ Error during redirect:', error);
      window.location.href = link;
    }
  }, [channelQuery.data]);

  if (channelQuery.isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-border" />
      </div>
    );
  }

  if (!channelQuery.data) {
    return <div>Channel not found</div>;
  }

  // Validate template at runtime - handle undefined/null/empty values and fallback to default if invalid
  // Ensure we have a valid string before passing to isValidTemplate
  const rawTemplate = channelQuery.data.template;
  const templateValue = typeof rawTemplate === 'string' && rawTemplate.trim() !== '' ? rawTemplate : '';
  const templateName: TemplateName = isValidTemplate(templateValue) 
    ? templateValue 
    : 'default';
  
  console.log('Selected template component:', templateName, 'from raw value:', rawTemplate);

  // Create normalized channel object with validated template to prevent downstream components from seeing invalid values
  const normalizedChannel: Channel = {
    ...channelQuery.data,
    template: templateName
  };

  const TemplateComponent = templates[templateName];

  // Create agency info object if data is available
  const agencyInfo = agencyInfoQuery.data ? {
    name: agencyInfoQuery.data.agencyName,
    url: agencyInfoQuery.data.agencyUrl,
    footerPrefix: agencyInfoQuery.data.agencyFooterPrefix
  } : {
    name: 'MarketIQ',
    url: '/',
    footerPrefix: 'Managed By'
  };

  return (
    <TemplateComponent 
      channel={normalizedChannel} 
      onTelegramClick={handleTelegramClick}
      agencyInfo={agencyInfo}
    />
  );
}