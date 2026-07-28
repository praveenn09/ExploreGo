import React from 'react'
import arrowDown from "../assets/arrow-down.png";

const ConfirmRide = (props) => {
  return (
    <div>
         <div className=' flex justify-center' onClick={()=>{props.setConfirmRidePanel(false)}}>
                           <img src={arrowDown}  />
          </div>
       <h3 className='text-2xl font-semibold mb-3'>Confirm your Ride </h3>
       <div className='flex flex-col  gap-2 justify-between items-center'>
             <img className='h-20' src="https://imgs.search.brave.com/mFtP_GuarTjqvrma-m-8A36Xd1UubYfNUU709JZH_Cw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjkv/OTQ2LzIwMS9zbWFs/bC93aGl0ZS1tb2Rl/cm4tY2FyLWlzb2xh/dGVkLW9uLXRyYW5z/cGFyZW50LWJhY2tn/cm91bmQtM2QtcmVu/ZGVyaW5nLWlsbHVz/dHJhdGlvbi1mcmVl/LXBuZy5wbmc" alt="car" />
             <div className='w-full mt-5 '>
                   {/* user location */}
                    <div className='flex items-center gap-5 p-3 border-b-2'>
                        <i className="text-lg ri-map-pin-line "></i>
                        <div>
                            <h3 className='text-lg font-medium'>562/11-A</h3>
                            <p className='text-sm -mt-1 text-gray-600'>{props.pickup}</p>
                        </div>
                    </div>
                    {/* destination */}
                     <div className='flex items-center gap-5 p-3 border-b-2'>
                         <i className="text-lg ri-map-pin-2-fill"></i>
                        <div>
                            <h3 className='text-lg font-medium'>562/11-A</h3>
                            <p className='text-sm -mt-1 text-gray-600'>{props.destination}</p>
                        </div>
                    </div>
  
                   {/* Cash */}
                    <div className='flex items-center gap-5 p-3 '>
                         <i className=" text-lg ri-wallet-3-line"></i>
                        <div>
                            <h3 className='text-lg font-medium'>₹{props.fare[props.vehicleType]}</h3>
                            <p className='text-sm -mt-1 text-gray-600'>Cash </p>
                        </div>
                    </div>
             </div>
             <button onClick={()=>{ 
                 props.setVehicleFound(true)
                 props.setConfirmRidePanel(false);
                 props.createRide();
             }} className='w-full mt-5 bg-green-600 text-white font-semibold p-2 rounded-lg'>Comfirm</button>
       </div>
    </div>
  )
}

export default ConfirmRide
