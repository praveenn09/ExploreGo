import React, { useState } from 'react'
import arrowDown from '../assets/arrow-down.png'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const ConfirmRidePopUp = (props) => {

    const [otp,setOtp]=useState("");
    const navigate=useNavigate();
   
    const submitHandler= async (e)=>{
        e.preventDefault();

        const url = `${import.meta.env.VITE_BASE_URL}/rides/start-ride`;
       const response = await axios.get(
            url,
            {
                params: {
                    rideId: props.ride._id,
                    otp: otp
                },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }
        )

     if(response.status===200){
        props.setRideUpPopPanel(false)
        props.setConfirmRidePopUpPanel(false)
       navigate('/captain-riding',{state :{ride:props.ride}});
    }

    }
    
  return (
      <div >
            <div className=' flex justify-center' onClick={()=>{props.setRideUpPopPanel(false)}}>
                                      <img src={arrowDown}  />
                     </div>
                  <h3 className='text-2xl font-semibold mb-3'>Confirm this ride to Start!</h3>
                  {/* user info */}
                  <div className='flex items-center justify-between p-3 bg-yellow-400 rounded-lg'>
                      <div className='flex items-center gap-3 '>
                           <img className='h-12 w-12 rounded-full object-cover' src="https://imgs.search.brave.com/Nh-7RzpUZIU70KhGc3T0zwvBghEkmcqtdSKO5UAyN_4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjE3/NjM2ODI4MS9waG90/by9tYW4tc3R1ZGVu/dC1hbmQtdHlwaW5n/LXdpdGgtcGhvbmUt/b3V0ZG9vci1mb3It/Y29tbXVuaWNhdGlv/bi1zY2hvbGFyc2hp/cC1mZWVkYmFjay1h/bmQuanBnP3M9NjEy/eDYxMiZ3PTAmaz0y/MCZjPS1abVFJcUVk/QzA0Mi1CbVFZQlQt/UVN4cjBKTzVhVEVT/QWZuWExheGJ0Wms9" alt="driver" />
                            <h2 className=' capitalize text-xl font-medium'> {props.ride?.user?.fullname?.firstname}{" "}
                              {props.ride?.user?.fullname?.lastname}</h2>
                      </div>
                      <h5 className='text-lg font-semibold'>2.2 Km</h5>
                  </div>
    
                  <div className='flex flex-col  gap-2 justify-between items-center'>
                      
                        <div className='w-full mt-5 '>
                              {/* user location */}
                               <div className='flex items-center gap-5 p-3 border-b-2'>
                                   <i className="text-lg ri-map-pin-line "></i>
                                   <div>
                                       <h3 className='text-lg font-medium'>562/11-A</h3>
                                       <p className='text-sm -mt-1 text-gray-600'>{props.ride?.pickup}</p>
                                   </div>
                               </div>
                               {/* destination */}
                                <div className='flex items-center gap-5 p-3 border-b-2'>
                                    <i className="text-lg ri-map-pin-2-fill"></i>
                                   <div>
                                       <h3 className='text-lg font-medium'>562/11-A</h3>
                                       <p className='text-sm -mt-1 text-gray-600'>{props.ride?.destination}</p>
                                   </div>
                               </div>
             
                              {/* Cash */}
                               <div className='flex items-center gap-5 p-3 '>
                                    <i className=" text-lg ri-wallet-3-line"></i>
                                   <div>
                                       <h3 className='text-lg font-medium'>₹{props.ride?.fare}</h3>
                                       <p className='text-sm -mt-1 text-gray-600'>Cash </p>
                                   </div>
                               </div>
                         </div>
                              
                               <div className='mt-6 w-full '>
                                  <form onSubmit={(e)=>{submitHandler(e)}}>    
                                        <input value={otp} onChange={(e)=>{setOtp(e.target.value)}} type="text" className='bg-[#eee] px-6 py-4 font-mono text-lg rounded-lg w-full mt-3' placeholder='enter otp' />

                                        <button  className='w-full mt-5 flex justify-center bg-green-600 text-white font-semibold p-2 rounded-lg'>Confirm</button>
    
                                        <button type='button' onClick={()=>{ props.setConfirmRidePopUpPanel(false); props.setRideUpPopPanel(false)
                                        }} className='w-full mt-2 bg-red-600 text-white font-semibold p-2 rounded-lg'>Cancel</button>

                                  </form>
                                
                              
                               </div>
                  </div>
        </div>
  )
}

export default ConfirmRidePopUp
