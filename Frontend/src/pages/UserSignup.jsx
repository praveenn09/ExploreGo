import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { UserDataContext } from "../context/UserContext";

const UserSignup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const navigate = useNavigate();

  const { setUser } = useContext(UserDataContext);

  const submitHandler = async (e) => {
    e.preventDefault();

    const newUser = {
      fullname: {
        firstname: firstName,
        lastname: lastName,
      },
      email,
      password,
    };

    const url = `${import.meta.env.VITE_BASE_URL}/users/register`;

    const response = await axios.post(url, newUser);

    if (response.status === 201) {
      const data = response.data;

      setUser(data.user);
      localStorage.setItem("token", data.token);
      navigate("/home");
    }

    setEmail("");
    setPassword("");
    setFirstName("");
    setLastName("");
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left Image */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1200"
          alt="Signup"
          className="w-full h-screen object-cover"
        />

        <div className="absolute inset-0 bg-black/40 flex flex-col justify-center px-14 text-white">
          <h1 className="text-5xl font-bold leading-tight">
            Join.<br />
            Ride.<br />
            Explore.
          </h1>

          <p className="mt-6 text-lg text-gray-200">
            Create your Uber account and enjoy safe, fast and reliable rides.
          </p>
        </div>
      </div>

      {/* Right Form */}
      <div className="w-full lg:w-1/2 flex justify-center items-center px-6 py-10">
        <div className="w-full max-w-md">
          <img
            className="w-28 mb-8"
            src="https://www.freepnglogos.com/uploads/black-uber-logo-png-6.png"
            alt="Uber Logo"
          />

          <h2 className="text-3xl font-bold mb-2">
            Create Your Account
          </h2>

          <p className="text-gray-500 mb-8">
            Sign up to start riding with Uber.
          </p>

          <form onSubmit={submitHandler}>
            <label className="font-medium">Full Name</label>

            <div className="flex flex-col sm:flex-row gap-4 mt-2 mb-6">
              <input
                className="w-full bg-gray-100 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                type="text"
                placeholder="First Name"
                value={firstName}
                required
                onChange={(e) => setFirstName(e.target.value)}
              />

              <input
                className="w-full bg-gray-100 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                type="text"
                placeholder="Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>

            <label className="font-medium">Email</label>

            <input
              className="w-full mt-2 mb-6 bg-gray-100 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black"
              type="email"
              placeholder="email@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label className="font-medium">Password</label>

            <input
              className="w-full mt-2 mb-8 bg-gray-100 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black"
              type="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button className="w-full bg-black hover:bg-gray-800 transition text-white font-semibold rounded-lg py-3">
              Create Account
            </button>
          </form>

          <p className="text-center mt-6">
            Already have an account?
            <Link
              to="/login"
              className="text-blue-600 font-semibold ml-1 hover:underline"
            >
              Login Here
            </Link>
          </p>

          <p className="text-xs text-gray-500 text-center mt-6 leading-5">
            By proceeding, you consent to receive calls, WhatsApp, or SMS
            messages, including by automated means, from our platform at the
            number provided. You also agree to our Terms of Service and
            acknowledge our Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserSignup;