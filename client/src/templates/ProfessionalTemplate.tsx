import { LandingPageTemplateProps } from "./types";
import { formatIndianNumber } from "@/lib/utils";
import { Link } from "wouter";

export function ProfessionalTemplate({ channel, onTelegramClick }: LandingPageTemplateProps) {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-semibold text-gray-900">
            Marketing Platform
          </Link>
          <a
            href="https://web.telegram.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-600 hover:text-blue-700"
          >
            Download Telegram
          </a>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <div className="space-y-6">
                  <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                    Verified Channel
                  </div>

                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                    {channel.name}
                  </h1>

                  {channel.nickname && (
                    <p className="text-gray-600 text-lg">({channel.nickname})</p>
                  )}

                  <div className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span className="text-lg">{formatIndianNumber(channel.subscribers)} subscribers</span>
                  </div>

                  <p className="text-gray-600 text-lg leading-relaxed whitespace-pre-line">
                    {channel.description}
                  </p>

                  <div className="space-y-4">
                    <div className="text-xl text-red-600 font-medium" id="countdown">
                      Invitation closes in 10s
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <a
                        href={channel.inviteLink}
                        className="inline-flex items-center justify-center bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100"
                        onClick={onTelegramClick}
                        rel="noopener noreferrer"
                      >
                        Join Channel
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="order-1 md:order-2 flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-blue-50 rounded-full blur-3xl"></div>
                  <img
                    src={channel.logo}
                    alt={channel.name}
                    className="relative rounded-full w-48 h-48 object-cover border-8 border-white shadow-2xl"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <h2 className="text-2xl font-bold text-gray-900">Create Your Own Professional Landing Page</h2>
            <p className="text-gray-600 mt-2">
              Generate high-converting landing pages for your Telegram channels in minutes
            </p>
            <Link
              href="/"
              className="inline-flex items-center bg-gray-900 text-white px-6 py-3 rounded-lg mt-6 hover:bg-gray-800 transition-colors"
            >
              Start Creating
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
