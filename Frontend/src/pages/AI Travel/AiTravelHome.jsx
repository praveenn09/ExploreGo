import { useState, useContext } from "react";
import {
  FaMapMarkerAlt,
  FaSearch,
  FaLocationArrow,
  FaUmbrellaBeach,
  FaCoffee,
  FaUtensils,
  FaTree,
  FaShoppingBag,
  FaPlaceOfWorship,
  FaArrowLeft,
  FaComments,
  FaTimes,
} from "react-icons/fa";
import { UserDataContext } from "../../context/UserContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import BrandLogo from "../../components/BrandLogo";
import { ProfileAvatar } from "../../components/VehicleIllustration";

const POPULAR_CITIES = ["Jaipur", "Goa", "Manali", "Bengaluru", "Varanasi"];
const CHAT_PROMPTS = [
  "Best hidden gems & cafes",
  "1-day weekend itinerary",
  "Budget-friendly local food",
];

const AiTravelHome = () => {
  const navigate = useNavigate();
  const { user } = useContext(UserDataContext);
  const [radius, setRadius] = useState(20);
  const [city, setCity] = useState("");
  const [travelMode, setTravelMode] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [isExploring, setIsExploring] = useState(false);
  const [formError, setFormError] = useState("");

  // Chat state
  const [chatOpen, setChatOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [sendingChat, setSendingChat] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hi! I'm ExploreGo AI. Ask me anything about destinations, cafes, itineraries, or travel tips.",
    },
  ]);

  const sendMessage = async (e, presetText) => {
    if (e) e.preventDefault();
    const content = (presetText ?? message).trim();
    if (!content || sendingChat) return;

    setMessages((prev) => [...prev, { sender: "user", text: content }]);
    if (!presetText) setMessage("");
    setSendingChat(true);

    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/ai-travel/chat`,
        { message: content },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: response.data.response },
      ]);
    } catch (err) {
      console.log(err);
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "Something went wrong. Please try again." },
      ]);
    } finally {
      setSendingChat(false);
    }
  };

  const categories = [
    "Tourist",
    "Cafe",
    "Restaurant",
    "Park",
    "Shopping",
    "Temple",
    "Hidden Gems",
  ];

  const travelModes = ["Solo", "Family", "Adventure", "Romantic", "Budget"];

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setFormError("Geolocation is not supported by your browser.");
      return;
    }

    setFormError("");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setCity(`Near ${latitude.toFixed(3)}, ${longitude.toFixed(3)}`);
      },
      () => {
        setFormError("Unable to access location. Please type your city manually.");
      }
    );
  };

  const handleExplore = async () => {
    if (!city.trim()) {
      setFormError("Please enter a city or destination area to explore.");
      return;
    }

    setFormError("");
    setIsExploring(true);

    const payload = {
      city: city.trim(),
      radius,
      travelMode: travelMode || "General",
      categories: selectedCategories.length ? selectedCategories : ["Tourist"],
    };

    try {
      const token = localStorage.getItem("token");
      const url = `${import.meta.env.VITE_BASE_URL}/ai-travel/suggestions`;

      const response = await axios.post(url, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      setCity("");
      setRadius(20);
      setTravelMode("");
      setSelectedCategories([]);

      navigate("/place-details", {
        state: {
          suggestions: response.data.suggestions,
          city: payload.city,
        },
      });
    } catch (error) {
      console.error("Error fetching AI suggestions:", error);
      setFormError(
        error.response?.data?.message || "Failed to fetch AI suggestions."
      );
    } finally {
      setIsExploring(false);
    }
  };

  const firstName = user?.fullname?.firstname || "Explorer";
  const lastName = user?.fullname?.lastname || "";

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-stone-200 px-5 py-3.5">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/journey-hub")}
              className="w-10 h-10 rounded-full bg-stone-100 hover:bg-[#FF5A1F] hover:text-white transition flex items-center justify-center"
              aria-label="Back to hub"
            >
              <FaArrowLeft />
            </button>
            <BrandLogo theme="light" size="md" badge="AI PLANNER" />
          </div>

          <div className="flex items-center gap-2.5">
            <div className="hidden sm:flex items-center gap-2 bg-stone-100 rounded-full pl-1.5 pr-3.5 py-1">
              <ProfileAvatar
                name={firstName}
                accent="orange"
                className="w-7 h-7 text-xs rounded-full"
              />
              <span className="text-sm font-semibold text-slate-700 capitalize">
                {firstName} {lastName}
              </span>
            </div>
            <FaMapMarkerAlt className="text-[#FF5A1F] text-xl sm:hidden" />
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-5xl mx-auto p-5 sm:p-8 space-y-6 pb-24">
        <div className="rounded-3xl bg-[#0B1220] text-white p-6 sm:p-8 relative overflow-hidden">
          <div
            className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-30 blur-3xl"
            style={{ background: "radial-gradient(circle, #FF5A1F 0%, transparent 70%)" }}
          />
          <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-teal-300 bg-teal-500/15 border border-teal-400/25 px-3 py-1 rounded-full">
            ExploreGo AI Discovery
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-3">
            Curate your next local adventure
          </h2>
          <p className="text-slate-300 mt-2 max-w-2xl text-sm sm:text-base">
            Pick a city, search radius, and vibe. ExploreGo AI builds custom spot
            recommendations that you can ride straight to in one tap.
          </p>
        </div>

        {formError ? (
          <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-medium text-red-700">
            {formError}
          </div>
        ) : null}

        {/* Search City */}
        <section className="bg-white rounded-3xl border border-stone-200/80 shadow-sm p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="font-display font-bold text-lg text-slate-900">
              Destination City
            </label>
            <button
              type="button"
              onClick={handleUseCurrentLocation}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#FF5A1F] hover:text-[#d9440e] font-semibold transition"
            >
              <FaLocationArrow className="text-xs" />
              <span>Use Current Coordinates</span>
            </button>
          </div>

          <div className="mt-3 flex items-center bg-stone-100 focus-within:bg-white focus-within:ring-2 focus-within:ring-[#FF5A1F]/40 border border-stone-200 rounded-2xl px-4 transition">
            <FaSearch className="text-slate-400" />
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. Jaipur, Bengaluru, New Delhi..."
              className="w-full bg-transparent p-3.5 outline-none text-sm sm:text-base"
            />
          </div>

          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-400">Quick picks:</span>
            {POPULAR_CITIES.map((preset) => (
              <button
                type="button"
                key={preset}
                onClick={() => setCity(preset)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition ${
                  city === preset
                    ? "bg-[#0B1220] text-white border-[#0B1220]"
                    : "bg-stone-50 text-slate-600 border-stone-200 hover:border-orange-300"
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        </section>

        {/* Radius */}
        <section className="bg-white rounded-3xl border border-stone-200/80 shadow-sm p-6">
          <h3 className="font-display font-bold text-lg text-slate-900 mb-4">
            Search Radius
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {[10, 20, 30, 40, 50, 100].map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => setRadius(item)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition ${
                  radius === item
                    ? "bg-[#0B1220] text-white shadow-md"
                    : "bg-stone-100 text-slate-700 hover:bg-stone-200"
                }`}
              >
                {item} km
              </button>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section className="bg-white rounded-3xl border border-stone-200/80 shadow-sm p-6">
          <h3 className="font-display font-bold text-lg text-slate-900 mb-4">
            Places &amp; Vibes
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {categories.map((category) => {
              const selected = selectedCategories.includes(category);
              return (
                <button
                  type="button"
                  key={category}
                  onClick={() => toggleCategory(category)}
                  className={`rounded-2xl p-4 transition border text-center ${
                    selected
                      ? "bg-[#FF5A1F] text-white border-[#FF5A1F] shadow-lg shadow-orange-500/20"
                      : "bg-stone-50 text-slate-700 border-stone-200 hover:border-orange-300 hover:bg-orange-50/60"
                  }`}
                >
                  <div className="text-2xl flex justify-center mb-2">
                    {category === "Tourist" && <FaUmbrellaBeach />}
                    {category === "Cafe" && <FaCoffee />}
                    {category === "Restaurant" && <FaUtensils />}
                    {category === "Park" && <FaTree />}
                    {category === "Shopping" && <FaShoppingBag />}
                    {category === "Temple" && <FaPlaceOfWorship />}
                    {category === "Hidden Gems" && <i className="ri-sparkling-2-line" />}
                  </div>
                  <p className="text-sm font-semibold">{category}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Travel Style */}
        <section className="bg-white rounded-3xl border border-stone-200/80 shadow-sm p-6">
          <h3 className="font-display font-bold text-lg text-slate-900 mb-4">
            Travel Style
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {travelModes.map((mode) => (
              <button
                type="button"
                key={mode}
                onClick={() => setTravelMode(mode)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition ${
                  travelMode === mode
                    ? "bg-teal-600 text-white shadow-md shadow-teal-600/20"
                    : "bg-stone-100 text-slate-700 hover:bg-stone-200"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </section>

        {/* Explore CTA */}
        <button
          type="button"
          disabled={isExploring}
          onClick={handleExplore}
          className="w-full bg-[#FF5A1F] hover:bg-[#e84c12] disabled:opacity-70 text-white py-4 rounded-2xl text-lg font-display font-bold shadow-xl shadow-orange-500/25 transition flex items-center justify-center gap-3"
        >
          {isExploring ? (
            <>
              <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              <span>Curating Spots with ExploreGo AI...</span>
            </>
          ) : (
            <>
              <i className="ri-sparkling-line text-xl" />
              <span>Generate AI Recommendations</span>
            </>
          )}
        </button>
      </main>

      {/* AI Chat Floating Button */}
      <button
        type="button"
        onClick={() => setChatOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-2xl bg-[#0B1220] hover:bg-slate-800 text-white shadow-2xl border border-white/15 hover:scale-105 transition z-40 flex items-center justify-center"
        aria-label="Open ExploreGo AI Chat"
      >
        <FaComments className="text-xl text-[#FF6B2C]" />
      </button>

      {/* AI Chat Window */}
      {chatOpen && (
        <div className="fixed bottom-6 right-6 left-6 sm:left-auto sm:w-96 h-[530px] bg-white rounded-3xl border border-stone-200 shadow-2xl flex flex-col overflow-hidden z-50">
          <div className="bg-[#0B1220] text-white px-4 py-3.5 flex justify-between items-center">
            <BrandLogo theme="dark" size="sm" badge="AI" />
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
              aria-label="Close AI chat"
            >
              <FaTimes />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F7F5F0]">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`max-w-[84%] p-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                  msg.sender === "user"
                    ? "bg-[#FF5A1F] text-white ml-auto rounded-br-sm"
                    : "bg-white border border-stone-200 text-slate-800 rounded-bl-sm"
                }`}
              >
                {msg.text}
              </div>
            ))}
            {sendingChat ? (
              <div className="max-w-[65%] p-3 rounded-2xl rounded-bl-sm bg-white border border-stone-200 text-xs font-medium text-slate-500">
                ExploreGo AI is thinking...
              </div>
            ) : null}
          </div>

          {/* Starter Prompt Chips */}
          <div className="px-3 pt-2 bg-white border-t border-stone-100 flex gap-1.5 overflow-x-auto">
            {CHAT_PROMPTS.map((prompt) => (
              <button
                type="button"
                key={prompt}
                onClick={() => sendMessage(null, prompt)}
                className="shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-stone-100 hover:bg-orange-50 hover:text-[#FF5A1F] text-slate-600 transition"
              >
                {prompt}
              </button>
            ))}
          </div>

          <form onSubmit={sendMessage} className="bg-white p-3 flex gap-2">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about destinations, food..."
              className="flex-1 border border-stone-200 bg-stone-50 focus:bg-white rounded-xl px-3.5 py-2 text-sm outline-none focus:border-[#FF5A1F]"
            />
            <button
              type="submit"
              disabled={sendingChat}
              className="bg-[#FF5A1F] hover:bg-[#e84c12] disabled:opacity-60 text-white text-sm font-semibold px-4 rounded-xl transition"
            >
              {sendingChat ? "..." : "Send"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default AiTravelHome;
