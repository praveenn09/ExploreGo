import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaCarSide, FaArrowRight, FaMapMarkedAlt } from "react-icons/fa";
import { UserDataContext } from "../context/UserContext";
import BrandLogo from "../components/BrandLogo";
import VehicleIllustration, { ProfileAvatar } from "../components/VehicleIllustration";

const JourneyHub = () => {
  const navigate = useNavigate();
  const { user } = useContext(UserDataContext);

  const firstName = user?.fullname?.firstname || "Explorer";
  const lastName = user?.fullname?.lastname || "";

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-slate-900 flex flex-col">
      {/* Top Navbar */}
      <header className="w-full max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <BrandLogo theme="light" size="md" />

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2.5 bg-white border border-stone-200 rounded-full pl-2 pr-4 py-1.5 shadow-sm">
            <ProfileAvatar
              name={firstName}
              accent="orange"
              className="w-7 h-7 text-xs rounded-full"
            />
            <span className="text-sm font-semibold text-slate-700 capitalize">
              {firstName} {lastName}
            </span>
          </div>
          <Link
            to="/user-logout"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-stone-100 border border-stone-200 text-sm font-semibold text-slate-700 transition shadow-sm"
          >
            <i className="ri-logout-box-r-line text-base" />
            <span>Sign out</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-6 py-6 sm:py-10">
        <div className="w-full max-w-5xl space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#FF5A1F]" />
                Journey Hub
              </span>

              <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 mt-3 capitalize">
                Where to next, {firstName}?
              </h1>

              <p className="text-slate-500 mt-2 text-base sm:text-lg max-w-xl">
                Dispatch a live ride across the city or let ExploreGo AI design your next
                destination itinerary.
              </p>
            </div>

            <div className="flex items-center gap-2 bg-white border border-stone-200 rounded-2xl p-2 shadow-sm self-start">
              <div className="px-2.5 py-1 rounded-xl bg-stone-50">
                <VehicleIllustration type="car" className="w-9 h-6" />
              </div>
              <div className="px-2.5 py-1 rounded-xl bg-stone-50">
                <VehicleIllustration type="motorcycle" className="w-9 h-6" />
              </div>
              <div className="px-2.5 py-1 rounded-xl bg-stone-50">
                <VehicleIllustration type="auto" className="w-9 h-6" />
              </div>
            </div>
          </div>

          {/* Bento Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Smart Ride Card */}
            <button
              type="button"
              onClick={() => navigate("/home")}
              className="text-left group cursor-pointer rounded-3xl bg-[#0B1220] text-white p-8 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-slate-900/20 border border-slate-800 relative overflow-hidden"
            >
              <div
                className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full opacity-25 blur-2xl group-hover:opacity-45 transition"
                style={{ background: "radial-gradient(circle, #FF5A1F 0%, transparent 70%)" }}
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-[#FF5A1F] text-white flex items-center justify-center text-3xl shadow-lg shadow-orange-600/30">
                    <FaCarSide />
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-white/10 text-teal-300 border border-white/10">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                    Live Dispatch
                  </span>
                </div>

                <h2 className="font-display text-3xl font-bold mb-2">Book a Ride</h2>

                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  Set pickup and drop-off, compare Sedan, Swift Moto, or City Tuk fares,
                  and track your captain in real time.
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                    Instant Fare Quote
                  </span>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                    OTP Protected
                  </span>
                </div>

                <div className="mt-7 pt-5 border-t border-white/10 flex items-center justify-between text-orange-300 font-semibold">
                  <span>Open Ride Console</span>
                  <FaArrowRight className="group-hover:translate-x-2 transition" />
                </div>
              </div>
            </button>

            {/* AI Travel Card */}
            <button
              type="button"
              onClick={() => navigate("/ai-travel")}
              className="text-left group cursor-pointer rounded-3xl bg-gradient-to-br from-[#FF5A1F] via-[#EA580C] to-[#C2410C] text-white p-8 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-orange-600/25 relative overflow-hidden"
            >
              <div
                className="pointer-events-none absolute -bottom-20 -right-20 w-56 h-56 rounded-full opacity-25 blur-2xl group-hover:opacity-40 transition"
                style={{ background: "radial-gradient(circle, #FFFFFF 0%, transparent 70%)" }}
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-white text-[#FF5A1F] flex items-center justify-center text-3xl shadow-lg">
                    <FaMapMarkedAlt />
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-black/20 text-white border border-white/15">
                    Powered by AI
                  </span>
                </div>

                <h2 className="font-display text-3xl font-bold mb-2">
                  Explore with AI
                </h2>

                <p className="text-orange-50/90 leading-relaxed text-sm sm:text-base">
                  Discover landmarks, cafes, parks, and hidden gems tailored to your style
                  and radius—then book a ride directly to any pick.
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-black/15 border border-white/15 text-orange-50">
                    Spot Curations
                  </span>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-black/15 border border-white/15 text-orange-50">
                    Travel AI Chat
                  </span>
                </div>

                <div className="mt-7 pt-5 border-t border-white/20 flex items-center justify-between font-semibold">
                  <span>Launch AI Planner</span>
                  <FaArrowRight className="group-hover:translate-x-2 transition" />
                </div>
              </div>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default JourneyHub;
