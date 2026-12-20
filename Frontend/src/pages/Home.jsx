import { useContext, useRef, useState, useEffect } from "react";
import { UserDataContext } from "../context/UserContext";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import LocationSearchPanel from "../components/LocationSearchPanel";
import VehiclePanel from "../components/VehiclePanel";
import ConfirmRide from "../components/ConfirmRide";
import LookingForCaptain from "../components/LookingForCaptain";
import WaitingForCaptain from "../components/WaitingForCaptain";
import axios from "axios";
import { SocketContext } from "../context/SocketContext";
import { Link, useLocation, useNavigate } from "react-router-dom";
import LiveTracking from "../components/LiveTracking";
import BrandLogo from "../components/BrandLogo";

const Home = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const place = location.state?.place;
  const city = location.state?.city;
  const initialDestination =
    place && city ? `${place.name}, ${city}` : place?.name || "";

  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState(initialDestination);
  const [panelOpen, setPanelOpen] = useState(false);
  const panelRef = useRef(null);

  const [vehiclePanelOpen, setVehiclePanelOpen] = useState(false);
  const vehiclePanelRef = useRef(null);

  const [confirmRidePanel, setConfirmRidePanel] = useState(false);
  const confirmRideRef = useRef(null);

  const [vehicleFound, setVehicleFound] = useState(false);
  const vehicleFoundRef = useRef(null);

  const [waitingForCaptain, setWaitingForCaptain] = useState(false);
  const waitingForCaptainRef = useRef(null);

  const [pickupSuggestion, setPickupSuggestion] = useState([]);
  const [destinationSuggestion, setDestinationSuggestion] = useState([]);
  const [activeField, setActiveField] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  const [fare, setFare] = useState({});
  const [vehicleType, setVehicleType] = useState("");
  const [ride, setRide] = useState(null);
  const [tripError, setTripError] = useState("");
  const [findingFare, setFindingFare] = useState(false);

  const debounceRef = useRef(null);
  const { socket } = useContext(SocketContext);
  const { user } = useContext(UserDataContext);

  const fetchSuggestions = async (value, target) => {
    if (!value?.trim() || value.trim().length < 3) {
      if (target === "pickup") setPickupSuggestion([]);
      else setDestinationSuggestion([]);
      return;
    }

    setIsSearching(true);
    try {
      const url = `${import.meta.env.VITE_BASE_URL}/maps/get-suggestions`;
      const response = await axios.get(url, {
        params: { input: value },
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      if (target === "pickup") {
        setPickupSuggestion(response.data || []);
      } else {
        setDestinationSuggestion(response.data || []);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsSearching(false);
    }
  };

  const scheduleSuggestions = (value, target) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!value?.trim() || value.trim().length < 3) {
      if (target === "pickup") setPickupSuggestion([]);
      else setDestinationSuggestion([]);
      return;
    }
    debounceRef.current = setTimeout(() => {
      fetchSuggestions(value, target);
    }, 300);
  };

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  useEffect(() => {
    if (!initialDestination || initialDestination.trim().length < 3) return;

    let cancelled = false;
    const url = `${import.meta.env.VITE_BASE_URL}/maps/get-suggestions`;

    axios
      .get(url, {
        params: { input: initialDestination },
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((response) => {
        if (!cancelled) {
          setDestinationSuggestion(response.data || []);
        }
      })
      .catch((error) => {
        console.log(error);
      });

    return () => {
      cancelled = true;
    };
  }, [initialDestination]);

  useEffect(() => {
    if (!user?._id) return;

    socket.emit("join", {
      userId: user._id,
      userType: "user",
    });
  }, [user, socket]);

  useEffect(() => {
    const handleRideConfirmed = (confirmedRide) => {
      setVehicleFound(false);
      setWaitingForCaptain(true);
      setRide(confirmedRide);
    };

    const handleRideStarted = (startedRide) => {
      setWaitingForCaptain(false);
      navigate("/riding", { state: { ride: startedRide } });
    };

    socket.on("ride-confirmed", handleRideConfirmed);
    socket.on("ride-started", handleRideStarted);

    return () => {
      socket.off("ride-confirmed", handleRideConfirmed);
      socket.off("ride-started", handleRideStarted);
    };
  }, [socket, navigate]);

  const handlePickupChange = (e) => {
    const value = e.target.value;
    setPickup(value);
    setTripError("");
    scheduleSuggestions(value, "pickup");
  };

  const handleDestinationChange = (e) => {
    const value = e.target.value;
    setDestination(value);
    setTripError("");
    scheduleSuggestions(value, "destination");
  };

  const swapLocations = () => {
    setPickup(destination);
    setDestination(pickup);
  };

  useGSAP(() => {
    if (panelOpen) {
      gsap.to(panelRef.current, {
        height: "15rem",
        opacity: 1,
        duration: 0.35,
        ease: "power2.out",
      });
    } else {
      gsap.to(panelRef.current, {
        height: "0px",
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
      });
    }
  }, [panelOpen]);

  useGSAP(() => {
    gsap.to(vehiclePanelRef.current, {
      y: vehiclePanelOpen ? "0%" : "115%",
      autoAlpha: vehiclePanelOpen ? 1 : 0,
      duration: 0.35,
      ease: vehiclePanelOpen ? "power2.out" : "power2.in",
    });
  }, [vehiclePanelOpen]);

  useGSAP(() => {
    gsap.to(confirmRideRef.current, {
      y: confirmRidePanel ? "0%" : "115%",
      autoAlpha: confirmRidePanel ? 1 : 0,
      duration: 0.35,
      ease: confirmRidePanel ? "power2.out" : "power2.in",
    });
  }, [confirmRidePanel]);

  useGSAP(() => {
    gsap.to(vehicleFoundRef.current, {
      y: vehicleFound ? "0%" : "115%",
      autoAlpha: vehicleFound ? 1 : 0,
      duration: 0.35,
      ease: vehicleFound ? "power2.out" : "power2.in",
    });
  }, [vehicleFound]);

  useGSAP(() => {
    gsap.to(waitingForCaptainRef.current, {
      y: waitingForCaptain ? "0%" : "115%",
      autoAlpha: waitingForCaptain ? 1 : 0,
      duration: 0.35,
      ease: waitingForCaptain ? "power2.out" : "power2.in",
    });
  }, [waitingForCaptain]);

  const findTrip = async () => {
    if (!pickup.trim() || !destination.trim()) {
      setTripError("Please enter both pickup and destination locations.");
      return;
    }

    setTripError("");
    setFindingFare(true);

    try {
      const url = `${import.meta.env.VITE_BASE_URL}/rides/get-fare`;
      const response = await axios.get(url, {
        params: { pickup, destination },
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setFare(response.data || {});
      setVehiclePanelOpen(true);
      setPanelOpen(false);
    } catch (error) {
      console.log(error);
      setTripError(
        error.response?.data?.message ||
          "Could not calculate route fare. Verify both addresses."
      );
    } finally {
      setFindingFare(false);
    }
  };

  const createRide = async () => {
    try {
      const url = `${import.meta.env.VITE_BASE_URL}/rides/create`;
      const response = await axios.post(
        url,
        { pickup, destination, vehicleType },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setRide(response.data);
    } catch (error) {
      console.log(error);
      setVehicleFound(false);
      setTripError(error.response?.data?.message || "Failed to dispatch ride.");
    }
  };

  return (
    <div className="h-screen w-screen relative overflow-hidden bg-stone-200">
      {/* Full-Viewport Live Map */}
      <div className="h-full w-full">
        <LiveTracking />
      </div>

      {/* Floating Top Chrome */}
      <header className="fixed top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
        <Link
          to="/journey-hub"
          className="pointer-events-auto bg-[#0B1220]/90 backdrop-blur-md border border-white/15 rounded-2xl px-3.5 py-2 shadow-xl"
        >
          <BrandLogo theme="dark" size="sm" />
        </Link>

        <div className="pointer-events-auto flex items-center gap-2">
          <Link
            to="/ai-travel"
            className="inline-flex items-center gap-1.5 bg-white/95 hover:bg-orange-50 backdrop-blur-md border border-stone-200 text-slate-800 font-semibold text-xs sm:text-sm px-3.5 py-2 rounded-full shadow-lg transition"
          >
            <i className="ri-sparkling-line text-[#FF5A1F]" />
            <span className="hidden sm:inline">AI Planner</span>
          </Link>

          <Link
            to="/journey-hub"
            className="inline-flex items-center gap-1.5 bg-white/95 hover:bg-stone-100 backdrop-blur-md border border-stone-200 text-slate-700 font-semibold text-xs sm:text-sm px-3.5 py-2 rounded-full shadow-lg transition"
          >
            <i className="ri-layout-grid-line" />
            <span className="hidden sm:inline">Hub</span>
          </Link>

          <Link
            to="/user-logout"
            className="w-9 h-9 rounded-full bg-white/95 hover:bg-red-50 hover:text-red-600 border border-stone-200 text-slate-700 flex items-center justify-center shadow-lg transition"
            title="Sign out"
          >
            <i className="ri-logout-box-r-line text-base" />
          </Link>
        </div>
      </header>

      {/* Floating Route Builder Island */}
      <div className="fixed bottom-0 left-0 right-0 lg:left-6 lg:bottom-6 lg:right-auto lg:w-[440px] z-10 pointer-events-none">
        <div className="pointer-events-auto bg-white/95 backdrop-blur-xl rounded-t-3xl lg:rounded-3xl border border-stone-200/90 shadow-[0_24px_60px_rgba(15,23,42,0.18)] p-5">
          <div className="flex items-center justify-between mb-3.5">
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <span className="h-1.5 w-8 rounded-full bg-[#FF5A1F]" />
                <span className="h-1.5 w-6 rounded-full bg-stone-200" />
                <span className="h-1.5 w-6 rounded-full bg-stone-200" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF5A1F] ml-1.5">
                  Step 1 · Route
                </span>
              </div>
              <h4 className="font-display text-xl font-bold text-slate-900">
                Build your route
              </h4>
            </div>

            {panelOpen ? (
              <button
                type="button"
                onClick={() => setPanelOpen(false)}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-slate-600 flex items-center justify-center transition"
                aria-label="Collapse suggestions"
              >
                <i className="ri-arrow-down-s-line text-lg" />
              </button>
            ) : (
              <Link
                to="/ai-travel"
                className="text-xs font-semibold text-teal-700 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full hover:bg-teal-100 transition"
              >
                Need ideas?
              </Link>
            )}
          </div>

          {tripError ? (
            <div className="mb-3 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2 text-xs font-medium text-red-700">
              {tripError}
            </div>
          ) : null}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              findTrip();
            }}
            className="relative space-y-2.5"
          >
            {/* Dashed vertical connector line */}
            <div className="pointer-events-none absolute left-[18px] top-6 bottom-6 w-px border-l-2 border-dashed border-stone-300 z-10" />

            <div className="relative flex items-center">
              <span className="absolute left-3.5 w-2.5 h-2.5 rounded-full bg-teal-500 ring-4 ring-teal-100 z-10" />
              <input
                onFocus={() => {
                  setPanelOpen(true);
                  setActiveField("pickup");
                }}
                value={pickup}
                onChange={handlePickupChange}
                className="w-full bg-stone-100 focus:bg-white border border-stone-200 focus:border-teal-600 rounded-2xl pl-10 pr-16 py-3 text-sm font-medium text-slate-800 outline-none transition"
                type="text"
                placeholder="Where should we pick you up?"
              />
              {pickup ? (
                <button
                  type="button"
                  onClick={() => setPickup("")}
                  className="absolute right-11 text-slate-400 hover:text-slate-700 px-1"
                  aria-label="Clear pickup"
                >
                  <i className="ri-close-circle-line text-base" />
                </button>
              ) : null}
            </div>

            <button
              type="button"
              onClick={swapLocations}
              title="Swap pickup and destination"
              className="absolute right-2.5 top-[34px] z-20 w-8 h-8 rounded-full bg-white border border-stone-200 shadow-sm hover:border-[#FF5A1F] text-slate-600 flex items-center justify-center transition"
            >
              <i className="ri-arrow-up-down-line text-sm" />
            </button>

            <div className="relative flex items-center">
              <span className="absolute left-3.5 w-2.5 h-2.5 rounded-sm bg-[#FF5A1F] ring-4 ring-orange-100 z-10" />
              <input
                onFocus={() => {
                  setPanelOpen(true);
                  setActiveField("destination");
                }}
                value={destination}
                onChange={handleDestinationChange}
                className="w-full bg-stone-100 focus:bg-white border border-stone-200 focus:border-[#FF5A1F] rounded-2xl pl-10 pr-16 py-3 text-sm font-medium text-slate-800 outline-none transition"
                type="text"
                placeholder="Where are you exploring?"
              />
              {destination ? (
                <button
                  type="button"
                  onClick={() => setDestination("")}
                  className="absolute right-11 text-slate-400 hover:text-slate-700 px-1"
                  aria-label="Clear destination"
                >
                  <i className="ri-close-circle-line text-base" />
                </button>
              ) : null}
            </div>
          </form>

          {/* Expandable Autocomplete Results */}
          <div ref={panelRef} className="h-0 opacity-0 overflow-y-auto mt-2">
            {isSearching ? (
              <div className="py-3 text-center text-xs font-medium text-slate-500">
                Searching places...
              </div>
            ) : null}
            <LocationSearchPanel
              suggestions={
                activeField === "pickup" ? pickupSuggestion : destinationSuggestion
              }
              activeField={activeField}
              setPickup={setPickup}
              setDestination={setDestination}
            />
          </div>

          <button
            type="button"
            disabled={findingFare}
            onClick={findTrip}
            className="w-full mt-3 bg-[#FF5A1F] hover:bg-[#e84c12] disabled:opacity-60 text-white py-3.5 rounded-2xl font-semibold shadow-lg shadow-orange-500/20 transition flex items-center justify-center gap-2"
          >
            <span>{findingFare ? "Calculating Route..." : "Check Ride Options"}</span>
            <i className="ri-arrow-right-line" />
          </button>
        </div>
      </div>

      {/* Vehicle Selection Drawer */}
      <div
        ref={vehiclePanelRef}
        className="fixed bottom-0 left-0 right-0 lg:left-6 lg:bottom-6 lg:right-auto lg:w-[440px] max-h-[85vh] overflow-y-auto z-20 translate-y-[115%] opacity-0 bg-white rounded-t-3xl lg:rounded-3xl border border-stone-200 shadow-2xl p-5"
      >
        <VehiclePanel
          selectVehicleType={setVehicleType}
          setConfirmRidePanel={setConfirmRidePanel}
          setVehiclePanelOpen={setVehiclePanelOpen}
          fare={fare}
        />
      </div>

      {/* Confirm Ride Drawer */}
      <div
        ref={confirmRideRef}
        className="fixed bottom-0 left-0 right-0 lg:left-6 lg:bottom-6 lg:right-auto lg:w-[440px] max-h-[85vh] overflow-y-auto z-20 translate-y-[115%] opacity-0 bg-white rounded-t-3xl lg:rounded-3xl border border-stone-200 shadow-2xl p-5"
      >
        <ConfirmRide
          createRide={createRide}
          pickup={pickup}
          fare={fare}
          vehicleType={vehicleType}
          destination={destination}
          setConfirmRidePanel={setConfirmRidePanel}
          setVehicleFound={setVehicleFound}
        />
      </div>

      {/* Looking for Captain Radar Drawer */}
      <div
        ref={vehicleFoundRef}
        className="fixed bottom-0 left-0 right-0 lg:left-6 lg:bottom-6 lg:right-auto lg:w-[440px] max-h-[85vh] overflow-y-auto z-20 translate-y-[115%] opacity-0 bg-white rounded-t-3xl lg:rounded-3xl border border-stone-200 shadow-2xl p-5"
      >
        <LookingForCaptain
          pickup={pickup}
          fare={fare}
          vehicleType={vehicleType}
          destination={destination}
          setVehicleFound={setVehicleFound}
        />
      </div>

      {/* Captain Assigned Card */}
      <div
        ref={waitingForCaptainRef}
        className="fixed bottom-0 left-0 right-0 lg:left-6 lg:bottom-6 lg:right-auto lg:w-[440px] max-h-[85vh] overflow-y-auto z-20 translate-y-[115%] opacity-0 bg-white rounded-t-3xl lg:rounded-3xl border border-stone-200 shadow-2xl p-5"
      >
        <WaitingForCaptain
          ride={ride}
          setWaitingForCaptain={setWaitingForCaptain}
        />
      </div>
    </div>
  );
};

export default Home;
