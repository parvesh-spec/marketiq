import { LandingPageTemplateProps } from "./types";
import { formatIndianNumber } from "@/lib/utils";
import { Link } from "wouter";

export function ModernTemplate({ channel, onTelegramClick }: LandingPageTemplateProps) {
  // Debug log to verify channel data
  console.log('Channel data in ModernTemplate:', {
    name: channel.name,
    invite_link: channel.invite_link
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 to-indigo-200 font-sans">
      {/* Modern header with blur effect */}
      <div className="sticky top-0 backdrop-blur-md bg-white/70 border-b border-gray-200/20 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="font-bold text-2xl bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
            {/* Empty link for consistent styling */}
          </Link>
          <a
            href="https://telegram.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-gray-900 transition-colors"
          >
            Get Telegram
          </a>
        </div>
      </div>

      {/* Main content with modern grid layout */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="relative rounded-3xl bg-white/50 backdrop-blur-lg p-8 md:p-12 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 to-indigo-500/10 rounded-3xl" />

          <div className="relative grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 space-y-8">
              {/* Status badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-100 text-violet-700">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-violet-500" />
                </span>
                Active Channel
              </div>

              {/* Channel info */}
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-violet-700 to-indigo-700 bg-clip-text text-transparent">
                  {channel.name}
                </h1>
                {channel.nickname && (
                  <p className="text-xl text-gray-600">@{channel.nickname}</p>
                )}
                <p className="text-lg text-indigo-600 font-medium">
                  {formatIndianNumber(channel.subscribers)} subscribers
                </p>
              </div>

              {/* Description */}
              <p className="text-gray-600 text-lg leading-relaxed">
                {channel.description}
              </p>

              {/* CTA section */}
              <div className="space-y-6">
                <div 
                  className="text-2xl font-semibold text-red-500 animate-pulse"
                  id="countdown"
                >
                  Invitation closes in 10s
                </div>

                <a
                  href={channel.invite_link || "#"} // Fallback to # if invite_link is undefined
                  onClick={(e) => {
                    // Prevent navigation if invite_link is missing
                    if (!channel.invite_link) {
                      e.preventDefault();
                      console.error('No invite link available');
                      return;
                    }
                    // Call the onTelegramClick handler
                    onTelegramClick?.(e);
                  }}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 p-0.5 transition-all hover:scale-105"
                >
                  <span className="relative flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-bold text-gray-900 transition-all group-hover:bg-opacity-0 group-hover:text-white">
                    Join Channel
                    <svg 
                      className="w-5 h-5 transition-transform group-hover:translate-x-1" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>

            {/* Channel logo with modern effects */}
            <div className="order-1 md:order-2">
              <div className="relative aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-tr from-violet-500 to-indigo-500 rounded-full blur-3xl opacity-20 animate-pulse" />
                <div className="relative rounded-full border-8 border-white shadow-2xl overflow-hidden">
                  <img
                    src={channel.logo}
                    alt={channel.name}
                    className="w-full h-full object-cover transform transition hover:scale-110 duration-500"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-24 text-center space-y-6">
          <h2 className="text-3xl font-bold text-gray-900">
            Create Your Own Landing Page
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Generate stunning, modern landing pages for your Telegram channels in minutes
          </p>
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-gray-900 font-bold shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1"
          >
            Start Creating
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}