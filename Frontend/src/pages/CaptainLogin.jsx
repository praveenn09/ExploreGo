import axios from "axios";
import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CaptainDataContext } from "../context/CaptainContext";

const CaptainLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { setCaptain } = useContext(CaptainDataContext);
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();

    const captainData = {
      email,
      password,
    };

    try {
      const url = `${import.meta.env.VITE_BASE_URL}/captains/login`;
      const response = await axios.post(url, captainData);

      if (response.status === 200) {
        const data = response.data;

        localStorage.setItem("token", data.token);
        setCaptain(data.captain);
        navigate("/captain-home");
      }
    } catch (error) {
      console.log(error.response?.data || error.message);
    }

    setEmail("");
    setPassword("");
  };

  return (
    <div className="min-h-screen flex bg-white">

      {/* Left Image */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=1200"
          alt="Captain"
          className="w-full h-screen object-cover"
        />

        <div className="absolute inset-0 bg-black/40 flex flex-col justify-center px-14 text-white">
          <h1 className="text-5xl font-bold leading-tight">
            Drive.<br />
            Earn.<br />
            Grow.
          </h1>

          <p className="mt-6 text-lg text-gray-200">
            Join thousands of drivers earning every day with Uber.
          </p>
        </div>
      </div>

      {/* Right Form */}
      <div className="w-full lg:w-1/2 flex justify-center items-center px-6 py-10">

        <div className="w-full max-w-md">

          <img
            className="w-28 mb-10"
            src="https://www.freepnglogos.com/uploads/black-uber-logo-png-6.png"
            alt="Uber Logo"
          />

          <h2 className="text-3xl font-bold mb-2">
            Captain Login
          </h2>

          <p className="text-gray-500 mb-8">
            Welcome back! Please login to continue.
          </p>

          <form onSubmit={submitHandler}>

            <label className="font-medium">
              Email
            </label>

            <input
              type="email"
              placeholder="email@example.com"
              className="w-full mt-2 mb-6 px-4 py-3 rounded-lg border bg-gray-100 outline-none focus:ring-2 focus:ring-black"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label className="font-medium">
              Password
            </label>

            <input
              type="password"
              placeholder="Password"
              className="w-full mt-2 mb-8 px-4 py-3 rounded-lg border bg-gray-100 outline-none focus:ring-2 focus:ring-black"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
            >
              Login
            </button>

          </form>

          <p className="text-center mt-6">
            Join a fleet?
            <Link
              to="/captain-signup"
              className="text-blue-600 font-semibold ml-1 hover:underline"
            >
              Register as Captain
            </Link>
          </p>

          <Link
            to="/login"
            className="mt-6 flex justify-center items-center w-full bg-[#d5622d] hover:bg-[#b44f20] transition text-white font-semibold py-3 rounded-lg"
          >
            Sign in as User
          </Link>

        </div>

      </div>

    </div>
  );
};

export default CaptainLogin;