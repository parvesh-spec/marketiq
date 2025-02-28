import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { Channel } from "@shared/schema";
import { Loader2, LogOut } from "lucide-react";
import { useEffect, useCallback } from "react";
import { initFacebookPixel, trackContact, trackSubscribe } from "@/lib/facebook-pixel";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  const { uuid } = useParams();
  const { user, logoutMutation } = useAuth();
  const channelQuery = useQuery<Channel>({
    queryKey: [`/api/channels/${uuid}`],
    staleTime: 300000,
    gcTime: 3600000,
  });

  useEffect(() => {
    if (!channelQuery.data) return;

    console.log('=== Setting up tracking ===');
    const setupTracking = async () => {
      try {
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

      } catch (error) {
        console.warn('⚠️ Error in tracking setup:', error);
        // Continue execution - non-critical error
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

  const handleTelegramClick = useCallback(async (
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    event.preventDefault();
    const link = event.currentTarget.href;

    if (!channelQuery.data) {
      console.warn('⚠️ No channel data available for tracking');
      window.open(link, '_blank', 'noopener,noreferrer');
      return;
    }

    console.log('=== Processing Telegram Click ===');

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

  return (
    <div className="min-h-screen bg-[#f8f9fa] font-sans">
      {/* Header with Logout Button */}
      <div className="bg-white shadow-sm p-3 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-gray-800">
          Marketing Platform
        </Link>
        {user && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => logoutMutation.mutate()}
            className="text-gray-600 hover:text-gray-900"
            disabled={logoutMutation.isPending}
          >
            {logoutMutation.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <LogOut className="h-4 w-4 mr-2" />
            )}
            Logout
          </Button>
        )}
      </div>

      {/* Rest of the existing landing page content */}
      <div className="text-center">
        <div className="bg-[#00AEEF] text-white p-3">
          Don't have{" "}
          <strong>
            <a
              href="https://web.telegram.org/k/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white"
            >
              Telegram
            </a>
          </strong>{" "}
          yet? Try it now!
        </div>

        <div className="max-w-[500px] w-[90%] mx-auto bg-white p-5 rounded-lg shadow-md mt-4">
          {channelQuery.isLoading ? (
            <div className="flex items-center justify-center min-h-[200px]">
              <Loader2 className="h-8 w-8 animate-spin text-border" />
            </div>
          ) : !channelQuery.data ? (
            <div>Channel not found</div>
          ) : (
            <>
              <img 
                src={channelQuery.data.logo} 
                alt={channelQuery.data.name} 
                className="rounded-full mt-5 w-[100px] h-[100px] mx-auto"
                loading="eager"
                decoding="async"
              />
              <h1 className="text-2xl font-bold mt-4">
                {channelQuery.data.name}
              </h1>
              <p className="mt-0 text-gray-500">
                <small>{channelQuery.data.subscribers} subscribers</small>
              </p>
              <p className="mt-4 whitespace-pre-line">{channelQuery.data.description}</p>
              <div className="text-2xl my-4 text-red-500" id="countdown">
                Invitation closes in 10s
              </div>
              <a
                href={channelQuery.data.inviteLink}
                className="bg-[#0088cc] text-white px-4 py-2 rounded hover:bg-[#006699] inline-block mt-2 transition-colors"
                onClick={handleTelegramClick}
                rel="noopener noreferrer"
              >
                VIEW IN TELEGRAM
              </a>
              <p className="text-gray-600 text-sm mt-5">
                If you have Telegram you can view and join {channelQuery.data.name} right away.
              </p>
            </>
          )}
        </div>

        {/* Create Your Own Landing Page CTA */}
        <div className="mt-12 mb-8">
          <h2 className="text-2xl font-bold mb-4">Create Your Own Landing Page</h2>
          <p className="text-gray-600 mb-4">
            Generate professional landing pages for your Telegram channels in minutes
          </p>
          <Link href="/" className="bg-[#0088cc] hover:bg-[#006699] text-white px-6 py-3 rounded-lg transition-colors inline-block">
            Get Started Now
          </Link>
        </div>
      </div>
    </div>
  );
}