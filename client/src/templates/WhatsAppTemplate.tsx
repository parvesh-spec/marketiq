import { LandingPageTemplateProps } from "./types";
import { formatIndianNumber } from "@/lib/utils";
import { Link } from "wouter";

export function WhatsAppTemplate({
  channel,
  onTelegramClick, // We'll use this handler for WhatsApp clicks too
}: LandingPageTemplateProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-100 font-sans">
      {/* Header with blur effect */}
      <div className="sticky top-0 backdrop-blur-md bg-white/70 border-b border-gray-200/20 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link
            href="/"
            className="font-bold text-2xl bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent"
          >
            {/* Empty link for consistent styling */}
          </Link>
          <a
            href="https://whatsapp.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-gray-900 transition-colors"
          >
            Get WhatsApp
          </a>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="relative rounded-3xl bg-white/50 backdrop-blur-lg p-8 md:p-12 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-teal-500/10 rounded-3xl" />

          <div className="relative grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 space-y-8">
              {/* Status badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-700">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
                </span>
                Visa Assistance Available
              </div>

              {/* Company info */}
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-700 to-teal-700 bg-clip-text text-transparent">
                  {channel.name}
                </h1>
                {channel.nickname && (
                  <p className="text-xl text-gray-600">@{channel.nickname}</p>
                )}
                <p className="text-lg text-teal-600 font-medium">
                  {formatIndianNumber(channel.subscribers)} successful visa applications
                </p>
              </div>

              {/* Description */}
              <p className="text-gray-600 text-lg leading-relaxed">
                {channel.description || "Professional visa consultancy services for all your travel needs. We specialize in tourist, business, student, and work visas for countries worldwide."}
              </p>

              {/* Visa services highlights */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/70 p-4 rounded-xl shadow-sm">
                  <div className="font-semibold text-teal-700">Tourist Visas</div>
                  <div className="text-sm text-gray-600">Fast processing</div>
                </div>
                <div className="bg-white/70 p-4 rounded-xl shadow-sm">
                  <div className="font-semibold text-teal-700">Business Visas</div>
                  <div className="text-sm text-gray-600">Executive support</div>
                </div>
                <div className="bg-white/70 p-4 rounded-xl shadow-sm">
                  <div className="font-semibold text-teal-700">Student Visas</div>
                  <div className="text-sm text-gray-600">University guidance</div>
                </div>
                <div className="bg-white/70 p-4 rounded-xl shadow-sm">
                  <div className="font-semibold text-teal-700">Work Permits</div>
                  <div className="text-sm text-gray-600">Job assistance</div>
                </div>
              </div>

              {/* CTA section */}
              <div className="space-y-6">
                <div
                  className="text-2xl font-semibold text-red-500 animate-pulse"
                  id="countdown"
                >
                  Limited-time offer ends in 24 hours
                </div>

                <a
                  href={channel.invite_link}
                  onClick={onTelegramClick} // Using the same handler
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-green-600 to-teal-600 p-0.5 transition-all hover:scale-105"
                >
                  <span className="relative flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-bold text-gray-900 transition-all group-hover:bg-opacity-0 group-hover:text-white">
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="24" 
                      height="24" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      className="w-5 h-5"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                    Contact on WhatsApp
                    <svg
                      className="w-5 h-5 transition-transform group-hover:translate-x-1"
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
                  </span>
                </a>
              </div>
            </div>

            {/* Company logo with modern effects */}
            <div className="order-1 md:order-2">
              <div className="relative aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-tr from-green-500 to-teal-500 rounded-full blur-3xl opacity-20 animate-pulse" />
                <div className="relative rounded-full border-8 border-white shadow-2xl overflow-hidden">
                  <img
                    src={channel.logo}
                    alt={channel.name}
                    className="w-full h-full object-cover transform transition hover:scale-110 duration-500"
                    loading="eager"
                    decoding="async"
                    onError={(e) => {
                      console.error("Error loading logo:", e);
                      e.currentTarget.src = "/default-channel-logo.png";
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 mx-auto max-w-4xl">
          <h3 className="text-center text-2xl font-bold text-gray-800 mb-8">Trusted By Leading Organizations</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="bg-white/80 rounded-lg p-4 flex items-center justify-center shadow-sm">
              <div className="text-center text-gray-600 font-medium">Embassy Partner</div>
            </div>
            <div className="bg-white/80 rounded-lg p-4 flex items-center justify-center shadow-sm">
              <div className="text-center text-gray-600 font-medium">University Approved</div>
            </div>
            <div className="bg-white/80 rounded-lg p-4 flex items-center justify-center shadow-sm">
              <div className="text-center text-gray-600 font-medium">Government Licensed</div>
            </div>
            <div className="bg-white/80 rounded-lg p-4 flex items-center justify-center shadow-sm">
              <div className="text-center text-gray-600 font-medium">5-Star Rated</div>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-16 text-center">
          <span className="text-gray-500">Managed By </span>
          <a
            href="#"
            className="text-green-600 hover:text-green-800 font-semibold text-lg"
            target="_blank"
            rel="noopener noreferrer"
          >
            {channel.name}
          </a>
        </div>
      </div>
    </div>
  );
}