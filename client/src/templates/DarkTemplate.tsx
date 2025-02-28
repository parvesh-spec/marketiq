import { LandingPageTemplateProps } from "./types";
import { formatIndianNumber } from "@/lib/utils";
import { Link } from "wouter";

export function DarkTemplate({ channel, onTelegramClick }: LandingPageTemplateProps) {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <div className="bg-black/50 backdrop-blur-sm border-b border-gray-800">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Marketing Platform
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full blur-2xl opacity-20 animate-pulse"></div>
              <img
                src={channel.logo}
                alt={channel.name}
                className="relative w-32 h-32 md:w-48 md:h-48 rounded-full border-2 border-gray-800"
                loading="eager"
                decoding="async"
              />
            </div>

            <div className="text-center md:text-left flex-1">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-sm mb-4">
                <span className="relative flex h-2 w-2 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                Live Channel
              </div>

              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                {channel.name}
              </h1>
              
              {channel.nickname && (
                <p className="text-gray-400 mt-2 text-lg">({channel.nickname})</p>
              )}

              <p className="text-xl text-blue-400 mt-3">
                {formatIndianNumber(channel.subscribers)} subscribers
              </p>

              <p className="mt-6 text-gray-300 text-lg whitespace-pre-line">
                {channel.description}
              </p>

              <div className="mt-8 space-y-4">
                <div className="text-2xl text-red-400" id="countdown">
                  Invitation closes in 10s
                </div>

                <a
                  href={channel.inviteLink}
                  className="inline-flex items-center bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-3 rounded-lg text-lg font-medium hover:from-blue-600 hover:to-purple-600 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20"
                  onClick={onTelegramClick}
                  rel="noopener noreferrer"
                >
                  Join Now
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-32 text-center">
          <h2 className="text-2xl font-bold text-gray-100">Create Your Own Landing Page</h2>
          <p className="text-gray-400 mt-2">
            Generate professional landing pages for your Telegram channels
          </p>
          <Link
            href="/"
            className="inline-flex items-center bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg mt-4 transition-colors"
          >
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
}
