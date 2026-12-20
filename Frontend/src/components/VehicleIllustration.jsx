const VehicleIllustration = ({ type = "car", className = "w-14 h-10" }) => {
  if (type === "motorcycle") {
    return (
      <svg viewBox="0 0 80 48" className={className} fill="none" aria-hidden="true">
        <circle cx="19" cy="34" r="9" stroke="#0F172A" strokeWidth="3.5" fill="#CCFBF1" />
        <circle cx="61" cy="34" r="9" stroke="#0F172A" strokeWidth="3.5" fill="#CCFBF1" />
        <path
          d="M19 34L31 20H46L55 30M36 20L32 13H24M46 20L52 13H60"
          stroke="#0F172A"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M29 22H46L41 29H27L29 22Z" fill="#FF5A1F" />
        <circle cx="19" cy="34" r="3" fill="#0F172A" />
        <circle cx="61" cy="34" r="3" fill="#0F172A" />
      </svg>
    );
  }

  if (type === "auto") {
    return (
      <svg viewBox="0 0 80 48" className={className} fill="none" aria-hidden="true">
        <path
          d="M16 32V16C16 12.7 18.7 10 22 10H46C53 10 61 16 63 24V32H16Z"
          fill="#FFEDD5"
          stroke="#0F172A"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M20 14H44C49 14 54 18 56 23H20V14Z" fill="#14B8A6" opacity="0.85" />
        <rect x="14" y="24" width="52" height="9" rx="4" fill="#FF5A1F" />
        <circle cx="23" cy="35" r="7" fill="#FFF" stroke="#0F172A" strokeWidth="3.5" />
        <circle cx="57" cy="35" r="7" fill="#FFF" stroke="#0F172A" strokeWidth="3.5" />
        <circle cx="23" cy="35" r="2.2" fill="#0F172A" />
        <circle cx="57" cy="35" r="2.2" fill="#0F172A" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 88 48" className={className} fill="none" aria-hidden="true">
      <path
        d="M12 29L19 16C20.5 13 23.5 11 27 11H53C57 11 60.5 13.2 62.5 16.5L68 23L75 25C77.8 25.8 79 28 79 31V33H12V29Z"
        fill="#E2E8F0"
        stroke="#0F172A"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M24 15H51L59 22H21L24 15Z" fill="#0F172A" opacity="0.85" />
      <path d="M12 27H79V33C79 34.1 78.1 35 77 35H14C12.9 35 12 34.1 12 33V27Z" fill="#FF5A1F" />
      <circle cx="25" cy="36" r="7" fill="#FFF" stroke="#0F172A" strokeWidth="3.5" />
      <circle cx="64" cy="36" r="7" fill="#FFF" stroke="#0F172A" strokeWidth="3.5" />
      <circle cx="25" cy="36" r="2.2" fill="#0F172A" />
      <circle cx="64" cy="36" r="2.2" fill="#0F172A" />
    </svg>
  );
};

export const ProfileAvatar = ({ name = "", accent = "orange", className = "w-11 h-11" }) => {
  const initial = name?.trim()?.charAt(0)?.toUpperCase() || "E";
  const bg =
    accent === "teal"
      ? "bg-teal-500/15 text-teal-700 border-teal-200"
      : "bg-orange-500/15 text-orange-700 border-orange-200";

  return (
    <div
      className={`${className} rounded-2xl border font-display font-bold flex items-center justify-center shrink-0 ${bg}`}
    >
      {initial}
    </div>
  );
};

export default VehicleIllustration;
