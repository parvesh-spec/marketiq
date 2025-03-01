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

// Template imports (to be added as we create them)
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
    onSuccess: (data) => {
      // Enhanced debug logs for template data
      console.log('\n=== Landing Page Template Debug ===');
      console.log('Channel data received:', {
        id: data.id,
        name: data.name,
        template: data.template
      });
    }
  });

  useEffect(() => {
    if (!channelQuery.data) return;

    // Debug logs to track template selection
    console.log('=== Channel Template Selection ===');
    console.log('Channel:', channelQuery.data);
    console.log('Template from channel:', channelQuery.data.template);
    console.log('Available templates:', Object.keys(templates));

    const setupTracking = async () => {
      // Add noscript fallback first (this works even if JS is blocked)
      const noscript = document.createElement('noscript');
      const img = document.createElement('img');
      img.height = 1;
      img.width = 1;
      img.style.display = 'none';
      img.src = `https://www.facebook.com/tr?id=${channelQuery.data.customPixelId || '520700944254644'}&ev=PageView&noscript=1`;
      noscript.appendChild(img);
      document.body.appendChild(noscript);

      // Initialize pixels quietly (don't throw errors)
      try {
        // Always initialize default pixel first
        await initFacebookPixel('520700944254644');
        console.log('✅ Default pixel ready');

        // Initialize custom pixel if available
        if (channelQuery.data.customPixelId) {
          console.log('🔄 Setting up custom pixel:', channelQuery.data.customPixelId);
          await initFacebookPixel(channelQuery.data.customPixelId);
          console.log('✅ Custom pixel ready');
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
      console.warn('⚠️ No channel data available for tracking');
      window.open(link, '_blank', 'noopener,noreferrer');
      return;
    }

    try {
      // Try client-side tracking first
      const contactTracked = trackContact(
        channelQuery.data.name,
        channelQuery.data.uuid
      );

      // Always attempt server-side tracking as backup
      try {
        // Add noscript tracking for the contact event
        const noscript = document.createElement('noscript');
        const img = document.createElement('img');
        img.height = 1;
        img.width = 1;
        img.style.display = 'none';
        img.src = `https://www.facebook.com/tr?id=${channelQuery.data.customPixelId || '520700944254644'}&ev=Contact&noscript=1`;
        noscript.appendChild(img);
        document.body.appendChild(noscript);

        // Server-side tracking
        console.log('🔄 Sending server-side tracking request...');
        const response = await trackSubscribe(channelQuery.data.uuid);
        const result = await response.json();
        console.log('✅ Server tracking complete:', result);
      } catch (serverError) {
        console.warn('⚠️ Server-side tracking unavailable:', serverError);
      }

      // Open Telegram after short delay if client-side tracking worked
      if (contactTracked) {
        console.log('✅ Opening Telegram link (with tracking delay)...');
        setTimeout(() => {
          window.open(link, '_blank', 'noopener,noreferrer');
        }, 500);
      } else {
        // Open immediately if client-side tracking failed/blocked
        console.log('⚠️ Opening Telegram link (immediate - tracking limited)...');
        window.open(link, '_blank', 'noopener,noreferrer');
      }
    } catch (error) {
      console.warn('⚠️ Error during click handling:', error);
      // Ensure link still opens if anything fails
      window.open(link, '_blank', 'noopener,noreferrer');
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
  console.log('Selected template name:', templateName);

  // Ensure the template exists, fallback to default if not found
  const TemplateComponent = templates[templateName] || templates.default;
  console.log('Selected template component:', TemplateComponent.name);

  // Log all steps of template selection
  console.log('Template selection process:', {
    channelTemplate: channelQuery.data.template,
    normalizedTemplate: templateName,
    selectedComponent: TemplateComponent.name,
    availableTemplates: Object.keys(templates)
  });

  return <TemplateComponent channel={channelQuery.data} onTelegramClick={handleTelegramClick} />;
}