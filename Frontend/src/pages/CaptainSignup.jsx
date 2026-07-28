import React, { useState, useContext,useEffect } from "react";
import { Link } from "react-router-dom";
import { CaptainDataContext } from "../context/CaptainContext";
import axios from 'axios';
import { useNavigate } from "react-router-dom";

const CaptainSignup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [vehicleColor, setVehicleColor] = useState("");
  const [vehiclePlate, setVehiclePlate] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [vehicleCapacity, setVehicleCapacity] = useState("");

  const { captain, setCaptain } = useContext(CaptainDataContext);

  const navigate=useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();

       

    const newCaptainData = {
      fullname: {
        firstname:firstName,
        lastname:lastName,
      },
      email,
      password,
      vehicle: {
        color: vehicleColor,
        plate: vehiclePlate,
        capacity: Number(vehicleCapacity),
        vehicleType:vehicleType
        
      },
    };

     try {
        const url = `${import.meta.env.VITE_BASE_URL}/captains/register`;

        const response = await axios.post(url, newCaptainData);

        if (response.status === 201) {

            const data = response.data;

            setCaptain(data.captain);

            localStorage.setItem("token", data.token);

            navigate("/captain-home");
        }

    } catch (error) {
        console.log(error.response?.data || error.message);
    }


    setEmail("");
    setPassword("");
    setFirstName("");
    setLastName("");
    setVehicleColor("");
    setVehiclePlate("");
    setVehicleType("");
    setVehicleCapacity("");
  };

 return (
  <div className="min-h-screen flex bg-white">
    {/* Left Image */}
    <div className="hidden lg:flex lg:w-1/2 h-screen relative">
      <img
        // src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d?w=1200"
        src="https://plus.unsplash.com/premium_photo-1742070466375-0c0de76cdc77?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2FyJTIwaW4lMjB0cmFmZmljfGVufDB8fDB8fHww"
        alt="Captain"
        className="w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/50 flex flex-col justify-center px-16 text-white">
        <h1 className="text-5xl font-bold leading-tight">
          Drive.
          <br />
          Earn.
          <br />
          Grow.
        </h1>

        <p className="mt-6 text-lg text-gray-200">
          Join Uber as a Captain and earn on your own schedule.
        </p>
      </div>
    </div>

    {/* Right Form */}
    <div className="w-full lg:w-1/2 min-h-screen flex items-center justify-center px-5 py-6">
      <div className="w-full max-w-lg">

        <img
          className="w-24 mb-4"
          src="https://www.freepnglogos.com/uploads/black-uber-logo-png-6.png"
          alt="Uber Logo"
        />

        <h2 className="text-2xl lg:text-3xl font-bold mb-1">
          Captain Signup
        </h2>

        <p className="text-sm text-gray-500 mb-5">
          Create your captain account and start earning today.
        </p>

        <form onSubmit={submitHandler}>

          <label className="font-medium">Captain Name</label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1 mb-4">
            <input
              className="w-full bg-gray-100 border rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-black"
              type="text"
              placeholder="First Name"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />

            <input
              className="w-full bg-gray-100 border rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-black"
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>

          <label className="font-medium">Email</label>

          <input
            className="w-full mt-2 mb-3 bg-gray-100 border rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-black"
            type="email"
            placeholder="email@example.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="font-medium">Password</label>

          <input
            className="w-full mt-2 mb-3 bg-gray-100 border rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-black"
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <label className="font-medium">Vehicle Color</label>

          <input
            className="w-full mt-2 mb-3 bg-gray-100 border rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-black"
            type="text"
            placeholder="White"
            required
            value={vehicleColor}
            onChange={(e) => setVehicleColor(e.target.value)}
          />

          <label className="font-medium">Vehicle Plate Number</label>

          <input
            className="w-full mt-2 mb-3 bg-gray-100 border rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-black"
            type="text"
            placeholder="HR26AB1234"
            required
            value={vehiclePlate}
            onChange={(e) => setVehiclePlate(e.target.value)}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">

            <div>
              <label className="font-medium">Vehicle Type</label>

              <select
                className="w-full mt-2 bg-gray-100 border rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-black"
                required
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
              >
                <option value="">Select Type</option>
                <option value="car">Car</option>
                <option value="motorcycle">Motorcycle</option>
                <option value="auto">Auto</option>
              </select>
            </div>

            <div>
              <label className="font-medium">Capacity</label>

              <input
                className="w-full mt-2 bg-gray-100 border rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-black"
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

          <button
            className="w-full bg-black hover:bg-gray-800 transition text-white font-semibold rounded-lg py-2.5"
          >
            Create Captain Account
          </button>

          <p className="text-center mt-3">
            Already have an account?
            <Link
              to="/captain-login"
              className="text-blue-600 font-semibold ml-1 hover:underline"
            >
              Login Here
            </Link>
          </p>

        </form>

        <p className="text-xs text-gray-500 text-center mt-1 leading-5">
          By continuing, you agree to our
          <span className="text-blue-600 underline cursor-pointer">
            {" "}Terms of Service
          </span>{" "}
          and
          <span className="text-blue-600 underline cursor-pointer">
            {" "}Privacy Policy
          </span>
          . Your personal and trip information is handled securely.
        </p>

      </div>
    </div>
  </div>
);

};

export default CaptainSignup;