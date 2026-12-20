import { useState, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import FinishRide from "../components/FinishRide";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import LiveTracking from "../components/LiveTracking";
import BrandLogo from "../components/BrandLogo";

const CaptainRiding = () => {
  const [finishRidePanel, setFinishRidePanel] = useState(false);
  const finishRidePanelRef = useRef(null);
  const location = useLocation();
  const rideData = location.state?.ride;

  useGSAP(() => {
    gsap.to(finishRidePanelRef.current, {
      y: finishRidePanel ? "0%" : "115%",
      autoAlpha: finishRidePanel ? 1 : 0,
      duration: 0.35,
      ease: finishRidePanel ? "power2.out" : "power2.in",
    });
  }, [finishRidePanel]);

  return (
    <div className="h-screen w-screen relative overflow-hidden bg-stone-200">
      {/* Top Floating Bar */}
      <header className="fixed top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
        <div className="pointer-events-auto bg-[#071B1E]/95 backdrop-blur-md border border-white/15 rounded-2xl px-3.5 py-2 shadow-xl">
          <BrandLogo theme="dark" size="sm" badge="CAPTAIN" />
        </div>

        <Link
          to="/captain-home"
          className="pointer-events-auto inline-flex items-center gap-2 bg-white/95 hover:bg-stone-100 border border-stone-200 px-4 py-2 rounded-full shadow-lg text-sm font-semibold text-slate-800 transition"
        >
          <i className="ri-dashboard-line" />
          <span>Console</span>
        </Link>
      </header>

      {/* Live Map */}
      <div className="h-full w-full">
        <LiveTracking />
      </div>

      {/* Floating Active Trip Control Deck */}
      <div className="fixed bottom-0 left-0 right-0 lg:left-6 lg:bottom-6 lg:right-auto lg:w-[440px] z-10">
        <div className="bg-[#071B1E] text-white rounded-t-3xl lg:rounded-3xl border border-teal-900/60 shadow-2xl p-5 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-teal-300">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              Active Trip
            </span>
            <h4 className="font-display text-lg font-bold truncate mt-0.5">
              {rideData?.destination || "En route to destination"}
            </h4>
            <p className="text-xs text-slate-400">
              Fare: ₹{rideData?.fare ?? "--"}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setFinishRidePanel(true)}
            className="shrink-0 bg-[#FF5A1F] hover:bg-[#e84c12] text-white font-semibold px-5 py-3.5 rounded-2xl shadow-lg shadow-orange-600/25 transition"
          >
            Complete
          </button>
        </div>
      </div>

      {/* Finish Ride Settlement Drawer */}
      <div
        ref={finishRidePanelRef}
        className="fixed bottom-0 left-0 right-0 lg:left-6 lg:bottom-6 lg:right-auto lg:w-[440px] z-20 translate-y-[115%] opacity-0 bg-white rounded-t-3xl lg:rounded-3xl border border-stone-200 shadow-2xl p-5"
      >
        <FinishRide
          rideData={rideData}
          setFinishRidePanel={setFinishRidePanel}
        />
      </div>
    </div>
  );
};

export default CaptainRiding;
