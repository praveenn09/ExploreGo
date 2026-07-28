import React from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const FinishRide = (props) => {
  
   const navigate=useNavigate();
   
   const endRide = async () => {
    try {
        const url = `${import.meta.env.VITE_BASE_URL}/rides/end-ride`;

        const response = await axios.post(
            url,
            {
                rideId: props.rideData._id
            },
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }
        );

        if (response.status === 200) {
            props.setFinishRidePanel(false);
            navigate("/captain-home");
        }
    } catch (error) {
        console.error(error);
        alert(error.response?.data?.message || "Failed to end ride");
    }
};
  return  (
  <div className="relative mt-5 bg-white rounded-t-3xl p-5">

    {/* Close Button */}
    <h5
      className="absolute top-2 left-1/2 -translate-x-1/2 cursor-pointer"
      onClick={(e) => {
       
        props.setFinishRidePanel(false);
      }}
    >
      <i  className="ri-arrow-down-wide-fill text-3xl text-gray-400 hover:text-gray-700 transition"></i>
    </h5>
    <h3 
     className="text-2xl font-bold text-center mt-6 mb-5">
      Finish this Ride
    </h3>

    {/* Passenger Card */}
    <div  className="flex items-center justify-between bg-yellow-400 rounded-2xl p-4 shadow-md">

      <div className="flex items-center gap-4">
        <img
          className="h-14 w-14 rounded-full object-cover border-2 border-white"
          src="https://imgs.search.brave.com/Nh-7RzpUZIU70KhGc3T0zwvBghEkmcqtdSKO5UAyN_4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRpYS5nZXR0eWltYWdlcy5jb20vaWQvMjE3NjM2ODI4MS9waG90by9tYW4tc3R1ZGVudC1hbmQtdHlwaW5nLXdpdGgtcGhvbmUtb3V0ZG9vci1mb3ItY29tbXVuaWNhdGlvbi1zY2hvbGFyc2hpcC1mZWVkYmFjay1hbmQuanBnP3M9NjEyeDYxMiZ3PTAmaz0yMCZjPS1abVFJcUVkQzA0Mi1CbVFZQlQtUVN4cjBKTzVhVEVTQWZuWExheGJ0Wms9"
          alt="Passenger"
        />

        <div>
          <h2 className="text-lg capitalize font-semibold">{props.rideData?.user?.fullname?.firstname}{" "}
          {props.rideData?.user?.fullname?.lastname}</h2>
          <p className="text-sm text-gray-700">Passenger</p>
        </div>
      </div>

      <div className="text-right">
        <h5 className="text-lg font-bold">2.2 Km</h5>
        <p className="text-xs text-gray-700">Remaining</p>
      </div>

    </div>

    {/* Ride Details */}
    <div   className="mt-6 bg-white rounded-2xl shadow-sm border">

      {/* Pickup */}
      <div className="flex items-center gap-4 p-4 border-b">
        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
          <i className="ri-map-pin-line text-lg"></i>
        </div>

        <div>
          <h3 className="font-semibold">562/11-A</h3>
          <p className="text-sm text-gray-500">
            {props.rideData?.pickup}
          </p>
        </div>
      </div>

      {/* Destination */}
      <div className="flex items-center gap-4 p-4 border-b">
        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
          <i className="ri-map-pin-2-fill text-lg"></i>
        </div>

        <div>
          <h3 className="font-semibold">562/11-A</h3>
          <p className="text-sm text-gray-500">
            {props.rideData?.destination}
          </p>
        </div>
      </div>

      {/* Payment */}
      <div className="flex items-center gap-4 p-4">
        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
          <i className="ri-wallet-3-line text-green-700 text-lg"></i>
        </div>

        <div>
          <h3 className="font-semibold">₹{props.rideData?.fare}</h3>
          <p className="text-sm text-gray-500">Cash Payment</p>
        </div>
      </div>

    </div>

    {/* Complete Button */}
    <button
     onClick={endRide}
      className="mt-7 flex items-center justify-center w-full bg-green-600 hover:bg-green-700 transition-all duration-300 text-white font-semibold py-4 rounded-xl shadow-lg"
    >
      Finish Ride
    </button>
    <p className='text-red-500 mt-10 text-xs '>Click on finish ride if you have completed the payment.</p>

  </div>
);
}

export default FinishRide
