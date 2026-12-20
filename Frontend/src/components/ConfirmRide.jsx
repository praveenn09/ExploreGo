import VehicleIllustration from "./VehicleIllustration";

const VEHICLE_LABELS = {
  car: "Explore Sedan",
  motorcycle: "Swift Moto",
  auto: "City Tuk",
};

const ConfirmRide = ({
  pickup,
  destination,
  fare = {},
  vehicleType,
  createRide,
  setConfirmRidePanel,
  setVehicleFound,
}) => {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF5A1F]">
            Step 3 · Review Trip
          </p>
          <h3 className="font-display text-2xl font-bold text-slate-900">
            Confirm your ride
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setConfirmRidePanel(false)}
          className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-slate-600 flex items-center justify-center transition"
          aria-label="Close confirmation"
        >
          <i className="ri-arrow-down-s-line text-xl" />
        </button>
      </div>

      {/* Vehicle Highlight Banner */}
      <div className="flex items-center justify-between p-4 rounded-2xl bg-[#0B1220] text-white mb-4">
        <div className="flex items-center gap-3.5">
          <div className="w-16 h-12 rounded-xl bg-white/10 flex items-center justify-center">
            <VehicleIllustration type={vehicleType || "car"} className="w-12 h-8" />
          </div>
          <div>
            <p className="text-xs text-teal-300 font-semibold">Selected Ride</p>
            <h4 className="font-display font-bold text-lg">
              {VEHICLE_LABELS[vehicleType] || "Explore Sedan"}
            </h4>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400">Est. Fare</p>
          <p className="font-display text-2xl font-bold text-[#FF6B2C]">
            ₹{fare?.[vehicleType] ?? "--"}
          </p>
        </div>
      </div>

      {/* Route Details */}
      <div className="rounded-2xl border border-stone-200 bg-stone-50/70 divide-y divide-stone-200/80 mb-5">
        <div className="flex items-start gap-3.5 p-3.5">
          <span className="w-8 h-8 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0 mt-0.5">
            <i className="ri-record-circle-line text-base" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Pickup Point
            </p>
            <p className="text-sm font-semibold text-slate-800 break-words">
              {pickup}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3.5 p-3.5">
          <span className="w-8 h-8 rounded-xl bg-orange-100 text-[#FF5A1F] flex items-center justify-center shrink-0 mt-0.5">
            <i className="ri-map-pin-2-fill text-base" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Drop-off Destination
            </p>
            <p className="text-sm font-semibold text-slate-800 break-words">
              {destination}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between p-3.5">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <i className="ri-wallet-3-line text-base" />
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Payment Mode
              </p>
              <p className="text-sm font-semibold text-slate-800">Pay via Cash</p>
            </div>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white border border-stone-200 text-slate-600">
            OTP Protected
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          setVehicleFound(true);
          setConfirmRidePanel(false);
          createRide();
        }}
        className="w-full bg-[#FF5A1F] hover:bg-[#e84c12] transition text-white font-semibold py-3.5 rounded-2xl shadow-lg shadow-orange-500/20"
      >
        Confirm &amp; Dispatch Captain
      </button>
    </div>
  );
};

export default ConfirmRide;
