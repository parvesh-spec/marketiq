import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { Channel } from "@shared/schema";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

declare global {
  interface Window {
    fbq: any;
  }
}

export default function LandingPage() {
  const { uuid } = useParams();
  const channelQuery = useQuery<Channel>({
    queryKey: [`/api/channels/${uuid}`],
    staleTime: 300000,
    gcTime: 3600000,
  });

  useEffect(() => {
    if (!channelQuery.data) return;

    try {
      // Initialize custom pixel if channel has one
      if (channelQuery.data.customPixelId) {
        console.log('Initializing custom pixel:', channelQuery.data.customPixelId);
        window.fbq && window.fbq('init', channelQuery.data.customPixelId);
      }

      // Track page view event
      console.log('Tracking ViewContent event');
      window.fbq && window.fbq('track', 'ViewContent', {
        content_name: channelQuery.data.name,
        content_type: 'channel',
        content_ids: [channelQuery.data.uuid],
        content_category: 'Telegram Channel'
      });

      // Setup countdown
      const countdownElement = document.getElementById("countdown");
      let countdownTime = 10;

      const updateCountdown = () => {
        if (!countdownElement) return;
        countdownElement.textContent = `Invitation closes in ${countdownTime}s`;
        if (countdownTime > 0) {
          countdownTime--;
          setTimeout(updateCountdown, 1000);
        }
      };

      updateCountdown();
    } catch (error) {
      console.error('Error in useEffect:', error);
    }
  }, [channelQuery.data]);

  async function handleTelegramClick(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    const link = event.currentTarget.href;

    if (!channelQuery.data) return;

    try {
      // Track Lead event first
      console.log('Tracking Lead event for channel:', channelQuery.data.name);
      window.fbq && window.fbq('track', 'Lead', {
        content_name: channelQuery.data.name,
        content_type: 'channel',
        content_ids: [channelQuery.data.uuid],
        content_category: 'Telegram Channel',
        currency: 'USD',
        value: 0.00
      });

      // Then do server-side tracking
      const response = await fetch(`/api/channels/${channelQuery.data.uuid}/track-subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include'
      });

      if (!response.ok) {
        console.error('Server tracking failed:', await response.text());
      } else {
        console.log('Server tracking successful');
      }

      // Delay opening the link slightly to ensure event fires
      setTimeout(() => {
        window.open(link, '_blank', 'noopener,noreferrer');
      }, 100);
    } catch (error) {
      console.error('Error tracking subscribe:', error);
      // If tracking fails, still open the link
      window.open(link, '_blank', 'noopener,noreferrer');
    }
  }

  if (channelQuery.isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-border" />
      </div>
    );
  }

  if (!channelQuery.data) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] font-sans">
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Channel Not Found</h1>
          <p className="text-gray-600 mb-8">This channel doesn't exist or has been removed.</p>
          <Link href="/">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-full">
              Create Your Own Landing Page
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const channel = channelQuery.data;

  return (
    <div className="min-h-screen bg-[#f8f9fa] font-sans text-center">
      <div className="bg-[#00AEEF] text-white p-3">
        Don't have{" "}
        <a
          href="https://web.telegram.org/k/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white"
        >
          <strong>Telegram</strong>
        </a>{" "}
        yet? Try it now!
      </div>

      <div className="max-w-[500px] w-[90%] mx-auto bg-white p-5 rounded-lg shadow-md mt-4">
        <img
          src={channel.logo}
          alt={channel.name}
          className="rounded-full mt-5 w-[100px] h-[100px] mx-auto"
          loading="eager"
        />
        <h1 className="text-2xl font-bold mt-4">{channel.name}</h1>
        <p className="mt-0 text-gray-500">
          <small>{channel.subscribers} subscribers</small>
        </p>
        <p className="mt-4 whitespace-pre-line">{channel.description}</p>
        <div className="text-2xl my-4 text-red-500" id="countdown">
          Invitation closes in 10s
        </div>
        <a
          href={channel.inviteLink}
          className="bg-[#0088cc] text-white px-4 py-2 rounded hover:bg-[#006699] inline-block mt-2 transition-colors"
          onClick={handleTelegramClick}
          rel="noopener noreferrer"
        >
          VIEW IN TELEGRAM
        </a>
        <p className="text-gray-600 text-sm mt-5">
          If you have Telegram you can view and join {channel.name} right away.
        </p>
      </div>

      <div className="max-w-[500px] w-[90%] mx-auto mt-8 mb-12 bg-gradient-to-r from-blue-600 to-blue-500 p-6 rounded-lg shadow-lg text-white">
        <h2 className="text-2xl font-bold mb-3">Want Your Own Landing Page?</h2>
        <p className="mb-4">Create professional landing pages for your Telegram channels in minutes.</p>
        <Link href="/">
          <Button className="bg-white text-blue-600 hover:bg-blue-50 font-semibold py-2 px-6 rounded-full">
            Create Your Landing Page
          </Button>
        </Link>
      </div>
    </div>
  );
}