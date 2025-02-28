import { LandingPageTemplateProps } from "./types";
import { formatIndianNumber } from "@/lib/utils";
import { Link } from "wouter";

export function ModernTemplate({ channel, onTelegramClick }: LandingPageTemplateProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 font-sans">
      <div className="bg-white/80 backdrop-blur-sm shadow-sm p-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Marketing Platform
        </Link>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="text-left space-y-6">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span>Live Channel</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              {channel.name}
            </h1>

            <p className="text-lg text-gray-600">
              Join a community of <span className="font-semibold text-blue-600">{formatIndianNumber(channel.subscribers)} subscribers</span>
            </p>

            <p className="text-gray-700 text-lg whitespace-pre-line">
              {channel.description}
            </p>

            <div className="space-y-4">
              <div className="text-2xl font-bold text-red-500 animate-pulse" id="countdown">
                Invitation closes in 10s
              </div>

              <a
                href={channel.inviteLink}
                className="group relative inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl text-lg font-medium transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:from-blue-700 hover:to-purple-700"
                onClick={onTelegramClick}
                rel="noopener noreferrer"
              >
                <span className="mr-2">VIEW IN TELEGRAM</span>
                <svg 
                  className="w-5 h-5 transition-transform duration-300 transform group-hover:translate-x-1" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
              <img
                src={channel.logo}
                alt={channel.name}
                className="relative rounded-full w-64 h-64 object-cover shadow-2xl transform hover:scale-105 transition-transform duration-300"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 mb-8 text-center">
        <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Create Your Own Landing Page
        </h2>
        <p className="text-gray-600 mb-6">
          Generate professional landing pages for your Telegram channels in minutes
        </p>
        <Link 
          href="/" 
          className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
        >
          Get Started Now
        </Link>
      </div>
    </div>
  );
}