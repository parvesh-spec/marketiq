interface AgencyBrandingButtonProps {
  agencyName?: string;
  agencyUrl?: string;
  isPreview?: boolean;
}

export function AgencyBrandingButton({ 
  agencyName = "MarketIQ", 
  agencyUrl = "/",
  isPreview = false
}: AgencyBrandingButtonProps) {
  const handleClick = () => {
    window.location.href = agencyUrl;
  };

  // Don't show button in preview mode
  if (isPreview) return null;

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-4 right-4 z-50 bg-gradient-to-br from-blue-500/90 to-blue-600/90 hover:from-blue-600/95 hover:to-blue-700/95 shadow-[0_6px_14px_rgba(0,0,0,0.2)] hover:shadow-[0_10px_20px_rgba(0,0,0,0.3)] transition-all duration-300 rounded-2xl p-3 flex flex-col items-center justify-center gap-0.5 min-w-[100px] group hover:scale-105 active:scale-95 cursor-pointer"
      data-testid="agency-branding-button"
      aria-label={`Powered by ${agencyName}`}
      style={{
        transform: 'translateZ(0)',
        backfaceVisibility: 'hidden',
      }}
    >
      <span className="text-[9px] text-white/90 font-semibold uppercase tracking-wider">
        Powered by
      </span>
      <span className="text-sm font-bold text-white drop-shadow-sm">
        {agencyName}
      </span>
      <div className="absolute inset-0 rounded-2xl bg-white/10 group-hover:bg-white/20 transition-all duration-300"></div>
    </button>
  );
}
