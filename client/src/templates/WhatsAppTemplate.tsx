import { LandingPageTemplateProps } from "./types";
import { formatIndianNumber } from "@/lib/utils";
import { Link } from "wouter";

export function WhatsAppTemplate({
  channel,
  onTelegramClick,
  agencyInfo,
}: LandingPageTemplateProps) {
  return (
    <div className="min-h-screen font-sans relative">
      {/* White background */}
      <div className="absolute inset-0 bg-white z-0"></div>

      {/* Content */}
      <div className="relative z-20">
        {/* Header */}
        <div className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <Link href="/" className="text-xl font-semibold text-gray-900">
              {/* Empty link for consistent styling */}
            </Link>
            <a
              href="https://www.whatsapp.com/download"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Download WhatsApp
            </a>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex flex-col items-center text-center">
              <img
                src={channel.logo}
                alt={channel.name}
                className="w-32 h-32 rounded-full border-4 border-white shadow-md"
                loading="eager"
                decoding="async"
              />

              <h1 className="mt-6 text-3xl font-bold text-gray-900">
                {channel.name}
              </h1>

              <p className="mt-6 text-gray-600 leading-relaxed max-w-2xl">
                {channel.description}
              </p>

              <div className="mt-8">
                <a
                  href={channel.invite_link}
                  onClick={onTelegramClick}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-8 py-3 bg-[#25D366] text-white rounded-lg hover:bg-[#128C7E] transition-colors shadow-md"
                >
                  Contact Us
                  <svg
                    className="ml-2 w-5 h-5"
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
          >
            {agencyInfo?.name || "MarketIQ"}
          </a>
        </div>
      </div>
    </div>
  );
}