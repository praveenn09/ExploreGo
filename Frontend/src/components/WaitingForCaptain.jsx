import VehicleIllustration, { ProfileAvatar } from "./VehicleIllustration";

const WaitingForCaptain = ({ ride, setWaitingForCaptain }) => {
  const captainFirst = ride?.captain?.fullname?.firstname || "Captain";
  const captainLast = ride?.captain?.fullname?.lastname || "";
  const vehicleType = ride?.captain?.vehicle?.vehicleType || "car";
  const plate = ride?.captain?.vehicle?.plate || "--";
  const otpDigits = String(ride?.otp || "------").split("");

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full">
          <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
          Captain Assigned
        </span>
        <button
          type="button"
          onClick={() => setWaitingForCaptain(false)}
          className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-slate-600 flex items-center justify-center transition"
          aria-label="Close captain card"
        >
          <i className="ri-arrow-down-s-line text-lg" />
        </button>
      </div>

      {/* Boarding Pass / OTP Card */}
      <div className="rounded-2xl bg-[#0B1220] text-white p-4 mb-4 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <ProfileAvatar name={captainFirst} accent="teal" className="w-12 h-12 text-lg" />
            <div className="min-w-0">
              <h2 className="font-display text-lg font-bold capitalize truncate">
                {captainFirst} {captainLast}
              </h2>
              <p className="text-xs text-slate-300 uppercase tracking-wider">
                {plate} · <span className="capitalize">{vehicleType}</span>
              </p>
            </div>
          </div>

          <div className="w-14 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
            <VehicleIllustration type={vehicleType} className="w-11 h-7" />
          </div>
        </div>

        <div className="pt-3 border-t border-white/10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-orange-300">
              Share Boarding OTP with Captain
            </span>
            <span className="text-[10px] text-slate-400">Required to start</span>
          </div>
          <div className="grid grid-cols-6 gap-1.5">
            {otpDigits.map((digit, index) => (
              <div
                key={index}
                className="h-10 rounded-xl bg-[#FF5A1F]/20 border border-[#FF5A1F]/40 flex items-center justify-center font-mono font-bold text-lg text-white"
              >
                {digit}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Route Recap */}
      <div className="rounded-2xl border border-stone-200 bg-stone-50/80 divide-y divide-stone-200/70">
        <div className="flex items-start gap-3 p-3">
          <i className="ri-record-circle-line text-teal-600 text-base mt-0.5" />
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Pickup Point
            </p>
            <p className="text-sm font-medium text-slate-800 break-words">
              {ride?.pickup}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3">
          <i className="ri-map-pin-2-fill text-[#FF5A1F] text-base mt-0.5" />
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Drop-off Destination
            </p>
            <p className="text-sm font-medium text-slate-800 break-words">
              {ride?.destination}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between p-3">
          <span className="text-xs font-semibold text-slate-500 flex items-center gap-2">
            <i className="ri-wallet-3-line text-amber-600 text-base" />
            Cash Fare
          </span>
          <span className="font-display font-bold text-base text-slate-900">
            ₹{ride?.fare ?? "--"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default WaitingForCaptain;
