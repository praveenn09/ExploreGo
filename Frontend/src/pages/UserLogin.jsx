import axios from "axios";
import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserDataContext } from "../context/UserContext";

const UserLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const { setUser } = useContext(UserDataContext);

  const submitHandler = async (e) => {
    e.preventDefault();

    const url = `${import.meta.env.VITE_BASE_URL}/users/login`;

    const userData = {
      email,
      password,
    };

    const response = await axios.post(url, userData);

    if (response.status === 200) {
      const data = response.data;

      localStorage.setItem("token", data.token);
      setUser(data.user);
      navigate("/home");
    }

    setEmail("");
    setPassword("");
  };

  return (
    <div className="min-h-screen flex bg-white">

      {/* Left Image */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1200"
          alt="User Login"
          className="w-full h-screen object-cover"
        />

        <div className="absolute inset-0 bg-black/40 flex flex-col justify-center px-14 text-white">
          <h1 className="text-5xl font-bold leading-tight">
            Ride.<br />
            Explore.<br />
            Anywhere.
          </h1>

          <p className="mt-6 text-lg text-gray-200">
            Book rides instantly and travel safely with Uber.
          </p>
        </div>
      </div>

      {/* Right Form */}
      <div className="w-full lg:w-1/2  flex justify-center items-center px-6 py-10">

        <div className="w-full max-w-md">

          <img
            className="w-28 mb-10"
            src="https://www.freepnglogos.com/uploads/black-uber-logo-png-6.png"
            alt="Uber Logo"
          />

          <h2 className="text-3xl font-bold mb-2">
            User Login
          </h2>

          <p className="text-gray-500 mb-8">
            Welcome back! Login to continue your journey.
          </p>

          <form onSubmit={submitHandler}>

            <label className="font-medium">
              Email
            </label>

            <input
              className="w-full mt-2 mb-6 px-4 py-3 rounded-lg border bg-gray-100 outline-none focus:ring-2 focus:ring-black"
              type="email"
              placeholder="email@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label className="font-medium">
              Password
            </label>

            <input
              className="w-full mt-2 mb-8 px-4 py-3 rounded-lg border bg-gray-100 outline-none focus:ring-2 focus:ring-black"
              type="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button className="w-full bg-black hover:bg-gray-800 transition text-white font-semibold rounded-lg py-3">
              Login
            </button>

          </form>

          <p className="text-center mt-6">
            New Here?
            <Link
              to="/signup"
              className="text-blue-600 font-semibold ml-1 hover:underline"
            >
              Create New Account
            </Link>
          </p>

          <Link
            to="/captain-login"
            className="mt-6 flex justify-center items-center w-full bg-green-500 hover:bg-green-600 transition text-white font-semibold py-3 rounded-lg"
          >
            Sign in as Captain
          </Link>

        </div>

      </div>

    </div>
  );

  
};

export default UserLogin;