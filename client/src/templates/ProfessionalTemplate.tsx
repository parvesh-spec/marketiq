import { LandingPageTemplateProps } from "./types";
import { formatIndianNumber } from "@/lib/utils";
import { Link } from "wouter";

export function ProfessionalTemplate({
  channel,
  onTelegramClick,
  agencyInfo,
}: LandingPageTemplateProps) {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Corporate header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-xl font-semibold text-slate-900">
              {/* Empty link for consistent styling */}
            </Link>
            <nav className="flex items-center gap-6">
              <a
                href="https://telegram.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
              >
                Download Telegram
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero section */}
      <main className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 border border-blue-100">
                <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2"></span>
                <span className="text-sm font-medium text-blue-900">
                  Verified Channel
                </span>
              </div>

              <div>
                <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight">
                  {channel.name}
                </h1>
                {channel.nickname && (
                  <p className="mt-2 text-xl text-slate-600">
                    @{channel.nickname}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 text-slate-700">
                <svg
                  className="w-5 h-5 text-blue-600"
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
                <span className="text-lg font-medium">
                  {formatIndianNumber(channel.subscribers)} subscribers
                </span>
              </div>

              <p className="text-lg text-slate-600 leading-relaxed">
                {channel.description}
              </p>

              <div className="space-y-6">
                <div
                  id="countdown"
                  className="text-xl font-semibold text-red-600"
                >
                  Invitation closes in 10s
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href={channel.invite_link}
                    onClick={onTelegramClick}
                    className="inline-flex items-center justify-center bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-100"
                    rel="noopener noreferrer"
                  >
                    Join Channel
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

            {/* Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-slate-100 rounded-2xl transform rotate-6"></div>
              <div className="relative bg-white rounded-2xl p-8 shadow-xl">
                <img
                  src={channel.logo}
                  alt={channel.name}
                  className="w-full h-auto rounded-xl shadow-lg"
                  loading="eager"
                  decoding="async"
                />
                <div className="mt-8 p-6 bg-slate-50 rounded-lg border border-slate-100">
                  <h3 className="font-semibold text-slate-900">
                    Channel Statistics
                  </h3>
                  <dl className="mt-4 grid grid-cols-2 gap-4">
                    <div>
                      <dt className="text-sm text-slate-500">Subscribers</dt>
                      <dd className="mt-1 text-lg font-medium text-slate-900">
                        {formatIndianNumber(channel.subscribers)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm text-slate-500">Status</dt>
                      <dd className="mt-1 text-lg font-medium text-blue-600">
                        Active
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* CTA Section */}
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
  );
}
