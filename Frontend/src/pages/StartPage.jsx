import { useState } from "react";
import { Link } from "react-router-dom";
import BrandLogo from "../components/BrandLogo";
import VehicleIllustration from "../components/VehicleIllustration";

const SHOWCASE_MODES = {
  ride: {
    badge: "Live Ride Dispatch",
    title: "Instant city mobility",
    subtitle: "Compare 3 vehicle tiers and track your assigned captain with OTP start.",
    items: [
      { label: "Explore Sedan", meta: "4 seats · 2 min ETA", price: "₹145", type: "car" },
      { label: "Swift Moto", meta: "1 seat · Beat traffic", price: "₹68", type: "motorcycle" },
      { label: "City Tuk", meta: "3 seats · Open-air", price: "₹92", type: "auto" },
    ],
  },
  ai: {
    badge: "ExploreGo AI Planner",
    title: "Curated city discovery",
    subtitle: "Generate tailored spots, best times, budgets, and ride straight there.",
    items: [
      { label: "Hidden Cafes & Viewpoints", meta: "Radius 10–100 km", price: "AI Pick" },
      { label: "Smart Budget & Timing", meta: "Duration + tips included", price: "Curated" },
      { label: "1-Tap Ride Dispatch", meta: "Auto-fills destination", price: "Direct" },
    ],
  },
};

const StartPage = () => {
  const [activeTab, setActiveTab] = useState("ride");
  const current = SHOWCASE_MODES[activeTab];

  return (
    <div className="min-h-screen bg-[#0B1220] text-white relative overflow-hidden flex flex-col justify-between">
      {/* Atmospheric background glows & dot grid */}
      <div
        className="pointer-events-none absolute -top-32 -left-24 w-[28rem] h-[28rem] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #FF5A1F 0%, transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 w-[30rem] h-[30rem] rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #14B8A6 0%, transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage: "radial-gradient(#94A3B8 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Top Navigation */}
      <header className="relative z-10 w-full max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <BrandLogo theme="dark" size="md" />
        <div className="flex items-center gap-2.5">
          <Link
            to="/login"
            className="hidden sm:inline-flex text-sm font-semibold px-4 py-2 rounded-full text-slate-300 hover:text-white transition"
          >
            Sign In
          </Link>
          <Link
            to="/captain-login"
            className="text-sm font-semibold px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-teal-300 transition"
          >
            Captain Portal
          </Link>
        </div>
      </header>

      {/* Main Asymmetric Hero */}
      <main className="relative z-10 w-full max-w-6xl mx-auto px-6 py-8 lg:py-12 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold tracking-wide text-orange-300">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
            AI DISCOVERY + ON-DEMAND MOBILITY
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.06] tracking-tight">
            Move Smarter.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B2C] via-amber-300 to-teal-300">
              Explore Further.
            </span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed">
            Discover curated places with ExploreGo AI and dispatch a verified ride straight
            to the doorstep—one unified platform crafted for modern city explorers.
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
            <Link
              to="/login"
              className="inline-flex items-center justify-center gap-2.5 bg-[#FF5A1F] hover:bg-[#e84c12] text-white font-semibold px-7 py-4 rounded-2xl shadow-lg shadow-orange-600/30 transition text-base"
            >
              <span>Continue as Traveler</span>
              <i className="ri-arrow-right-line text-lg" />
            </Link>

            <Link
              to="/captain-login"
              className="inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold px-7 py-4 rounded-2xl transition text-base"
            >
              <i className="ri-steering-2-line text-lg text-teal-300" />
              <span>Drive with ExploreGo</span>
            </Link>
          </div>

          {/* Highlight Strip */}
          <div className="grid grid-cols-3 gap-3 pt-4 max-w-lg">
            <div className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3">
              <p className="font-display text-lg font-bold text-white">3 Tiers</p>
              <p className="text-[11px] text-slate-400">Sedan, Moto, Tuk</p>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3">
              <p className="font-display text-lg font-bold text-teal-300">AI Guide</p>
              <p className="text-[11px] text-slate-400">Spots &amp; Chat</p>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3">
              <p className="font-display text-lg font-bold text-[#FF6B2C]">OTP Safe</p>
              <p className="text-[11px] text-slate-400">Verified boarding</p>
            </div>
          </div>
        </div>

        {/* Interactive Mode Preview Card */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl bg-white/[0.07] backdrop-blur-xl border border-white/15 p-5 shadow-2xl space-y-4">
            {/* Mode Switcher */}
            <div className="grid grid-cols-2 gap-1.5 bg-slate-900/80 p-1.5 rounded-2xl border border-white/10">
              <button
                type="button"
                onClick={() => setActiveTab("ride")}
                className={`py-2 px-3 rounded-xl text-xs font-semibold transition ${
                  activeTab === "ride"
                    ? "bg-[#FF5A1F] text-white shadow"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                Smart Ride
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("ai")}
                className={`py-2 px-3 rounded-xl text-xs font-semibold transition ${
                  activeTab === "ai"
                    ? "bg-teal-600 text-white shadow"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                AI Explorer
              </button>
            </div>

            <div className="rounded-2xl bg-slate-900/75 border border-white/10 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-teal-300">
                  {current.badge}
                </span>
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping" />
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  {current.title}
                </h2>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  {current.subtitle}
                </p>
              </div>

              <div className="space-y-2 pt-1">
                {current.items.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-3 rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {item.type ? (
                        <div className="w-10 h-7 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                          <VehicleIllustration type={item.type} className="w-8 h-5" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-lg bg-teal-500/20 text-teal-300 flex items-center justify-center shrink-0">
                          <i className="ri-sparkling-line text-sm" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white truncate">
                          {item.label}
                        </p>
                        <p className="text-[11px] text-slate-400 truncate">
                          {item.meta}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-display font-bold text-orange-300 shrink-0">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="relative z-10 w-full max-w-6xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 border-t border-white/10">
        <span>ExploreGo Mobility &amp; Discovery</span>
        <span>Sedans · Swift Moto · City Tuk · AI Travel Assistant</span>
      </footer>
    </div>
  );
};

export default StartPage;
