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
import { LightPatternTemplate } from "@/templates/LightPatternTemplate";
import { TemplateName } from "@/templates/types";

const templates: Record<TemplateName, React.ComponentType<any>> = {
  default: DefaultTemplate,
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  professional: ProfessionalTemplate,
  dark: DarkTemplate,
  lightPattern: LightPatternTemplate
};

export default function LandingPage() {
  const { uuid } = useParams();
  const channelQuery = useQuery<Channel>({
    queryKey: [`/api/channels/${uuid}`],
    staleTime: 300000, // 5 minutes
    gcTime: 3600000, // 1 hour
  });

  useEffect(() => {
    if (!channelQuery.data) return;

    const setupTracking = async () => {
      // Add noscript fallback first (this works even if JS is blocked)
      const noscript = document.createElement('noscript');
      const img = document.createElement('img');
      img.height = 1;
      img.width = 1;
      img.style.display = 'none';
      img.src = `https://www.facebook.com/tr?id=${channelQuery.data.custom_pixel_id || '520700944644'}&ev=PageView&noscript=1`;
      noscript.appendChild(img);
      document.body.appendChild(noscript);

      // Initialize pixels quietly (don't throw errors)
      try {
        console.log('\n=== Facebook Pixel Setup ===');
        // Always initialize default pixel first
        await initFacebookPixel('520700944644');
        console.log('✅ Default pixel initialized');

        // Initialize custom pixel if available
        if (channelQuery.data.custom_pixel_id) {
          console.log('🔄 Setting up custom pixel:', channelQuery.data.custom_pixel_id);
          await initFacebookPixel(channelQuery.data.custom_pixel_id);
          console.log('✅ Custom pixel initialized');
        }
      } catch (pixelError) {
        console.warn('⚠️ Some pixel features may be limited:', pixelError);
        // Continue execution - we have noscript fallback
      }
    };
    setupTracking();

    // Setup countdown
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
  }, [channelQuery.data]);

  const handleTelegramClick = useCallback(async (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const link = event.currentTarget.href;

    if (!channelQuery.data) {
      console.warn('⚠️ No channel data available for redirect');
      window.location.href = link;
      return;
    }

    try {
      // Try to open in new window first
      const newWindow = window.open(link, '_blank', 'noopener,noreferrer');

      // Function to trigger contact events after successful redirect
      const triggerContactEvents = async () => {
        try {
          console.log('\n=== Contact Event Tracking ===');
          // Client-side tracking
          console.log('🔄 Triggering client-side tracking...');
          trackContact(
            channelQuery.data.name,
            channelQuery.data.uuid
          );
          console.log('✅ Client-side tracking complete');

          // Server-side tracking
          console.log('🔄 Adding noscript tracking...');
          const noscript = document.createElement('noscript');
          const img = document.createElement('img');
          img.height = 1;
          img.width = 1;
          img.style.display = 'none';
          img.src = `https://www.facebook.com/tr?id=${channelQuery.data.custom_pixel_id || '520700944644'}&ev=Contact&noscript=1`;
          noscript.appendChild(img);
          document.body.appendChild(noscript);
          console.log('✅ Noscript tracking added');

          // Server-side API tracking
          console.log('🔄 Sending server-side tracking request...');
          const response = await trackSubscribe(channelQuery.data.uuid);
          const result = await response.json();
          console.log('✅ Server tracking response:', result);
          console.log('=== End Contact Event Tracking ===\n');
        } catch (error) {
          console.warn('⚠️ Error during contact event tracking:', error);
        }
      };

      if (newWindow === null) {
        // If popup blocked, redirect in same window
        console.log('⚠️ Popup blocked, redirecting in same window...');
        await triggerContactEvents();
        window.location.href = link;
      } else {
        console.log('✅ Opened in new window successfully');
        // Trigger events after successful popup
        await triggerContactEvents();
      }

    } catch (error) {
      console.warn('⚠️ Error during redirect:', error);
      // If all else fails, redirect in same window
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

  // Get the template component based on the channel's template preference
  const templateName = (channelQuery.data.template || 'default') as TemplateName;
  console.log('Selected template component:', templateName);

  // Ensure the template exists, fallback to default if not found
  const TemplateComponent = templates[templateName] || templates.default;

  return <TemplateComponent channel={channelQuery.data} onTelegramClick={handleTelegramClick} />;
}