import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CaptainDataContext } from "../context/CaptainContext";
import axios from "axios";
import BrandLogo from "../components/BrandLogo";

const CaptainSignup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [vehicleColor, setVehicleColor] = useState("");
  const [vehiclePlate, setVehiclePlate] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [vehicleCapacity, setVehicleCapacity] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { setCaptain } = useContext(CaptainDataContext);
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const newCaptainData = {
      fullname: {
        firstname: firstName.trim(),
        ...(lastName.trim() ? { lastname: lastName.trim() } : {}),
      },
      email: email.trim(),
      password,
      vehicle: {
        color: vehicleColor.trim(),
        plate: vehiclePlate.trim(),
        capacity: Number(vehicleCapacity),
        vehicleType,
      },
    };

    try {
      const url = `${import.meta.env.VITE_BASE_URL}/captains/register`;
      const response = await axios.post(url, newCaptainData);

      if (response.status === 201) {
        const data = response.data;
        setCaptain(data.captain);
        localStorage.setItem("token", data.token);
        setEmail("");
        setPassword("");
        setFirstName("");
        setLastName("");
        setVehicleColor("");
        setVehiclePlate("");
        setVehicleType("");
        setVehicleCapacity("");
        navigate("/captain-home");
      }
    } catch (err) {
      const firstValidationMsg = err.response?.data?.errors?.[0]?.msg;
      setError(
        firstValidationMsg ||
          err.response?.data?.message ||
          "Could not register captain. Check your vehicle details."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col lg:flex-row">
      {/* Left Captain Brand Rail */}
      <div className="lg:w-[40%] bg-[#071B1E] text-white p-8 lg:p-12 flex flex-col justify-between relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, #14B8A6 0%, transparent 70%)" }}
        />

        <div className="relative z-10">
          <Link to="/">
            <BrandLogo theme="dark" size="md" badge="CAPTAIN" />
          </Link>
        </div>

        <div className="relative z-10 my-8 lg:my-0 space-y-5">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-teal-300 bg-teal-500/15 border border-teal-400/25 px-3 py-1 rounded-full">
            Fleet Onboarding
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
            Register your vehicle &amp; start{" "}
            <span className="text-teal-300">accepting trips</span>.
          </h1>
          <p className="text-slate-300 text-sm leading-relaxed">
            Sedans, Motorcycles, and City Tuks are all welcome on the ExploreGo fleet.
          </p>
        </div>

        <p className="relative z-10 hidden lg:block text-xs text-slate-400">
          ExploreGo Captain Network · Instant dispatch notifications
        </p>
      </div>

      {/* Right Signup Card */}
      <div className="flex-1 flex items-center justify-center p-5 sm:p-8">
        <div className="w-full max-w-xl bg-white rounded-3xl border border-stone-200/80 shadow-xl shadow-slate-900/5 p-6 sm:p-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Captain Registration
          </h2>
          <p className="text-slate-500 text-sm mt-1 mb-5">
            Enter your driver profile and vehicle details.
          </p>

          {error ? (
            <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          ) : null}

          <form onSubmit={submitHandler} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Captain Name
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  className="w-full bg-stone-50 focus:bg-white border border-stone-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-600 transition"
                  type="text"
                  placeholder="First name"
                  minLength={3}
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
                <input
                  className="w-full bg-stone-50 focus:bg-white border border-stone-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-600 transition"
                  type="text"
                  placeholder="Last name (optional)"
                  minLength={3}
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Email
                </label>
                <input
                  className="w-full bg-stone-50 focus:bg-white border border-stone-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-600 transition"
                  type="email"
                  placeholder="captain@example.com"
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
                  className="w-full bg-stone-50 focus:bg-white border border-stone-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-600 transition"
                  type="password"
                  placeholder="Min 6 characters"
                  minLength={6}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="pt-2 border-t border-stone-100">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Vehicle Information
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Vehicle Color
                  </label>
                  <input
                    className="w-full bg-stone-50 focus:bg-white border border-stone-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-600 transition"
                    type="text"
                    placeholder="e.g. Pearl White"
                    minLength={3}
                    required
                    value={vehicleColor}
                    onChange={(e) => setVehicleColor(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Plate Number
                  </label>
                  <input
                    className="w-full bg-stone-50 focus:bg-white border border-stone-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-600 transition uppercase"
                    type="text"
                    placeholder="HR26AB1234"
                    minLength={3}
                    required
                    value={vehiclePlate}
                    onChange={(e) => setVehiclePlate(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Vehicle Category
                  </label>
                  <select
                    className="w-full bg-stone-50 focus:bg-white border border-stone-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-600 transition"
                    required
                    value={vehicleType}
                    onChange={(e) => setVehicleType(e.target.value)}
                  >
                    <option value="">Select Category</option>
                    <option value="car">Explore Sedan (Car)</option>
                    <option value="motorcycle">Swift Moto (Motorcycle)</option>
                    <option value="auto">City Tuk (Auto)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Passenger Capacity
                  </label>
                  <input
                    className="w-full bg-stone-50 focus:bg-white border border-stone-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-600 transition"
                    type="number"
                    placeholder="4"
                    min="1"
                    max="10"
                    required
                    value={vehicleCapacity}
                    onChange={(e) => setVehicleCapacity(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <button
              disabled={loading}
              className="w-full bg-teal-600 hover:bg-teal-700 disabled:opacity-60 transition text-white font-semibold rounded-xl py-3.5 shadow-md shadow-teal-600/20"
            >
              {loading ? "Registering..." : "Create Captain Account"}
            </button>

            <p className="text-center text-sm text-slate-600 pt-1">
              Already registered?
              <Link
                to="/captain-login"
                className="text-teal-700 font-semibold ml-1.5 hover:underline"
              >
                Captain Sign In
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CaptainSignup;
