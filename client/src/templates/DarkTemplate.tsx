import { LandingPageTemplateProps } from "./types";
import { formatIndianNumber } from "@/lib/utils";
import { Link } from "wouter";

export function DarkTemplate({ channel, onTelegramClick }: LandingPageTemplateProps) {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-100 font-sans relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGgtOXY5aDl6IiBzdHJva2U9InJnYmEoNzIsIDIxOCwgMjA4LCAwLjEpIiBzdHJva2Utd2lkdGg9IjAuNSIvPjwvZz48L3N2Zz4=')] opacity-10"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0f] to-[#0a0a0f]"></div>

      <div className="relative">
        {/* Header */}
        <div className="bg-black/30 backdrop-blur-xl border-b border-cyan-500/20">
          <div className="container mx-auto px-6 py-4">
            <Link 
              href="/" 
              className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 hover:from-cyan-300 hover:to-purple-400 transition-all duration-300"
            >
              {/* Empty link for consistent styling */}
            </Link>
          </div>
        </div>

        {/* Main content */}
        <div className="container mx-auto px-6 py-16">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-16">
              {/* Logo section with neon glow */}
              <div className="relative flex-shrink-0">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full opacity-75 blur"></div>
                <img
                  src={channel.logo}
                  alt={channel.name}
                  className="relative w-40 h-40 md:w-56 md:h-56 rounded-full border-2 border-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.5)] transition-transform duration-300 hover:scale-105"
                  loading="eager"
                  decoding="async"
                />
              </div>

              {/* Channel info with cyberpunk styling */}
              <div className="flex-1 space-y-8 text-center md:text-left">
                <div className="inline-flex items-center px-4 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-400 text-sm">
                  <span className="relative flex h-2 w-2 mr-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                  </span>
                  Live Channel
                </div>

                <div>
                  <h1 
                    className="text-4xl md:text-6xl font-bold tracking-tight"
                    style={{ 
                      textShadow: `
                        0 0 10px rgba(34,211,238,0.5),
                        0 0 20px rgba(34,211,238,0.3),
                        0 0 30px rgba(34,211,238,0.2)
                      `
                    }}
                  >
                    {channel.name}
                  </h1>

                  {channel.nickname && (
                    <p className="text-cyan-400/80 mt-2 text-xl font-light tracking-wide">
                      [{channel.nickname}]
                    </p>
                  )}

                  <p className="text-2xl text-purple-400 mt-4 font-medium tracking-wide">
                    {formatIndianNumber(channel.subscribers)} subscribers
                  </p>
                </div>

                <p className="text-gray-300 text-lg leading-relaxed whitespace-pre-line border-l-2 border-cyan-500/30 pl-6">
                  {channel.description}
                </p>

                <div className="space-y-6">
                  <div 
                    className="text-2xl text-red-400 font-bold animate-pulse"
                    style={{ 
                      textShadow: "0 0 10px rgba(248,113,113,0.5)" 
                    }}
                    id="countdown"
                  >
                    Invitation closes in 10s
                  </div>

                  <a
                    href={channel.invite_link}
                    onClick={onTelegramClick}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex items-center bg-gradient-to-r from-cyan-500 to-purple-500 text-black font-bold px-8 py-4 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] hover:scale-105"
                  >
                    <span className="relative z-10 flex items-center">
                      JOIN CHANNEL
                      <svg 
                        className="w-5 h-5 ml-2 transition-transform duration-300 transform group-hover:translate-x-1" 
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
            </div>
          </div>

          {/* Footer CTA */}
          <div className="mt-32 text-center space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Create Your Own Cyber Landing Page
            </h2>
            <p className="text-gray-400">
              Generate stunning landing pages for your Telegram channels
            </p>
            <Link
              href="/"
              className="inline-flex items-center px-8 py-3 rounded-xl bg-black/50 border-2 border-cyan-500/30 text-cyan-400 transition-all duration-300 hover:bg-cyan-950/50 hover:border-cyan-400/50 hover:shadow-[0_0_15px_rgba(34,211,238,0.3)]"
            >
              Start Creating
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}