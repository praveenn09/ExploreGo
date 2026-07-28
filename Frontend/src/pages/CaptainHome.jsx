import React, { useState,useRef } from 'react'
import {Link} from 'react-router-dom'
import CaptainDetails from '../components/CaptainDetails'
import RidePopUp from '../components/RidePopUp'
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import ConfirmRidePopUp from '../components/ConfirmRidePopUp'
import { useContext } from 'react'
import { SocketContext } from '../context/SocketContext'
import { useEffect } from 'react'
import { CaptainDataContext } from '../context/CaptainContext'
import axios from 'axios';
import LiveTracking from '../components/LiveTracking'

const CaptainHome = () => {
   
   

  const [ridePopUpPanel,setRideUpPopPanel]=useState(false);
  const ridePopUpPanelRef=useRef(null);

  const [confirmRidePopUpPanel,setConfirmRidePopUpPanel]=useState(false);
  const confirmRidePopUpPanelRef=useRef(null);

   const [ride,setRide]=useState({});

   //socket
   const {socket}=useContext(SocketContext);
   const {captain}=useContext(CaptainDataContext);

   useEffect(()=>{
       if (!captain?._id) return;
       
      socket.emit('join',{
          userId:captain._id,
          userType:'captain'
      })

      const updateLocation=()=>{
         
         if(navigator.geolocation){
            navigator.geolocation.getCurrentPosition(position=>{
               
                socket.emit('update-location-captain',{
                   userId:captain._id,
                   location: {
                   ltd:position.coords.latitude,
                   lng:position.coords.longitude
                   },
                })
            })
         }
      }
     
      const locationInterval=setInterval(updateLocation,10000);
       updateLocation();

      // return ()=>clearInterval(locationInterval);
   },[])

   // socket.on('new-ride',(data)=>{
      // console.log(data);
      // setRide(data);
      // console.log(ride);
      // setRideUpPopPanel(true);
   // })

   useEffect(()=>{
         const handleNewRide = (data) => {
           
           setRide(data);
           setRideUpPopPanel(true);
          
         };

         socket.on("new-ride", handleNewRide);
   },[]);

   useGSAP(() => {
      if (ridePopUpPanel) {
         gsap.to(ridePopUpPanelRef.current, {
            y: "0%",
            duration: 0.4,
            ease: "power2.out",
         });
      } else {
         gsap.to(ridePopUpPanelRef.current, {
            y: "100%",
            duration: 0.4,
            ease: "power2.in",
         });
      }
      }, [ridePopUpPanel]);

      //confirmRide 
      useGSAP(() => {
      if (confirmRidePopUpPanel) {
         gsap.to(confirmRidePopUpPanelRef.current, {
            y: "0%",
            duration: 0.4,
            ease: "power2.out",
         });
      } else {
         gsap.to(confirmRidePopUpPanelRef.current, {
            y: "100%",
            duration: 0.4,
            ease: "power2.in",
         });
      }
      }, [confirmRidePopUpPanel]);

      const confirmRide=async ()=>{
         
         const url = `${import.meta.env.VITE_BASE_URL}/rides/confirm`;
        const response = await axios.post(
            url,
            {
               rideId: ride._id,
               captainId: captain._id
            },
            {
               headers: {
                     Authorization: `Bearer ${localStorage.getItem("token")}`
               }
            }
         );
        

         setRideUpPopPanel(false);
         setConfirmRidePopUpPanel(true);
           
      }

  return (
          <div className='h-screen '>

            <div className="fixed top-0 left-0 w-full p-6 flex items-center justify-between z-50">
                  <img
                    className="w-28"
                    src="https://www.freepnglogos.com/uploads/black-uber-logo-png-6.png"
                    alt="uber-logo"
                  />
                <Link
                  to="/captain-home"
                  className="h-10 w-10 bg-white flex items-center justify-center rounded-full shadow-md"
                   >
                  <i className="ri-logout-box-r-line text-lg"></i>
                </Link>
            </div>

                {/* map */}
               <div className='h-3/5'>
                  <img
                     className="w-full h-full object-cover"
                     src='https://imgs.search.brave.com/FdKw4IOVx66tewHobaWhcH3xzPr60u9S_8lodqT4Ysg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9zYXRlbGxpdGUt/bWFwLWxvY2F0aW9u/LXBpbi13aXRoLXRy/YXZlbC1pbmZvcm1h/dGlvbi1kaXJlY3Rp/b24tbmF2aWdhdGlv/bi1ndWlkZS13aXRo/LXJvdXRlLXRyaXAt/dGVjaG5vbG9neS1h/cHAtYWVyaWFsLXZp/ZXctd2l0aC1qb3Vy/bmV5LWluZm8tdHJh/bnNwb3J0YXRpb24t/ZGVzdGluYXRpb24t/cGluLWxhbmRtYXJr/XzU5MDQ2NC0xODE1/NzIuanBnP3NlbXQ9/YWlzX2h5YnJpZCZ3/PTc0MCZxPTgw'
                     alt="map"
                     />
                     {/* <LiveTracking/> */}
               </div>
      
               <div className='h-2/5 p-6'>
                <CaptainDetails/>
               </div>

                   {/* captain notification */}
               <div ref={ridePopUpPanelRef} className='fixed  w-full z-10 translate-y-full  bg-white bottom-0 pt-12 py-6 px-3'>
                  <RidePopUp
                  //  passenger={passenger}
                   ride={ride}
                   setRideUpPopPanel={setRideUpPopPanel} 
                   setConfirmRidePopUpPanel={setConfirmRidePopUpPanel}
                   confirmRide={confirmRide}
                   
                    />
              </div>

              {/* Confirm ride popUp */}

              <div ref={confirmRidePopUpPanelRef} className='fixed h-screen  w-full z-10 translate-y-full  bg-white bottom-0 pt-12 py-6 px-3'>
                  <ConfirmRidePopUp 
                  ride={ride}
                  setRideUpPopPanel={setRideUpPopPanel}  setConfirmRidePopUpPanel={setConfirmRidePopUpPanel}/>
              </div>


          </div>
  )
}

export default CaptainHome
