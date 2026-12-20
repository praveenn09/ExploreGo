import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { UserDataContext } from "../context/UserContext";
import BrandLogo from "../components/BrandLogo";

const UserSignup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { setUser } = useContext(UserDataContext);

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const newUser = {
      fullname: {
        firstname: firstName.trim(),
        ...(lastName.trim() ? { lastname: lastName.trim() } : {}),
      },
      email: email.trim(),
      password,
    };

    try {
      const url = `${import.meta.env.VITE_BASE_URL}/users/register`;
      const response = await axios.post(url, newUser);

      if (response.status === 201) {
        const data = response.data;
        setUser(data.user);
        localStorage.setItem("token", data.token);
        setEmail("");
        setPassword("");
        setFirstName("");
        setLastName("");
        navigate("/journey-hub");
      }
    } catch (err) {
      const firstValidationMsg = err.response?.data?.errors?.[0]?.msg;
      setError(
        firstValidationMsg ||
          err.response?.data?.message ||
          "Could not create account. Check your details and try again."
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
          className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, #14B8A6 0%, transparent 70%)" }}
        />
        <div className="relative z-10">
          <Link to="/">
            <BrandLogo theme="dark" size="md" />
          </Link>
        </div>

        <div className="relative z-10 my-10 lg:my-0 space-y-5">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-orange-300 bg-orange-500/10 border border-orange-400/20 px-3 py-1 rounded-full">
            Create Explorer Profile
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Plan spots with AI.{" "}
            <span className="text-[#FF6B2C]">Ride there in minutes.</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-md leading-relaxed">
            Your ExploreGo account unlocks live vehicle dispatch, route fare estimates,
            and personalized travel discovery.
          </p>
        </div>

        <p className="relative z-10 hidden lg:block text-xs text-slate-400">
          Fast onboarding · Protected rides · AI travel chat included
        </p>
      </div>

      {/* Right Form Card */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md bg-white rounded-3xl border border-stone-200/80 shadow-xl shadow-slate-900/5 p-7 sm:p-9">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Create your account
          </h2>
          <p className="text-slate-500 text-sm mt-1 mb-6">
            Get started with ExploreGo in under a minute.
          </p>

          {error ? (
            <div className="mb-5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          ) : null}

          <form onSubmit={submitHandler} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Full Name
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  className="w-full bg-stone-50 focus:bg-white border border-stone-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#FF5A1F]/40 focus:border-[#FF5A1F] transition"
                  type="text"
                  placeholder="First name"
                  minLength={3}
                  value={firstName}
                  required
                  onChange={(e) => setFirstName(e.target.value)}
                />
                <input
                  className="w-full bg-stone-50 focus:bg-white border border-stone-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#FF5A1F]/40 focus:border-[#FF5A1F] transition"
                  type="text"
                  placeholder="Last name (optional)"
                  minLength={3}
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Email Address
              </label>
              <input
                className="w-full bg-stone-50 focus:bg-white border border-stone-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#FF5A1F]/40 focus:border-[#FF5A1F] transition"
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
                className="w-full bg-stone-50 focus:bg-white border border-stone-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#FF5A1F]/40 focus:border-[#FF5A1F] transition"
                type="password"
                placeholder="Minimum 6 characters"
                minLength={6}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              disabled={loading}
              className="w-full bg-[#FF5A1F] hover:bg-[#e84c12] disabled:opacity-60 transition text-white font-semibold rounded-xl py-3.5 shadow-md shadow-orange-500/20"
            >
              {loading ? "Creating account..." : "Create ExploreGo Account"}
            </button>
          </form>

          <p className="text-center text-sm text-slate-600 mt-6">
            Already have an account?
            <Link
              to="/login"
              className="text-[#FF5A1F] font-semibold ml-1.5 hover:underline"
            >
              Sign in
            </Link>
          </p>

          <p className="text-[11px] text-slate-400 text-center mt-5 leading-relaxed">
            By creating an account, you agree to ExploreGo&apos;s Terms of Service and
            Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserSignup;
