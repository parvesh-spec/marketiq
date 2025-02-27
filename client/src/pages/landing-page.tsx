import { useQuery } from "@tanstack/react-query";
import { useParams } from "wouter";
import { Channel } from "@shared/schema";
import { Loader2 } from "lucide-react";
import { useEffect, useCallback } from "react";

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

  // Load Facebook Pixel
  useEffect(() => {
    if (!channelQuery.data) return;

    try {
      // Add noscript fallback first
      const noscript = document.createElement('noscript');
      const img = document.createElement('img');
      img.height = 1;
      img.width = 1;
      img.style.display = 'none';
      img.src = `https://www.facebook.com/tr?id=520700944254644&ev=PageView&noscript=1`;
      noscript.appendChild(img);
      document.body.appendChild(noscript);

      // Add Facebook base code
      const script = document.createElement('script');
      script.innerHTML = `
        !function(f,b,e,v,n,t,s) {
          if(f.fbq)return;
          n=f.fbq=function(){n.callMethod? n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;
          n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)
        }(window, document,'script', 'https://connect.facebook.net/en_US/fbevents.js');
      `;
      document.head.appendChild(script);

      // Initialize after script loads
      script.onload = () => {
        if (window.fbq) {
          // Initialize default pixel
          window.fbq('init', '520700944254644');
          window.fbq('track', 'PageView');

          // Initialize custom pixel if available
          if (channelQuery.data.customPixelId) {
            window.fbq('init', channelQuery.data.customPixelId);
            window.fbq('track', 'PageView');
          }

          // Track ViewContent
          window.fbq('track', 'ViewContent', {
            content_name: channelQuery.data.name,
            content_type: 'channel',
            content_ids: [channelQuery.data.uuid]
          });
        }
      };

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
    } catch (error) {
      console.error('Error setting up Facebook Pixel:', error);
    }
  }, [channelQuery.data]);

  // Handle Telegram click
  const handleTelegramClick = useCallback(async (
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    event.preventDefault();
    const link = event.currentTarget.href;

    if (!channelQuery.data || !window.fbq) {
      window.open(link, '_blank', 'noopener,noreferrer');
      return;
    }

    try {
      // Track client-side Contact event
      window.fbq('track', 'Contact', {
        content_name: channelQuery.data.name,
        content_type: 'channel',
        content_ids: [channelQuery.data.uuid]
      });

      // Track server-side event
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
      console.error('Error tracking click:', error);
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

  const channel = channelQuery.data;

  return (
    <div className="min-h-screen bg-[#f8f9fa] font-sans text-center">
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
        <img 
          src={channel.logo} 
          alt={channel.name} 
          className="rounded-full mt-5 w-[100px] h-[100px] mx-auto"
          loading="eager"
          decoding="async"
        />
        <h1 className="text-2xl font-bold mt-4">
          {channel.name}
        </h1>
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
    </div>
  );
}