import React, { useState } from 'react'
import { Link ,useLocation} from 'react-router-dom'
import arrowDown from '../assets/arrow-down.png'
import { useRef } from 'react';
import FinishRide from '../components/FinishRide';
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import LiveTracking from '../components/LiveTracking';

const CaptainRiding = () => {
 
  const [finishRidePanel,setFinishRidePanel]=useState(false);
  const finishRidePanelRef=useRef(null);
  const location=useLocation();
  const rideData=location.state?.ride;

   useGSAP(() => {
      if (finishRidePanel) {
         gsap.to(finishRidePanelRef.current, {
            y: "0%",
            duration: 0.4,
            ease: "power2.out",
         });
      } else {
         gsap.to(finishRidePanelRef.current, {
            y: "100%",
            duration: 0.4,
            ease: "power2.in",
         });
      }
      }, [finishRidePanel]);
  return (
    <div className='h-screen '>
            
            <div className="fixed top-0 left-0 w-full p-6 flex items-center justify-between z-50">
                  <img
                    className="w-28"
                    src="https://www.freepnglogos.com/uploads/black-uber-logo-png-6.png"
                    alt="uber-logo"
                  />
                <Link
                  to="/home"
                  className="h-10 w-10 bg-white flex items-center justify-center rounded-full shadow-md"
                   >
                  <i className="ri-logout-box-r-line text-lg"></i>
                </Link>
            </div>

                {/* map */}
               <div className='h-4/5'>
                  <LiveTracking/>
               </div>
      
               <div className='h-1/5 p-6 flex items-center justify-between relative bg-yellow-400'
                  onClick={()=>{setFinishRidePanel(true)}}
                 >
                     <h5 className='w-[95%]  p-1 text-center absolute top-0 ' onClick={()=>{ }}>
                            <i className="text-3xl text-gray-800 ri-arrow-up-wide-fill"></i>
                    </h5>
                     <h4 className='text-xl font-semibold '>4 Km away</h4>
                     <button className=' bg-green-600 text-white font-semibold p-3 px-10 rounded-lg'>Complete Ride</button>
               </div>
              
              
               <div  ref={finishRidePanelRef} className='fixed h-screen translate-y-full w-full z-10   bg-white bottom-0 pt-12 py-6 px-3'>
                  <FinishRide 
                   rideData={rideData}
                  setFinishRidePanel={setFinishRidePanel}/>
              </div>


                

          </div>
  )
}

export default CaptainRiding
