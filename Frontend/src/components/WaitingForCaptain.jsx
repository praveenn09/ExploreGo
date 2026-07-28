import React from 'react'
import arrowDown from "../assets/arrow-down.png";

const WaitingForCaptain = (props) => {
  return (
      <div>
                  <div className=' flex justify-center' onClick={()=>{props.setWaitingForCaptain(false)}}>
                                    <img src={arrowDown}  />
                   </div>
        
                  <div className='flex items-center justify-between'>
                     <img className='h-20' src="https://imgs.search.brave.com/mFtP_GuarTjqvrma-m-8A36Xd1UubYfNUU709JZH_Cw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjkv/OTQ2LzIwMS9zbWFs/bC93aGl0ZS1tb2Rl/cm4tY2FyLWlzb2xh/dGVkLW9uLXRyYW5z/cGFyZW50LWJhY2tn/cm91bmQtM2QtcmVu/ZGVyaW5nLWlsbHVz/dHJhdGlvbi1mcmVl/LXBuZy5wbmc" alt="car" />
                      <div className='text-right'>
                          <h2 className='text-lg capitalize font-medium'>  {props.ride?.captain?.fullname?.firstname}{" "}
                              {props.ride?.captain?.fullname?.lastname}</h2>
                          <h4 className='text-xl font-semibold -mt-1 -mb-1'>{props.ride?.captain?.vehicle?.plate}</h4>
                          <p className='text-xl text-gray-600'>{props.ride?.captain?.vehicle?.vehicleType}</p>
                          <h1 className='text-xl font-semibold '>{props.ride?.otp}</h1>
                      </div>
                  </div>
                <div className='flex flex-col  gap-2 justify-between items-center'>
                    
                      <div className='w-full mt-5 '>
                            {/* user location */}
                             <div className='flex items-center gap-5 p-3 border-b-2'>
                                 <i className="text-lg ri-map-pin-line "></i>
                                 <div>
                                     <h3 className='text-lg font-medium'>562/11-A</h3>
                                     <p className='text-sm -mt-1 text-gray-600'>{props.ride?.pickup} </p>
                                 </div>
                             </div>
                             {/* destination */}
                              <div className='flex items-center gap-5 p-3 border-b-2'>
                                  <i className="text-lg ri-map-pin-2-fill"></i>
                                 <div>
                                     <h3 className='text-lg font-medium'>562/11-A</h3>
                                     <p className='text-sm -mt-1 text-gray-600'>{props.ride?.destination} </p>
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
                    
                </div>
         </div>
  )
}

export default WaitingForCaptain
