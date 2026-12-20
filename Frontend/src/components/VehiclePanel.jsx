import VehicleIllustration from "./VehicleIllustration";

const FLEET_TIERS = [
  {
    id: "car",
    name: "Explore Sedan",
    seats: 4,
    eta: "2 mins away",
    perk: "AC Comfort",
    tagline: "Spacious cabin for city & outstation hops",
    accent: "bg-orange-50 border-orange-200",
  },
  {
    id: "motorcycle",
    name: "Swift Moto",
    seats: 1,
    eta: "3 mins away",
    perk: "Fastest",
    tagline: "Cut through peak traffic effortlessly",
    accent: "bg-teal-50 border-teal-200",
  },
  {
    id: "auto",
    name: "City Tuk",
    seats: 3,
    eta: "3 mins away",
    perk: "Open-Air",
    tagline: "Breezy everyday neighborhood rides",
    accent: "bg-amber-50 border-amber-200",
  },
];

const VehiclePanel = ({
  fare = {},
  selectVehicleType,
  setConfirmRidePanel,
  setVehiclePanelOpen,
}) => {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            <span className="h-1.5 w-6 rounded-full bg-teal-500" />
            <span className="h-1.5 w-8 rounded-full bg-[#FF5A1F]" />
            <span className="h-1.5 w-6 rounded-full bg-stone-200" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF5A1F] ml-1.5">
              Step 2 · Fleet
            </span>
          </div>
          <h3 className="font-display text-2xl font-bold text-slate-900">
            Select your vehicle
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setVehiclePanelOpen(false)}
          className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-slate-600 flex items-center justify-center transition"
          aria-label="Close vehicle options"
        >
          <i className="ri-arrow-down-s-line text-xl" />
        </button>
      </div>

      <div className="space-y-3">
        {FLEET_TIERS.map((tier) => (
          <button
            type="button"
            key={tier.id}
            onClick={() => {
              selectVehicleType(tier.id);
              setVehiclePanelOpen(false);
              setConfirmRidePanel(true);
            }}
            className="w-full text-left flex items-center justify-between gap-3 p-3.5 rounded-2xl border border-stone-200 hover:border-[#FF5A1F] bg-stone-50/70 hover:bg-orange-50/40 hover:shadow-md transition group"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div
                className={`w-16 h-12 rounded-xl border flex items-center justify-center shrink-0 ${tier.accent}`}
              >
                <VehicleIllustration type={tier.id} className="w-13 h-8" />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="font-display font-bold text-slate-900 text-base">
                    {tier.name}
                  </h4>
                  <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white border border-stone-200 text-slate-600">
                    <i className="ri-user-3-line text-[10px]" />
                    {tier.seats}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                    {tier.perk}
                  </span>
                </div>
                <p className="text-xs font-medium text-teal-700 mt-0.5">{tier.eta}</p>
                <p className="text-xs text-slate-500 truncate">{tier.tagline}</p>
              </div>
            </div>

            <div className="text-right shrink-0">
              <span className="font-display text-lg font-bold text-slate-900">
                ₹{fare?.[tier.id] ?? "--"}
              </span>
              <p className="text-[11px] font-semibold text-slate-400 group-hover:text-[#FF5A1F] transition">
                Select →
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default VehiclePanel;
