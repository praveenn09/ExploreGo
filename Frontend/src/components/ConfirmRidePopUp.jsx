import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ProfileAvatar } from "./VehicleIllustration";

const ConfirmRidePopUp = ({
  ride,
  setRideUpPopPanel,
  setConfirmRidePopUpPanel,
}) => {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const passengerFirst = ride?.user?.fullname?.firstname || "Traveler";
  const passengerLast = ride?.user?.fullname?.lastname || "";

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const url = `${import.meta.env.VITE_BASE_URL}/rides/start-ride`;
      const response = await axios.get(url, {
        params: {
          rideId: ride._id,
          otp,
        },
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (response.status === 200) {
        setRideUpPopPanel(false);
        setConfirmRidePopUpPanel(false);
        navigate("/captain-riding", { state: { ride } });
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid OTP. Ask the rider to verify their code."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-teal-700">
            Rider Verification
          </p>
          <h3 className="font-display text-2xl font-bold text-slate-900">
            Verify OTP to Start
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setConfirmRidePopUpPanel(false)}
          className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-slate-600 flex items-center justify-center transition"
          aria-label="Minimize verification"
        >
          <i className="ri-arrow-down-s-line text-lg" />
        </button>
      </div>

      {/* Passenger Banner */}
      <div className="rounded-2xl bg-[#071B1E] text-white p-4 flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <ProfileAvatar name={passengerFirst} accent="orange" className="w-11 h-11 text-base" />
          <div className="min-w-0">
            <h4 className="font-display font-bold text-lg capitalize truncate">
              {passengerFirst} {passengerLast}
            </h4>
            <p className="text-xs text-teal-300">Ready for pickup</p>
          </div>
        </div>
        <span className="font-display text-lg font-bold text-[#FF6B2C]">
          ₹{ride?.fare ?? "--"}
        </span>
      </div>

      {/* Route Details */}
      <div className="rounded-2xl border border-stone-200 bg-stone-50/80 divide-y divide-stone-200/70 mb-4">
        <div className="flex items-start gap-3 p-3">
          <i className="ri-record-circle-line text-teal-600 text-base mt-0.5" />
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Pickup Point
            </p>
            <p className="text-sm font-medium text-slate-800 break-words">
              {ride?.pickup}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3">
          <i className="ri-map-pin-2-fill text-[#FF5A1F] text-base mt-0.5" />
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Drop-off Destination
            </p>
            <p className="text-sm font-medium text-slate-800 break-words">
              {ride?.destination}
            </p>
          </div>
        </div>
      </div>

      {error ? (
        <div className="mb-3 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2 text-xs font-medium text-red-700">
          {error}
        </div>
      ) : null}

      <form onSubmit={submitHandler} className="space-y-3">
        <input
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          type="text"
          maxLength={6}
          required
          className="w-full bg-stone-100 focus:bg-white border border-stone-200 focus:border-teal-600 px-4 py-3.5 font-mono text-center text-xl tracking-[0.4em] font-bold rounded-2xl outline-none transition"
          placeholder="000000"
        />

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              setConfirmRidePopUpPanel(false);
              setRideUpPopPanel(false);
            }}
            className="w-full bg-stone-200 hover:bg-stone-300 text-slate-700 font-semibold py-3.5 rounded-2xl transition"
          >
            Cancel
          </button>

          <button
            disabled={submitting}
            className="w-full bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white font-semibold py-3.5 rounded-2xl shadow-lg shadow-teal-600/20 transition"
          >
            {submitting ? "Verifying..." : "Start Trip"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ConfirmRidePopUp;
