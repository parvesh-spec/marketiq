import { LandingPageTemplateProps } from "./types";
import { formatIndianNumber } from "@/lib/utils";
import { Link } from "wouter";

export function DefaultTemplate({ channel, onTelegramClick }: LandingPageTemplateProps) {
  return (
    <div className="min-h-screen bg-[#f8f9fa] font-sans">
      <div className="bg-white shadow-sm p-3 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-gray-800">
            {/* Empty link for consistent styling */}
          </Link>
      </div>

      <div className="text-center">
        <div className="bg-[#00AEEF] text-white p-3">
          Don't have{" "}
          <strong>
            <a
              href="https://web.telegram.org/k/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white"
            >
              Telegram
            </a>
          </strong>{" "}
          yet? Try it now!
        </div>

        <div className="max-w-[500px] w-[90%] mx-auto bg-white p-5 rounded-lg shadow-md mt-4">
          <img 
            src={channel.logo} 
            alt={channel.name} 
            className="rounded-full mt-5 w-[100px] h-[100px] mx-auto"
            loading="eager"
            decoding="async"
          />
          <h1 className="text-2xl font-bold mt-4">
            {channel.name}
          </h1>
          <p className="mt-0 text-gray-500">
            <small>{formatIndianNumber(channel.subscribers)} subscribers</small>
          </p>
          <p className="mt-4 whitespace-pre-line">{channel.description}</p>
          <div className="text-2xl my-4 text-red-500" id="countdown">
            Invitation closes in 10s
          </div>
          <a
            href={channel.invite_link}
            className="bg-[#0088cc] text-white px-4 py-2 rounded hover:bg-[#006699] inline-block mt-2 transition-colors"
            onClick={onTelegramClick}
            rel="noopener noreferrer"
            target="_blank"
          >
            VIEW IN TELEGRAM
          </a>
          <p className="text-gray-600 text-sm mt-5">
            If you have Telegram you can view and join {channel.name} right away.
          </p>
        </div>

        <div className="mt-12 mb-8">
          <h2 className="text-2xl font-bold mb-4">Create Your Own Landing Page</h2>
          <p className="text-gray-600 mb-4">
            Generate professional landing pages for your Telegram channels in minutes
          </p>
          <Link href="/" className="bg-[#0088cc] hover:bg-[#006699] text-white px-6 py-3 rounded-lg transition-colors inline-block">
            Get Started Now
          </Link>
        </div>
      </div>
    </div>
  );
}