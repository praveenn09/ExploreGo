import { ProfileAvatar } from "./VehicleIllustration";

const RidePopUp = ({
  ride,
  setRideUpPopPanel,
  setConfirmRidePopUpPanel,
  confirmRide,
}) => {
  const passengerFirst = ride?.user?.fullname?.firstname || "Traveler";
  const passengerLast = ride?.user?.fullname?.lastname || "";

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full">
          <span className="w-2 h-2 rounded-full bg-teal-500 animate-ping" />
          New Dispatch
        </span>
        <button
          type="button"
          onClick={() => setRideUpPopPanel(false)}
          className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-slate-600 flex items-center justify-center transition"
          aria-label="Dismiss ride alert"
        >
          <i className="ri-arrow-down-s-line text-lg" />
        </button>
      </div>

      {/* Passenger & Fare Header */}
      <div className="rounded-2xl bg-[#071B1E] text-white p-4 flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <ProfileAvatar name={passengerFirst} accent="orange" className="w-11 h-11 text-base" />
          <div className="min-w-0">
            <h4 className="font-display font-bold text-lg capitalize truncate">
              {passengerFirst} {passengerLast}
            </h4>
            <p className="text-xs text-teal-300">ExploreGo Rider</p>
          </div>
        </div>

        <div className="text-right shrink-0">
          <p className="text-[11px] uppercase tracking-wider text-slate-400">Fare</p>
          <p className="font-display text-2xl font-bold text-[#FF6B2C]">
            ₹{ride?.fare ?? "--"}
          </p>
        </div>
      </div>

      {/* Route Preview */}
      <div className="rounded-2xl border border-stone-200 bg-stone-50/80 divide-y divide-stone-200/70 mb-5">
        <div className="flex items-start gap-3 p-3.5">
          <i className="ri-record-circle-line text-teal-600 text-base mt-0.5" />
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Pickup Point
            </p>
            <p className="text-sm font-semibold text-slate-800 break-words">
              {ride?.pickup}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3.5">
          <i className="ri-map-pin-2-fill text-[#FF5A1F] text-base mt-0.5" />
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Drop-off Destination
            </p>
            <p className="text-sm font-semibold text-slate-800 break-words">
              {ride?.destination}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setRideUpPopPanel(false)}
          className="w-full bg-stone-200 hover:bg-stone-300 text-slate-700 font-semibold py-3.5 rounded-2xl transition"
        >
          Ignore
        </button>
        <button
          type="button"
          onClick={() => {
            setConfirmRidePopUpPanel(true);
            confirmRide();
          }}
          className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3.5 rounded-2xl shadow-lg shadow-teal-600/20 transition"
        >
          Accept Ride
        </button>
      </div>
    </div>
  );
};

export default RidePopUp;
