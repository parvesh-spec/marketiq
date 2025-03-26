import { useQuery } from "@tanstack/react-query";
import { useParams } from "wouter";
import { type Channel } from "@shared/schema";
import { Loader2 } from "lucide-react";
import { useEffect, useCallback } from "react";
import { initFacebookPixel, trackContact, trackSubscribe } from "@/lib/facebook-pixel";
import { DefaultTemplate } from "@/templates/DefaultTemplate";
import { ModernTemplate } from "@/templates/ModernTemplate";
import { MinimalTemplate } from "@/templates/MinimalTemplate";
import { DarkTemplate } from "@/templates/DarkTemplate";
import { ProfessionalTemplate } from "@/templates/ProfessionalTemplate";
import { WhatsAppTemplate } from "@/templates/WhatsAppTemplate";
import { TemplateName } from "@/templates/types";

const templates: Record<TemplateName, React.ComponentType<any>> = {
  default: DefaultTemplate,
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  professional: ProfessionalTemplate,
  dark: DarkTemplate,
  whatsapp: WhatsAppTemplate
};

export default function ChannelPage() {
  const { uuid } = useParams();
  const channelQuery = useQuery<Channel>({
    queryKey: [`/api/channels/${uuid}`],
    staleTime: 300000, // 5 minutes
    gcTime: 3600000, // 1 hour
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

  useEffect(() => {
    if (!channelQuery.data) return;

    const setupTracking = async () => {
      const noscript = document.createElement('noscript');
      const img = document.createElement('img');
      img.height = 1;
      img.width = 1;
      img.style.display = 'none';
      img.src = `https://www.facebook.com/tr?id=${channelQuery.data.custom_pixel_id || '520700944644'}&ev=PageView&noscript=1`;
      noscript.appendChild(img);
      document.body.appendChild(noscript);

      try {
        console.log('\n=== Facebook Pixel Setup ===');
        await initFacebookPixel('520700944644');
        console.log('✅ Default pixel initialized');

        if (channelQuery.data.custom_pixel_id) {
          console.log('🔄 Setting up custom pixel:', channelQuery.data.custom_pixel_id);
          await initFacebookPixel(channelQuery.data.custom_pixel_id);
          console.log('✅ Custom pixel initialized');
        }
      } catch (pixelError) {
        console.warn('⚠️ Some pixel features may be limited:', pixelError);
      }
    };
    setupTracking();

    const countdownElement = document.getElementById("countdown");
    let countdownTime = 5; // Changed from 10 to 5 seconds
    let telegramBtnClicked = false;

    function updateCountdown() {
      if (!countdownElement) return;
      
      // Update countdown text
      if (countdownTime > 0) {
        countdownElement.textContent = `Invitation closes in ${countdownTime}s`;
        countdownTime--;
        setTimeout(updateCountdown, 1000);
      } else {
        countdownElement.textContent = `Invitation closes in 0s`;
        
        // Auto-click the Telegram button if not already clicked
        if (!telegramBtnClicked && channelQuery.data) {
          console.log('Auto-redirecting to channel...');
          
          // Get the correct channel link directly from the data
          let channelUrl;
          
          // Check if this is a WhatsApp template channel
          if (channelQuery.data.template === 'whatsapp' && channelQuery.data.whatsapp_number) {
            // Format WhatsApp URL
            const number = channelQuery.data.whatsapp_number.replace(/[^\d+]/g, '').replace(/^\+/, '');
            channelUrl = `https://wa.me/${number}`;
            if (channelQuery.data.whatsapp_message) {
              channelUrl += `?text=${encodeURIComponent(channelQuery.data.whatsapp_message)}`;
            }
          } else {
            // Regular Telegram channel
            channelUrl = channelQuery.data.invite_link;
          }
          
          // Ensure we have a valid URL
          if (!channelUrl) {
            console.warn('No valid channel URL found for auto-redirect');
            return;
          }
          
          console.log('Auto-redirecting to exact channel URL:', channelUrl);
          
          // Trigger tracking events
          // Track contact event
          const { eventId, success } = trackContact(
            channelQuery.data.name,
            channelQuery.data.uuid
          );
          
          // Send server-side tracking
          if (success) {
            try {
              // Use async/await pattern with proper error handling
              (async () => {
                try {
                  await trackSubscribe(channelQuery.data.uuid, eventId);
                  console.log('Auto-click server-side tracking complete');
                } catch (error) {
                  console.warn('Error during auto-click tracking:', error);
                }
              })();
            } catch (error) {
              console.warn('Error during auto-click tracking setup:', error);
            }
          }
          
          // Redirect after a small delay to ensure tracking completes
          setTimeout(() => {
            window.location.href = channelUrl;
          }, 300);
          
          telegramBtnClicked = true;
        }
      }
    }

    // Track if the button is manually clicked
    document.addEventListener('click', (e) => {
      if (e.target instanceof HTMLElement) {
        const clickedElement = e.target.closest('a[href^="https://t.me/"], a[href^="http://t.me/"], a[href*="telegram.me"], a[href*="telegram.org"], a[href*="web.telegram.org"], a[href*="wa.me"], a[href*="whatsapp.com"]');
        if (clickedElement) {
          telegramBtnClicked = true;
        }
      }
    }, { capture: true });

    updateCountdown();
  }, [channelQuery.data]);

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
      
      // Don't try to be clever with URL handling - just prepend https:// if needed
      if (agencyUrl && !agencyUrl.startsWith('http://') && !agencyUrl.startsWith('https://')) {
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

  const templateName = (channelQuery.data.template || 'default') as TemplateName;
  console.log('Selected template component:', templateName);

  const TemplateComponent = templates[templateName] || templates.default;

  // Create agency info object if data is available
  const agencyInfo = agencyInfoQuery.data ? {
    name: agencyInfoQuery.data.agencyName,
    url: agencyInfoQuery.data.agencyUrl,
    footerPrefix: agencyInfoQuery.data.agencyFooterPrefix
  } : {
    name: 'MarketIQ',
    url: 'https://marketiq.agency/contact',
    footerPrefix: 'Managed By'
  };

  return (
    <TemplateComponent 
      channel={channelQuery.data} 
      onTelegramClick={handleTelegramClick}
      agencyInfo={agencyInfo}
    />
  );
}