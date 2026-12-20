import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ProfileAvatar } from "./VehicleIllustration";

const FinishRide = ({ rideData, setFinishRidePanel }) => {
  const navigate = useNavigate();

  const passengerFirst = rideData?.user?.fullname?.firstname || "Traveler";
  const passengerLast = rideData?.user?.fullname?.lastname || "";

  const endRide = async () => {
    try {
      const url = `${import.meta.env.VITE_BASE_URL}/rides/end-ride`;
      const response = await axios.post(
        url,
        { rideId: rideData._id },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.status === 200) {
        setFinishRidePanel(false);
        navigate("/captain-home");
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to end ride");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-teal-700">
            Trip Settlement
          </p>
          <h3 className="font-display text-2xl font-bold text-slate-900">
            Finish this Ride
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setFinishRidePanel(false)}
          className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-slate-600 flex items-center justify-center transition"
          aria-label="Close finish panel"
        >
          <i className="ri-arrow-down-s-line text-xl" />
        </button>
      </div>

      {/* Passenger Settlement Card */}
      <div className="rounded-2xl bg-[#071B1E] text-white p-4 flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <ProfileAvatar name={passengerFirst} accent="orange" className="w-12 h-12 text-lg" />
          <div className="min-w-0">
            <h4 className="font-display text-lg font-bold capitalize truncate">
              {passengerFirst} {passengerLast}
            </h4>
            <p className="text-xs text-teal-300">Cash settlement</p>
          </div>
        </div>
        <div className="text-right shrink-0">
          <p className="text-[11px] uppercase tracking-wider text-slate-400">Collect</p>
          <p className="font-display text-2xl font-bold text-[#FF6B2C]">
            ₹{rideData?.fare ?? "--"}
          </p>
        </div>
      </div>

      {/* Route Recap */}
      <div className="rounded-2xl border border-stone-200 bg-stone-50/80 divide-y divide-stone-200/70 mb-5">
        <div className="flex items-start gap-3 p-3.5">
          <i className="ri-record-circle-line text-teal-600 text-base mt-0.5" />
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Pickup Point
            </p>
            <p className="text-sm font-semibold text-slate-800 break-words">
              {rideData?.pickup || "Trip pickup"}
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
              {rideData?.destination || "Trip destination"}
            </p>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={endRide}
        className="w-full bg-teal-600 hover:bg-teal-700 transition text-white font-semibold py-4 rounded-2xl shadow-lg shadow-teal-600/20"
      >
        Complete Ride &amp; Return Online
      </button>

      <p className="text-xs text-slate-500 text-center mt-3">
        Confirm after collecting the cash fare from the rider.
      </p>
    </div>
  );
};

export default FinishRide;
