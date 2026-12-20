import axios from "axios";
import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserDataContext } from "../context/UserContext";
import BrandLogo from "../components/BrandLogo";

const UserLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { setUser } = useContext(UserDataContext);

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const url = `${import.meta.env.VITE_BASE_URL}/users/login`;
      const response = await axios.post(url, { email, password });

      if (response.status === 200) {
        const data = response.data;
        localStorage.setItem("token", data.token);
        setUser(data.user);
        setEmail("");
        setPassword("");
        navigate("/journey-hub");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.messgae ||
          "Invalid email or password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col lg:flex-row">
      {/* Left Brand Rail */}
      <div className="lg:w-[44%] bg-[#0B1220] text-white p-8 lg:p-14 flex flex-col justify-between relative overflow-hidden">
        <div
          className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, #FF5A1F 0%, transparent 70%)" }}
        />
        <div className="relative z-10 flex items-center justify-between">
          <Link to="/">
            <BrandLogo theme="dark" size="md" />
          </Link>
          <Link
            to="/captain-login"
            className="lg:hidden text-xs font-semibold px-3 py-1.5 rounded-full bg-white/10 text-teal-300"
          >
            Captain Login
          </Link>
        </div>

        <div className="relative z-10 my-10 lg:my-0 space-y-5">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-teal-300 bg-teal-500/10 border border-teal-400/20 px-3 py-1 rounded-full">
            Traveler Access
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            One account for{" "}
            <span className="text-[#FF6B2C]">rides</span> and{" "}
            <span className="text-teal-300">city discovery</span>.
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-md leading-relaxed">
            Sign in to jump between instant trip dispatch and ExploreGo AI recommendations.
          </p>
        </div>

        <div className="relative z-10 hidden lg:flex items-center gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <i className="ri-map-pin-2-line text-[#FF6B2C]" /> Live GPS pickup
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <i className="ri-sparkling-line text-teal-300" /> AI Travel Assistant
          </span>
        </div>
      </div>

      {/* Right Auth Card */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md bg-white rounded-3xl border border-stone-200/80 shadow-xl shadow-slate-900/5 p-7 sm:p-9">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Welcome back
          </h2>
          <p className="text-slate-500 text-sm mt-1 mb-6">
            Sign in to open your ExploreGo Journey Hub.
          </p>

          {error ? (
            <div className="mb-5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          ) : null}

          <form onSubmit={submitHandler} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Email Address
              </label>
              <input
                className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-stone-50 focus:bg-white outline-none focus:ring-2 focus:ring-[#FF5A1F]/40 focus:border-[#FF5A1F] transition"
                type="email"
                placeholder="you@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Password
              </label>
              <input
                className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-stone-50 focus:bg-white outline-none focus:ring-2 focus:ring-[#FF5A1F]/40 focus:border-[#FF5A1F] transition"
                type="password"
                placeholder="Enter your password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              disabled={loading}
              className="w-full bg-[#FF5A1F] hover:bg-[#e84c12] disabled:opacity-60 transition text-white font-semibold rounded-xl py-3.5 shadow-md shadow-orange-500/20"
            >
              {loading ? "Signing in..." : "Sign in to ExploreGo"}
            </button>
          </form>

          <p className="text-center text-sm text-slate-600 mt-6">
            New to ExploreGo?
            <Link
              to="/signup"
              className="text-[#FF5A1F] font-semibold ml-1.5 hover:underline"
            >
              Create account
            </Link>
          </p>

          <div className="mt-6 pt-5 border-t border-stone-100">
            <Link
              to="/captain-login"
              className="flex justify-center items-center gap-2 w-full bg-slate-900 hover:bg-slate-800 transition text-white font-semibold py-3 rounded-xl text-sm"
            >
              <i className="ri-steering-2-line text-teal-400" />
              <span>Switch to Captain Sign In</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;
