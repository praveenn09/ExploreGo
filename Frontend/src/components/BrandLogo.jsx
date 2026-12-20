const BrandLogo = ({ theme = "light", size = "md", badge = "" }) => {
  const isDarkSurface = theme === "dark";

  const iconSizes = {
    sm: "w-8 h-8 rounded-xl",
    md: "w-10 h-10 rounded-xl",
    lg: "w-12 h-12 rounded-2xl",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconSizes[size] || iconSizes.md} flex items-center justify-center shadow-md ${
          isDarkSurface
            ? "bg-white/10 border border-white/15 backdrop-blur-md"
            : "bg-slate-900 border border-slate-800"
        }`}
      >
        <svg viewBox="0 0 48 48" className="w-3/4 h-3/4" fill="none" aria-hidden="true">
          <path
            d="M12 34C18 34 19 16 28 16C33 16 35 20 36 23"
            stroke="#FF6B2C"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="12" cy="34" r="4" fill="#14B8A6" />
          <path
            d="M36 9L38.8 15.6L45.4 18.4L38.8 21.2L36 27.8L33.2 21.2L26.6 18.4L33.2 15.6L36 9Z"
            fill="#FF6B2C"
          />
        </svg>
      </div>

      <div className="flex items-center gap-2">
        <span
          className={`font-display font-bold tracking-tight ${textSizes[size] || textSizes.md} ${
            isDarkSurface ? "text-white" : "text-slate-900"
          }`}
        >
          Explore<span className="text-[#FF5A1F]">Go</span>
        </span>
        {badge ? (
          <span
            className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${
              isDarkSurface
                ? "bg-teal-400/15 text-teal-300 border border-teal-400/30"
                : "bg-orange-100 text-orange-700 border border-orange-200"
            }`}
          >
            {badge}
          </span>
        ) : null}
      </div>
    </div>
  );
};

export default BrandLogo;
