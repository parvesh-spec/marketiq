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
      className="fixed bottom-4 right-4 z-50 bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-[0_8px_16px_rgba(0,0,0,0.2)] hover:shadow-[0_12px_24px_rgba(0,0,0,0.3)] transition-all duration-300 rounded-2xl p-4 flex flex-col items-center justify-center gap-1 min-w-[110px] group hover:scale-105 active:scale-95 cursor-pointer"
      data-testid="agency-branding-button"
      aria-label={`Powered by ${agencyName}`}
      style={{
        transform: 'translateZ(0)',
        backfaceVisibility: 'hidden',
      }}
    >
      <span className="text-[10px] text-white/90 font-semibold uppercase tracking-wider">
        Powered by
      </span>
      <span className="text-base font-bold text-white drop-shadow-sm">
        {agencyName}
      </span>
      <div className="absolute inset-0 rounded-2xl bg-white/10 group-hover:bg-white/20 transition-all duration-300"></div>
    </button>
  );
}
