import { LandingPageTemplateProps } from "./types";
import { formatIndianNumber } from "@/lib/utils";
import { Link } from "wouter";

export function MinimalTemplate({
  channel,
  onTelegramClick,
  agencyInfo,
}: LandingPageTemplateProps) {
  return (
    <div className="min-h-screen bg-white font-sans">
      <div className="max-w-3xl mx-auto px-4 py-16">
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-700">
          ← Back
        </Link>

        <div className="mt-16 text-center space-y-12">
          <img
            src={channel.logo}
            alt={channel.name}
            className="w-24 h-24 rounded-full mx-auto border border-gray-100"
            loading="eager"
            decoding="async"
          />

          <div className="space-y-3">
            <h1 className="text-3xl font-light text-gray-900">
              {channel.name}
            </h1>
            {channel.nickname && (
              <p className="text-gray-500">({channel.nickname})</p>
            )}
            <p className="text-gray-500">
              {formatIndianNumber(channel.subscribers)} subscribers
            </p>
          </div>

          <div className="max-w-xl mx-auto">
            <p className="text-gray-600 leading-relaxed whitespace-pre-line">
              {channel.description}
            </p>
          </div>

          <div className="space-y-6">
            <div className="text-xl text-red-400 font-light" id="countdown">
              Invitation closes in 10s
            </div>

            <a
              href={channel.invite_link}
              className="inline-block px-12 py-4 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-colors duration-300"
              onClick={onTelegramClick}
              rel="noopener noreferrer"
              target="_blank"
            >
              Join Channel
            </a>
          </div>
        </div>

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
