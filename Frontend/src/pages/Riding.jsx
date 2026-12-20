import { useEffect, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { SocketContext } from "../context/SocketContext";
import LiveTracking from "../components/LiveTracking";
import BrandLogo from "../components/BrandLogo";
import VehicleIllustration, { ProfileAvatar } from "../components/VehicleIllustration";

const Riding = () => {
  const location = useLocation();
  const { ride } = location.state || {};
  const { socket } = useContext(SocketContext);
  const navigate = useNavigate();

  useEffect(() => {
    const handleRideEnded = () => {
      navigate("/home");
    };

    socket.on("ride-ended", handleRideEnded);
    return () => {
      socket.off("ride-ended", handleRideEnded);
    };
  }, [socket, navigate]);

  const captainFirst = ride?.captain?.fullname?.firstname || "Captain";
  const captainLast = ride?.captain?.fullname?.lastname || "";
  const vehicleType = ride?.captain?.vehicle?.vehicleType || "car";

  return (
    <div className="h-screen w-screen relative overflow-hidden bg-stone-200">
      {/* Top Floating Bar */}
      <header className="fixed top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
        <div className="pointer-events-auto bg-[#0B1220]/90 backdrop-blur-md border border-white/15 rounded-2xl px-3.5 py-2 shadow-xl">
          <BrandLogo theme="dark" size="sm" />
        </div>

        <Link
          to="/home"
          className="pointer-events-auto inline-flex items-center gap-2 bg-white/95 hover:bg-stone-100 border border-stone-200 px-4 py-2 rounded-full shadow-lg text-sm font-semibold text-slate-800 transition"
        >
          <i className="ri-home-4-line" />
          <span>Back to Map</span>
        </Link>
      </header>

      {/* Live Map */}
      <div className="h-full w-full">
        <LiveTracking />
      </div>

      {/* Floating Active Trip Card */}
      <div className="fixed bottom-0 left-0 right-0 lg:left-6 lg:bottom-6 lg:right-auto lg:w-[440px] z-20">
        <div className="bg-white/95 backdrop-blur-xl rounded-t-3xl lg:rounded-3xl border border-stone-200 shadow-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
              Trip In Progress
            </span>
            <span className="text-xs font-semibold text-slate-500">
              ExploreGo Live
            </span>
          </div>

          <div className="rounded-2xl bg-[#0B1220] text-white p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <ProfileAvatar name={captainFirst} accent="teal" className="w-12 h-12 text-lg" />
              <div className="min-w-0">
                <h2 className="font-display font-bold text-lg capitalize truncate">
                  {captainFirst} {captainLast}
                </h2>
                <p className="text-xs text-slate-300 uppercase tracking-wider">
                  {ride?.captain?.vehicle?.plate || "--"} ·{" "}
                  <span className="capitalize">{vehicleType}</span>
                </p>
              </div>
            </div>

            <div className="w-14 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
              <VehicleIllustration type={vehicleType} className="w-11 h-7" />
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-stone-50/80 divide-y divide-stone-200/70">
            <div className="flex items-start gap-3 p-3.5">
              <i className="ri-map-pin-2-fill text-[#FF5A1F] text-lg mt-0.5" />
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Destination
                </p>
                <p className="text-sm font-semibold text-slate-800 break-words">
                  {ride?.destination || "Active route destination"}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between p-3.5">
              <div className="flex items-center gap-2.5">
                <i className="ri-wallet-3-line text-amber-600 text-lg" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Fare Due
                  </p>
                  <p className="text-xs text-slate-500">Cash on arrival</p>
                </div>
              </div>
              <span className="font-display text-xl font-bold text-slate-900">
                ₹{ride?.fare ?? "--"}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("/home")}
            className="w-full bg-[#FF5A1F] hover:bg-[#e84c12] transition text-white font-semibold py-3.5 rounded-2xl shadow-lg shadow-orange-500/20"
          >
            Complete Payment
          </button>
        </div>
      </div>
    </div>
  );
};

export default Riding;
