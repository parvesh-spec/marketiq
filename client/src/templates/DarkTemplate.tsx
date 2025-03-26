import { LandingPageTemplateProps } from "./types";
import { formatIndianNumber } from "@/lib/utils";
import { Link } from "wouter";

export function DarkTemplate({
  channel,
  onTelegramClick,
  agencyInfo,
}: LandingPageTemplateProps) {
  return (
    <div className="min-h-screen text-gray-100 font-sans relative">
      {/* Dark background with pattern */}
      <div className="absolute inset-0 bg-[#121218] z-0"></div>
      <div
        className="absolute inset-0 z-10 bg-contain opacity-50 mix-blend-multiply"
        style={{
          backgroundImage: `url('/pattern.png')`,
          backgroundRepeat: "repeat",
          backgroundSize: "60px",
          backgroundPosition: "center",
        }}
      ></div>

      {/* Content */}
      <div className="relative z-20">
        {/* Header */}
        <div className="bg-black/30 backdrop-blur-sm border-b border-gray-800">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <Link href="/" className="text-xl font-bold text-white">
              {/* Empty link for consistent styling */}
            </Link>
            <a
              href="https://telegram.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              Download Telegram
            </a>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8">
          <div className="bg-black/40 backdrop-blur-sm rounded-2xl border border-gray-800 p-4 sm:p-6">
            <div className="flex flex-col items-center text-center">
              <img
                src={channel.logo}
                alt={channel.name}
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-3 sm:border-4 border-gray-800 shadow-xl"
                loading="eager"
                decoding="async"
              />

              <h1 className="mt-3 sm:mt-4 text-2xl sm:text-3xl font-bold text-white">
                {channel.name}
              </h1>

              {channel.nickname && (
                <p className="mt-1 sm:mt-2 text-sm sm:text-base text-gray-400">@{channel.nickname}</p>
              )}

              <div className="mt-2 sm:mt-4 flex items-center text-gray-300">
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 mr-1 sm:mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <span className="text-sm sm:text-lg font-medium">
                  {formatIndianNumber(channel.subscribers)} subscribers
                </span>
              </div>

              <p className="mt-3 sm:mt-4 text-xs sm:text-base text-gray-400 leading-relaxed max-w-2xl">
                {channel.description}
              </p>

              <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-4">
                <div
                  id="countdown"
                  className="text-lg sm:text-xl font-semibold text-red-500"
                >
                  Invitation closes in 5s
                </div>

                <a
                  href={channel.invite_link}
                  onClick={onTelegramClick}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-2 sm:px-8 sm:py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors shadow-lg"
                >
                  Join Channel
                  <svg
                    className="ml-1 sm:ml-2 w-4 h-4 sm:w-5 sm:h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-2 text-center">
          <span className="text-gray-500">{agencyInfo?.footerPrefix || "Managed By"} </span>
          <a
            href={agencyInfo?.url || "https://marketiq.agency/contact"}
            className="text-[#0088cc] hover:text-[#006699] font-semibold text-lg"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onTelegramClick}
            data-agency="true"
          >
            {agencyInfo?.name || "MarketIQ"}
          </a>
        </div>
      </div>
    </div>
  );
}
