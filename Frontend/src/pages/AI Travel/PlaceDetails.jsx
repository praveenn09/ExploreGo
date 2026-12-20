import { useNavigate, useLocation } from "react-router-dom";
import {
  FaArrowLeft,
  FaClock,
  FaMoneyBillWave,
  FaUsers,
  FaLightbulb,
} from "react-icons/fa";
import BrandLogo from "../../components/BrandLogo";

const CARD_THEMES = [
  "from-[#0B1220] via-[#17253D] to-[#1E3A5F]",
  "from-[#1B1429] via-[#2D1B3D] to-[#4A2040]",
  "from-[#071B1E] via-[#0F3136] to-[#134E4A]",
  "from-[#1F1712] via-[#3A2318] to-[#5C2D16]",
];

const PlaceDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const suggestions = location.state?.suggestions || [];
  const city = location.state?.city;

  if (suggestions.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F7F5F0] px-6 text-center">
        <BrandLogo theme="light" size="md" />
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-800 mt-6">
          No AI Recommendations Loaded
        </h1>
        <p className="text-slate-500 text-sm mt-2">
          Generate recommendations from the AI Travel Planner first.
        </p>

        <button
          type="button"
          onClick={() => navigate("/ai-travel")}
          className="mt-6 bg-[#FF5A1F] hover:bg-[#e84c12] text-white font-semibold px-6 py-3 rounded-2xl transition"
        >
          Back to AI Planner
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-slate-900">
      {/* Navbar */}
      <header className="bg-white/90 backdrop-blur-md border-b border-stone-200 px-6 py-3.5 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-stone-100 hover:bg-[#FF5A1F] hover:text-white transition flex items-center justify-center"
            aria-label="Go back"
          >
            <FaArrowLeft />
          </button>

          <BrandLogo theme="light" size="md" badge="CURATED" />

          <div className="w-10" />
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6 sm:p-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
              ExploreGo AI Curations
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-1">
              Recommended in <span className="capitalize text-[#FF5A1F]">{city}</span>
            </h2>
          </div>
          <span className="text-xs font-semibold px-3.5 py-1.5 rounded-full bg-white border border-stone-200 text-slate-600 self-start">
            {suggestions.length} Curated Spots
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {suggestions.map((place, index) => {
            const theme = CARD_THEMES[index % CARD_THEMES.length];

            return (
              <div
                key={index}
                className="bg-white rounded-3xl border border-stone-200/90 shadow-sm hover:shadow-xl transition overflow-hidden flex flex-col"
              >
                {/* Cohesive Editorial Card Header */}
                <div className={`relative bg-gradient-to-br ${theme} text-white p-6 overflow-hidden`}>
                  <div
                    className="pointer-events-none absolute inset-0 opacity-15"
                    style={{
                      backgroundImage: "radial-gradient(#FFFFFF 1px, transparent 1px)",
                      backgroundSize: "18px 18px",
                    }}
                  />
                  <div className="relative z-10 flex items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-bold tracking-wide text-orange-200">
                      Spot #{index + 1}
                    </span>
                    {place.suitableFor ? (
                      <span className="px-3 py-1 rounded-full bg-teal-400/20 border border-teal-300/30 text-xs font-semibold text-teal-200">
                        {place.suitableFor}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="relative z-10 font-display text-2xl sm:text-3xl font-bold leading-tight">
                    {place.name}
                  </h3>
                  {city ? (
                    <p className="relative z-10 text-xs text-slate-300 mt-1 capitalize flex items-center gap-1.5">
                      <i className="ri-map-pin-2-line text-[#FF6B2C]" />
                      {city}
                    </p>
                  ) : null}
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {place.description}
                  </p>

                  {/* Quick Info */}
                  <div className="grid grid-cols-2 gap-3 mt-5">
                    <div className="bg-stone-50 border border-stone-200/70 p-3.5 rounded-2xl">
                      <FaClock className="text-[#FF5A1F] text-base mb-1.5" />
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Best Time
                      </p>
                      <p className="text-sm font-semibold text-slate-800">
                        {place.bestTime}
                      </p>
                    </div>

                    <div className="bg-stone-50 border border-stone-200/70 p-3.5 rounded-2xl">
                      <FaClock className="text-teal-600 text-base mb-1.5" />
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Duration
                      </p>
                      <p className="text-sm font-semibold text-slate-800">
                        {place.visitDuration}
                      </p>
                    </div>

                    <div className="bg-stone-50 border border-stone-200/70 p-3.5 rounded-2xl">
                      <FaMoneyBillWave className="text-amber-600 text-base mb-1.5" />
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Budget
                      </p>
                      <p className="text-sm font-semibold text-slate-800">
                        {place.estimatedBudget}
                      </p>
                    </div>

                    <div className="bg-stone-50 border border-stone-200/70 p-3.5 rounded-2xl">
                      <FaUsers className="text-[#FF5A1F] text-base mb-1.5" />
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Ideal For
                      </p>
                      <p className="text-sm font-semibold text-slate-800">
                        {place.suitableFor}
                      </p>
                    </div>
                  </div>

                  {/* AI Reason */}
                  <div className="mt-5">
                    <h4 className="font-display text-base font-bold flex items-center gap-2 text-slate-900">
                      <FaLightbulb className="text-amber-500" />
                      Why ExploreGo AI Picks This
                    </h4>
                    <p className="text-slate-600 text-sm mt-1.5 leading-relaxed">
                      {place.reason}
                    </p>
                  </div>

                  {/* Travel Tip */}
                  <div className="bg-teal-50 border border-teal-200/80 rounded-2xl p-4 mt-4">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-teal-800">
                      Travel Tip
                    </h4>
                    <p className="text-slate-700 text-sm mt-1">{place.travelTip}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      navigate("/home", {
                        state: { place, city },
                      });
                    }}
                    className="w-full mt-5 bg-[#0B1220] hover:bg-[#FF5A1F] text-white py-3.5 rounded-2xl font-semibold transition flex items-center justify-center gap-2"
                  >
                    <span>Dispatch Ride Here</span>
                    <i className="ri-arrow-right-line" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default PlaceDetails;
