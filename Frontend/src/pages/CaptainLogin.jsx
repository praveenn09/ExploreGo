import axios from "axios";
import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CaptainDataContext } from "../context/CaptainContext";
import BrandLogo from "../components/BrandLogo";

const CaptainLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { setCaptain } = useContext(CaptainDataContext);
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const url = `${import.meta.env.VITE_BASE_URL}/captains/login`;
      const response = await axios.post(url, { email, password });

      if (response.status === 200) {
        const data = response.data;
        localStorage.setItem("token", data.token);
        setCaptain(data.captain);
        setEmail("");
        setPassword("");
        navigate("/captain-home");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid email or password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col lg:flex-row">
      {/* Left Captain Command Rail */}
      <div className="lg:w-[44%] bg-[#071B1E] text-white p-8 lg:p-14 flex flex-col justify-between relative overflow-hidden">
        <div
          className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, #14B8A6 0%, transparent 70%)" }}
        />

        <div className="relative z-10 flex items-center justify-between">
          <Link to="/">
            <BrandLogo theme="dark" size="md" badge="CAPTAIN" />
          </Link>
          <Link
            to="/login"
            className="lg:hidden text-xs font-semibold px-3 py-1.5 rounded-full bg-white/10 text-orange-300"
          >
            Traveler Login
          </Link>
        </div>

        <div className="relative z-10 my-10 lg:my-0 space-y-5">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-teal-300 bg-teal-500/15 border border-teal-400/25 px-3 py-1 rounded-full">
            Driver Console
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Drive on your{" "}
            <span className="text-teal-300">own rhythm</span> with ExploreGo.
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-md leading-relaxed">
            Receive real-time nearby ride dispatches, verify riders via OTP, and track
            your trips from one sleek command dashboard.
          </p>
        </div>

        <div className="relative z-10 hidden lg:flex items-center gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <i className="ri-radar-line text-teal-300" /> Instant ride alerts
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <i className="ri-shield-keyhole-line text-[#FF6B2C]" /> OTP trip verification
          </span>
        </div>
      </div>

      {/* Right Login Card */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md bg-white rounded-3xl border border-stone-200/80 shadow-xl shadow-slate-900/5 p-7 sm:p-9">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Captain Sign In
          </h2>
          <p className="text-slate-500 text-sm mt-1 mb-6">
            Access your live dispatch &amp; active trips.
          </p>

          {error ? (
            <div className="mb-5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          ) : null}

          <form onSubmit={submitHandler} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Captain Email
              </label>
              <input
                type="email"
                placeholder="captain@example.com"
                className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-stone-50 focus:bg-white outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-600 transition"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-stone-50 focus:bg-white outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-600 transition"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              disabled={loading}
              className="w-full bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white py-3.5 rounded-xl font-semibold transition shadow-md shadow-teal-600/20"
            >
              {loading ? "Signing in..." : "Enter Captain Console"}
            </button>
          </form>

          <p className="text-center text-sm text-slate-600 mt-6">
            Want to drive with ExploreGo?
            <Link
              to="/captain-signup"
              className="text-teal-700 font-semibold ml-1.5 hover:underline"
            >
              Register as Captain
            </Link>
          </p>

          <div className="mt-6 pt-5 border-t border-stone-100">
            <Link
              to="/login"
              className="flex justify-center items-center gap-2 w-full bg-[#FF5A1F] hover:bg-[#e84c12] transition text-white font-semibold py-3 rounded-xl text-sm"
            >
              <i className="ri-compass-3-line" />
              <span>Switch to Traveler Sign In</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaptainLogin;
