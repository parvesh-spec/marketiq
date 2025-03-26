import { LandingPageTemplateProps } from "./types";
import { formatIndianNumber } from "@/lib/utils";
import { Link } from "wouter";

export function DefaultTemplate({
  channel,
  onTelegramClick,
  agencyInfo,
}: LandingPageTemplateProps) {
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

        <div className="max-w-[500px] w-[90%] mx-auto bg-white p-4 rounded-lg shadow-md mt-2">
          <img
            src={channel.logo}
            alt={channel.name}
            className="rounded-full mt-2 w-[80px] h-[80px] mx-auto sm:w-[100px] sm:h-[100px]"
            loading="eager"
            decoding="async"
          />
          <h1 className="text-xl sm:text-2xl font-bold mt-2">{channel.name}</h1>
          <p className="mt-0 text-gray-500">
            <small>{formatIndianNumber(channel.subscribers)} subscribers</small>
          </p>
          <p className="mt-2 whitespace-pre-line text-sm sm:text-base">{channel.description}</p>
          <div className="text-xl sm:text-2xl my-2 text-red-500" id="countdown">
            Invitation closes in 5s
          </div>
          <a
            href={channel.invite_link}
            className="bg-[#0088cc] text-white px-4 py-2 rounded hover:bg-[#006699] inline-block mt-1 transition-colors"
            onClick={onTelegramClick}
            rel="noopener noreferrer"
            target="_blank"
          >
            VIEW IN TELEGRAM
          </a>
          <p className="text-gray-600 text-xs sm:text-sm mt-2">
            If you have Telegram you can view and join {channel.name} right
            away.
          </p>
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
