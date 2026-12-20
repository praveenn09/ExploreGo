import { useContext } from "react";
import { CaptainDataContext } from "../context/CaptainContext";
import VehicleIllustration, { ProfileAvatar } from "./VehicleIllustration";

const CaptainDetails = () => {
  const { captain } = useContext(CaptainDataContext);
  const firstName = captain?.fullname?.firstname || "Captain";
  const lastName = captain?.fullname?.lastname || "";
  const vehicleType = captain?.vehicle?.vehicleType || "car";
  const plate = captain?.vehicle?.plate || "--";
  const capacity = captain?.vehicle?.capacity || "--";

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <ProfileAvatar name={firstName} accent="teal" className="w-12 h-12 text-lg" />
          <div className="min-w-0">
            <h4 className="font-display text-lg font-bold text-slate-900 capitalize truncate">
              {firstName} {lastName}
            </h4>
            <p className="text-xs text-slate-500 uppercase tracking-wider">
              {plate} · <span className="capitalize">{vehicleType}</span>
            </p>
          </div>
        </div>

        <div className="w-14 h-10 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center shrink-0">
          <VehicleIllustration type={vehicleType} className="w-11 h-7" />
        </div>
      </div>

      {/* Live Listening Banner */}
      <div className="flex items-center justify-between rounded-2xl bg-[#071B1E] text-white px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-teal-400 animate-ping" />
          <span className="text-xs font-semibold text-teal-200">
            Radar active — listening for nearby ride requests
          </span>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/10 text-white">
          Live
        </span>
      </div>

      {/* Telemetry Row */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-2xl bg-stone-50 border border-stone-200/80 p-3 text-center">
          <i className="ri-radar-line text-xl text-teal-600" />
          <h5 className="font-display text-sm font-bold text-slate-900 mt-1">Online</h5>
          <p className="text-[11px] text-slate-500">Status</p>
        </div>

        <div className="rounded-2xl bg-stone-50 border border-stone-200/80 p-3 text-center">
          <i className="ri-car-line text-xl text-[#FF5A1F]" />
          <h5 className="font-display text-sm font-bold text-slate-900 capitalize mt-1">
            {vehicleType}
          </h5>
          <p className="text-[11px] text-slate-500">Fleet class</p>
        </div>

        <div className="rounded-2xl bg-stone-50 border border-stone-200/80 p-3 text-center">
          <i className="ri-group-line text-xl text-amber-600" />
          <h5 className="font-display text-sm font-bold text-slate-900 mt-1">
            {capacity} Seats
          </h5>
          <p className="text-[11px] text-slate-500">Capacity</p>
        </div>
      </div>
    </div>
  );
};

export default CaptainDetails;
