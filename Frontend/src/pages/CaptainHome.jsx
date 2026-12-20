import { useState, useRef, useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import CaptainDetails from "../components/CaptainDetails";
import RidePopUp from "../components/RidePopUp";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ConfirmRidePopUp from "../components/ConfirmRidePopUp";
import { SocketContext } from "../context/SocketContext";
import { CaptainDataContext } from "../context/CaptainContext";
import axios from "axios";
import LiveTracking from "../components/LiveTracking";
import BrandLogo from "../components/BrandLogo";

const CaptainHome = () => {
  const [ridePopUpPanel, setRideUpPopPanel] = useState(false);
  const ridePopUpPanelRef = useRef(null);

  const [confirmRidePopUpPanel, setConfirmRidePopUpPanel] = useState(false);
  const confirmRidePopUpPanelRef = useRef(null);

  const [ride, setRide] = useState({});

  const { socket } = useContext(SocketContext);
  const { captain } = useContext(CaptainDataContext);

  useEffect(() => {
    if (!captain?._id) return;

    socket.emit("join", {
      userId: captain._id,
      userType: "captain",
    });

    const updateLocation = () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
          socket.emit("update-location-captain", {
            userId: captain._id,
            location: {
              ltd: position.coords.latitude,
              lng: position.coords.longitude,
            },
          });
        });
      }
    };

    const locationInterval = setInterval(updateLocation, 10000);
    updateLocation();

    return () => clearInterval(locationInterval);
  }, [captain?._id, socket]);

  useEffect(() => {
    const handleNewRide = (data) => {
      setRide(data);
      setRideUpPopPanel(true);
    };

    socket.on("new-ride", handleNewRide);
    return () => {
      socket.off("new-ride", handleNewRide);
    };
  }, [socket]);

  useGSAP(() => {
    gsap.to(ridePopUpPanelRef.current, {
      y: ridePopUpPanel ? "0%" : "115%",
      autoAlpha: ridePopUpPanel ? 1 : 0,
      duration: 0.35,
      ease: ridePopUpPanel ? "power2.out" : "power2.in",
    });
  }, [ridePopUpPanel]);

  useGSAP(() => {
    gsap.to(confirmRidePopUpPanelRef.current, {
      y: confirmRidePopUpPanel ? "0%" : "115%",
      autoAlpha: confirmRidePopUpPanel ? 1 : 0,
      duration: 0.35,
      ease: confirmRidePopUpPanel ? "power2.out" : "power2.in",
    });
  }, [confirmRidePopUpPanel]);

  const confirmRide = async () => {
    try {
      const url = `${import.meta.env.VITE_BASE_URL}/rides/confirm`;
      await axios.post(
        url,
        {
          rideId: ride._id,
          captainId: captain._id,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setRideUpPopPanel(false);
      setConfirmRidePopUpPanel(true);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="h-screen w-screen relative overflow-hidden bg-stone-200">
      {/* Top Floating Captain Header */}
      <header className="fixed top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
        <div className="pointer-events-auto bg-[#071B1E]/95 backdrop-blur-md border border-white/15 rounded-2xl px-3.5 py-2 shadow-xl">
          <BrandLogo theme="dark" size="sm" badge="CAPTAIN" />
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-2 bg-white/95 backdrop-blur-md border border-stone-200 px-3.5 py-2 rounded-full text-xs font-bold text-teal-700 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
            On Duty
          </span>

          <Link
            to="/captain-logout"
            className="inline-flex items-center gap-1.5 h-10 px-4 bg-white/95 hover:bg-red-50 hover:text-red-600 border border-stone-200 rounded-full shadow-lg text-sm font-semibold text-slate-700 transition"
          >
            <i className="ri-logout-box-r-line text-base" />
            <span>Sign out</span>
          </Link>
        </div>
      </header>

      {/* Live Map */}
      <div className="h-full w-full">
        <LiveTracking />
      </div>

      {/* Floating Captain Console Deck */}
      <div className="fixed bottom-0 left-0 right-0 lg:left-6 lg:bottom-6 lg:right-auto lg:w-[440px] z-10">
        <div className="bg-white/95 backdrop-blur-xl rounded-t-3xl lg:rounded-3xl border border-stone-200/90 shadow-2xl p-5">
          <CaptainDetails />
        </div>
      </div>

      {/* Incoming Ride Popup */}
      <div
        ref={ridePopUpPanelRef}
        className="fixed bottom-0 left-0 right-0 lg:left-6 lg:bottom-6 lg:right-auto lg:w-[440px] max-h-[85vh] overflow-y-auto z-20 translate-y-[115%] opacity-0 bg-white rounded-t-3xl lg:rounded-3xl border border-stone-200 shadow-2xl p-5"
      >
        <RidePopUp
          ride={ride}
          setRideUpPopPanel={setRideUpPopPanel}
          setConfirmRidePopUpPanel={setConfirmRidePopUpPanel}
          confirmRide={confirmRide}
        />
      </div>

      {/* OTP Start Verification Drawer */}
      <div
        ref={confirmRidePopUpPanelRef}
        className="fixed bottom-0 left-0 right-0 lg:left-6 lg:bottom-6 lg:right-auto lg:w-[440px] max-h-[85vh] overflow-y-auto z-20 translate-y-[115%] opacity-0 bg-white rounded-t-3xl lg:rounded-3xl border border-stone-200 shadow-2xl p-5"
      >
        <ConfirmRidePopUp
          ride={ride}
          setRideUpPopPanel={setRideUpPopPanel}
          setConfirmRidePopUpPanel={setConfirmRidePopUpPanel}
        />
      </div>
    </div>
  );
};

export default CaptainHome;
