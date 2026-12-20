import VehicleIllustration from "./VehicleIllustration";

const LookingForCaptain = ({
  pickup,
  destination,
  fare = {},
  vehicleType,
  setVehicleFound,
}) => {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full">
          <span className="w-2 h-2 rounded-full bg-teal-500 animate-ping" />
          Live Dispatch
        </span>
        <button
          type="button"
          onClick={() => setVehicleFound(false)}
          className="text-xs font-semibold text-slate-500 hover:text-slate-800 px-3 py-1.5 rounded-full bg-stone-100 transition"
        >
          Minimize
        </button>
      </div>

      {/* Radar Pulse Visual */}
      <div className="flex flex-col items-center py-4">
        <div className="relative flex items-center justify-center w-28 h-28 mb-4">
          <span className="absolute inset-0 rounded-full bg-[#FF5A1F]/20 animate-radar" />
          <span
            className="absolute inset-3 rounded-full bg-teal-500/20 animate-radar"
            style={{ animationDelay: "0.7s" }}
          />
          <div className="relative z-10 w-20 h-20 rounded-2xl bg-[#0B1220] border border-slate-700 shadow-lg flex items-center justify-center">
            <VehicleIllustration type={vehicleType || "car"} className="w-14 h-9" />
          </div>
        </div>

        <h3 className="font-display text-xl font-bold text-slate-900">
          Finding your ExploreGo Captain
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          Broadcasting request to nearby drivers...
        </p>
      </div>

      {/* Compact Trip Summary */}
      <div className="mt-3 rounded-2xl border border-stone-200 bg-stone-50/80 divide-y divide-stone-200/70">
        <div className="flex items-start gap-3 p-3">
          <i className="ri-record-circle-line text-teal-600 text-base mt-0.5" />
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Pickup
            </p>
            <p className="text-sm font-medium text-slate-800 truncate">{pickup}</p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3">
          <i className="ri-map-pin-2-fill text-[#FF5A1F] text-base mt-0.5" />
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Destination
            </p>
            <p className="text-sm font-medium text-slate-800 truncate">{destination}</p>
          </div>
        </div>

        <div className="flex items-center justify-between p-3">
          <span className="text-xs font-semibold text-slate-500 flex items-center gap-2">
            <i className="ri-wallet-3-line text-amber-600 text-base" />
            Cash Fare
          </span>
          <span className="font-display font-bold text-base text-slate-900">
            ₹{fare?.[vehicleType] ?? "--"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default LookingForCaptain;
