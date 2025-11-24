interface AgencyBrandingButtonProps {
  agencyName?: string;
  agencyUrl?: string;
}

export function AgencyBrandingButton({ 
  agencyName = "MarketIQ", 
  agencyUrl = "/" 
}: AgencyBrandingButtonProps) {
  const handleClick = () => {
    window.location.href = agencyUrl;
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-4 right-4 z-50 bg-white hover:bg-gray-50 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg border border-gray-200 p-3 flex flex-col items-center justify-center gap-0.5 min-w-[100px] group"
      data-testid="agency-branding-button"
      aria-label={`Powered by ${agencyName}`}
    >
      <span className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">
        Powered by
      </span>
      <span className="text-sm font-bold text-blue-600 group-hover:text-blue-700">
        {agencyName}
      </span>
    </button>
  );
}
