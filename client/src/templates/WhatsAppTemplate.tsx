import { LandingPageTemplateProps } from "./types";
import { formatIndianNumber } from "@/lib/utils";
import { Link } from "wouter";

export function WhatsAppTemplate({
  channel,
  onTelegramClick,
  agencyInfo,
}: LandingPageTemplateProps) {
  // Format WhatsApp number for correct URL
  const formatWhatsAppNumber = (number: string | null | undefined): string => {
    if (!number) return '';
    // Remove all non-digit characters except the '+' at the beginning
    return number.replace(/[^\d+]/g, '').replace(/^\+/, '');
  };
  
  // Create WhatsApp link
  const whatsappLink = () => {
    // If invite link already has WhatsApp format, use it directly
    if (channel.invite_link && channel.invite_link.includes('wa.me/')) {
      return channel.invite_link;
    }
    
    // Fallback to formatting the WhatsApp number if available
    const formattedNumber = formatWhatsAppNumber(channel.whatsapp_number);
    if (!formattedNumber) return 'https://web.whatsapp.com/';
    
    const baseUrl = `https://wa.me/${formattedNumber}`;
    if (channel.whatsapp_message) {
      return `${baseUrl}?text=${encodeURIComponent(channel.whatsapp_message)}`;
    }
    return baseUrl;
  };

  return (
    <div className="min-h-screen font-sans relative">
      {/* White background */}
      <div className="absolute inset-0 bg-white z-0"></div>

      {/* Content */}
      <div className="relative z-20">
        {/* Header */}
        <div className="bg-[#25D366] shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <div className="text-xl font-semibold text-white">
              {/* Empty div for consistent styling */}
            </div>
            <a
              href="https://www.whatsapp.com/download"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white hover:text-gray-100 transition-colors"
            >
              Download WhatsApp
            </a>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8">
          <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6">
            <div className="flex flex-col items-center text-center">
              <img
                src={channel.logo}
                alt={channel.name}
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white shadow-md"
                loading="eager"
                decoding="async"
              />

              <h1 className="mt-3 sm:mt-6 text-2xl sm:text-3xl font-bold text-gray-900">
                {channel.name}
              </h1>

              <p className="mt-3 sm:mt-6 text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl">
                {channel.description}
              </p>

              {/* Add countdown timer for WhatsApp template */}
              <div className="text-xl sm:text-2xl my-3 text-red-500" id="countdown">
                Invitation closes in 5s
              </div>

              <div className="mt-4 sm:mt-6">
                <a
                  href={whatsappLink()}
                  onClick={onTelegramClick}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-2 sm:px-8 sm:py-3 bg-[#25D366] text-white rounded-lg hover:bg-[#128C7E] transition-colors shadow-md"
                >
                  Chat on WhatsApp
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="ml-2 w-4 h-4 sm:w-5 sm:h-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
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