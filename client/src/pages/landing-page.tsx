import { useQuery } from "@tanstack/react-query";
import { useParams } from "wouter";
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

    // Add Facebook base code
    const script = document.createElement('script');
    script.innerHTML = `
      !function(f,b,e,v,n,t,s)
      {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
      n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t,s)}(window,document,'script',
      'https://connect.facebook.net/en_US/fbevents.js');

      fbq('init', '520700944254644');
      fbq('track', 'PageView');

      // Initialize custom pixel if available
      ${channelQuery.data.customPixelId ? `fbq('init', '${channelQuery.data.customPixelId}');` : ''}

      // Track ViewContent
      fbq('track', 'ViewContent', {
        content_name: '${channelQuery.data.name}',
        content_type: 'channel'
      });
    `;
    document.head.appendChild(script);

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

  async function handleTelegramClick(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    const link = event.currentTarget.href;

    if (!channelQuery.data) return;

    try {
      // Track Contact event
      if (window.fbq) {
        window.fbq('track', 'Contact', {
          content_name: channelQuery.data.name,
          content_type: 'channel'
        });
      }

      // Server-side tracking
      await fetch(`/api/channels/${channelQuery.data.uuid}/track-subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include'
      });

      // Open link after tracking
      setTimeout(() => {
        window.open(link, '_blank', 'noopener,noreferrer');
      }, 500);
    } catch (error) {
      console.error('Error tracking contact:', error);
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
          className="text-white font-bold"
        >
          Telegram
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

      {/* Add noscript fallback */}
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${channel.customPixelId || '520700944254644'}&ev=PageView&noscript=1`}
        />
      </noscript>
    </div>
  );
}