import React,{useContext, useRef, useState} from 'react'
import {UserDataContext} from '../context/UserContext'
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import arrowDown from "../assets/arrow-down.png";
import LocationSearchPanel from '../components/LocationSearchPanel';
import VehiclePanel from '../components/VehiclePanel';
import ConfirmRide from '../components/ConfirmRide';
import LookingForCaptain from '../components/LookingForCaptain';
import WaitingForCaptain from '../components/WaitingForCaptain';
import axios from "axios";
import { SocketContext } from '../context/SocketContext';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LiveTracking from '../components/LiveTracking';

const Home = () => {
    
    const [pickup,setPickup]=useState('');
    const [destination,setDestination]=useState('');
    const [panelOpen,setPanelOpen]=useState(false);
    const panelRef=useRef(null);
    const panelCloseRef=useRef(null);

    const[vehiclePanelOpen,setVehiclePanelOpen]=useState(false);
    const vehiclePanelRef=useRef(null);

    const [confirmRidePanel,setConfirmRidePanel]=useState(false);
    const confirmRideRef=useRef(null);

    const [vehicleFound,setVehicleFound]=useState(false);
    const vehicleFoundRef=useRef(null);  

    const [waitingForCaptain,setWaitingForCaptain]=useState(false);
    const waitingForCaptainRef=useRef(null);

    //for suggesstions
    const [pickupSuggestion,setPickupSuggestion]=useState([]);
    const [destinationSuggestion,setDestinationSuggestion]=useState([]);
    const [activeField,setActiveField]=useState(null);

   //get Fare
    const [fare,setFare]=useState({});

    //vehicleType
    const [vehicleType,setVehicleType]=useState('');


    //socket
     const {socket}=useContext(SocketContext);
     const {user}=useContext(UserDataContext);

     //for ride data
     const [ride,setRide]=useState(null);


     const navigate=useNavigate();
     
    useEffect(()=>{
      
      if(!user?._id){
         
         console.log(user);
         // console.log("not id");
         return;
      }

      socket.emit('join',{
         userId:user._id,
         userType:"user"
      })
      

   },[user,socket]);

   socket.on('ride-confirmed',ride=>{
      setVehicleFound(false);
      setWaitingForCaptain(true);
      setRide(ride);
      console.log(ride);
   })

   socket.on('ride-started',ride=>{

      setWaitingForCaptain(false);
      navigate('/riding',{state:{ride}})

   })

   const handlePickupChange=async(e)=>{
      const value=e.target.value;
      console.log(value);
      setPickup(value);

      if(!value.trim()){
         setPickupSuggestion([]);
         return;
      }

      try{

          const url=`${import.meta.env.VITE_BASE_URL}/maps/get-suggestions`;
          const response=await axios.get(url,
            { params:{input:value},
            headers:{
               Authorization:`Bearer ${localStorage.getItem('token')}` 
            },
         });
           console.log(response.data);
          setPickupSuggestion(response.data);

      }catch(error)
      {
           console.log(error);
      }
   }

   const handleDestinationChange=async(e)=>{

      const value=e.target.value;
       if(!value.trim()){
         setDestinationSuggestion([]);
         return;
      }

      setDestination(e.target.value)
      try {

          const url=`${import.meta.env.VITE_BASE_URL}/maps/get-suggestions`;
          const response=await axios.get(url,
            { params:{input:value},
            headers:{
               Authorization:`Bearer ${localStorage.getItem('token')}` 
            }
         });

         setDestinationSuggestion(response.data);
         
      } catch (error) {
         console.log(error);
      }
   }

   const submitHandler=(e)=>{
      e.preventDefault();
      setDestination('');
      setPickup('')
   }

   useGSAP(()=>{
         if(panelOpen){
            gsap.to(panelRef.current,{
               height:"70%",
               padding:24,
               duration:0.4
            })
             gsap.to(panelCloseRef.current,{
               opacity:1
             })
         }else{
             gsap.to(panelRef.current,{
               height:"0%",
               padding:0,
               duration:0.4
            })
            gsap.to(panelCloseRef.current,{
               opacity:0
             })
         }

   },[panelOpen])

      useGSAP(() => {
      if (vehiclePanelOpen) {
         gsap.to(vehiclePanelRef.current, {
            y: "0%",
            duration: 0.4,
            ease: "power2.out",
         });
      } else {
         gsap.to(vehiclePanelRef.current, {
            y: "100%",
            duration: 0.4,
            ease: "power2.in",
         });
      }
      }, [vehiclePanelOpen]);

   //  confirmRidePanel
      useGSAP(() => {
      if (confirmRidePanel) {
         gsap.to(confirmRideRef.current, {
            y: "0%",
            duration: 0.4,
            ease: "power2.out",
         });
      } else {
         gsap.to(confirmRideRef.current, {
            y: "100%",
            duration: 0.4,
            ease: "power2.in",
         });
      }
      }, [confirmRidePanel]);

   // looking for captain

   useGSAP(() => {
      if (vehicleFound) {
         gsap.to(vehicleFoundRef.current, {
            y: "0%",
            duration: 0.4,
            ease: "power2.out",
         });
      } else {
         gsap.to(vehicleFoundRef.current, {
            y: "100%",
            duration: 0.4,
            ease: "power2.in",
         });
      }
      }, [vehicleFound]);
    
      //waiting for captain
   useGSAP(() => {
      if (waitingForCaptain) {
         gsap.to(waitingForCaptainRef.current, {
            y: "0%",
            duration: 0.4,
            ease: "power2.out",
         });
      } else {
         gsap.to(waitingForCaptainRef.current, {
            y: "100%",
            duration: 0.4,
            ease: "power2.in",
         });
      }
      }, [waitingForCaptain]);

      const findTrip= async()=>{
         
         if (!pickup || !destination) {
           alert("Please enter pickup and destination.");
          return;
         }
          
         try {

                 const url=`${import.meta.env.VITE_BASE_URL}/rides/get-fare`;

               //   console.log(url);
                  const response=await axios.get(url,
                     { params:{
                        pickup:pickup,
                        destination:destination
                     },
                     headers:{
                        Authorization:`Bearer ${localStorage.getItem('token')}` 
                     }
                  });
                  setFare(response.data);  

           } catch (error) {

               console.log(error);
           }


           setVehiclePanelOpen(true);
           setPanelOpen(false);
      }
   
      const createRide=async()=>{
         
         try {
             
               const url=`${import.meta.env.VITE_BASE_URL}/rides/create`;

                  const response=await axios.post(url,
                     { 
                        pickup,
                        destination,
                        vehicleType
                     },
                     {
                     headers:{
                        Authorization:`Bearer ${localStorage.getItem('token')}` 
                     }
               });

               console.log(response.data);

         } 
         catch (error) {
             
            console.log(error);
         }
      }
      

   return (
   <div className='h-screen relative overflow-hidden' >
               {/* Logo */}
            <img
               className="w-28 absolute top-7 left-7 "
               src="https://www.freepnglogos.com/uploads/black-uber-logo-png-6.png"
               alt="Uber Logo"
            />

            {/* Background Map */}
            <div className="h-screen w-screen">
               <LiveTracking/>
               {/* HELLO */}
            </div>
            
            <div className='flex flex-col justify-end h-screen absolute top-0  w-full '>

                   <div className='h-[30%] bg-white  p-5 relative'>

                       <div ref={panelCloseRef} className='absolute top-1 left-5 text-xl' onClick={()=>{ setPanelOpen(false)}}>
                          <img src={arrowDown} alt='arrow'/>
                       </div>
                       <h4 className='text-2xl font-semibold'>Find a trip</h4>

                       <form onSubmit={(e)=>{submitHandler(e)}}>

                        <div className="line absolute h-16 w-1 bg-gray-700 rounded-full left-10 top-[40%]"></div>
                        <input
                           onClick={() => {
                                 setPanelOpen(true);
                                 setActiveField('pickup')
                           } }
                           value={pickup}
                           onChange={handlePickupChange}
                           className="mt-2 bg-[#eeeeee] rounded-lg px-12 py-3 mb-4 w-full text-base"
                           type="text"
                           placeholder="Add a pick-up location"
                        />

                        <input
                           onClick={() => {
                              setPanelOpen(true);
                              setActiveField('destination');
                           }}
                           value={destination}
                           onChange={handleDestinationChange}
                           className="bg-[#eeeeee] rounded-lg px-12 py-3 mb-5 w-full text-base"
                           type="text"
                           placeholder="Enter your destination"
                        />
                     </form>

                   

                  </div>
                   
                  <div ref={panelRef} className='h-0 bg-white flex flex-col  '>
                          
                            <div className="flex-1 overflow-y-auto px-5">
                              <LocationSearchPanel
                                    suggestions={
                                       activeField === "pickup"
                                          ? pickupSuggestion
                                          : destinationSuggestion
                                    }
                                    activeField={activeField}
                                    setPickup={setPickup}
                                    setDestination={setDestination}
                                    setPanelOpen={setPanelOpen}
                                    setVehiclePanelOpen={setVehiclePanelOpen}
                              />
                           </div>
                           <div className="p-4 border-t bg-white">
                              <button
                                    onClick={findTrip}
                                    className="w-full bg-green-600 text-white py-4 rounded-xl font-semibold"
                              >
                                    Find Trip
                              </button>
                           </div>
                           
                  </div>

            </div>
          
             {/* Vehicel Panel */}
            <div  ref={vehiclePanelRef} className='fixed  w-full z-10 bg-white bottom-0 translate-y-full pt-12 py-8 px-3'>
               
                <VehiclePanel 
                  selectVehicleType={setVehicleType}
                setConfirmRidePanel={setConfirmRidePanel} setVehiclePanelOpen={setVehiclePanelOpen} fare={fare}/>
                
            </div>
            
            {/* vehicle confirm */}
            <div  ref={confirmRideRef} className='fixed  w-full z-10 bg-white bottom-0 translate-y-full pt-12 py-6 px-3'>
               
                <ConfirmRide
                  createRide={createRide}
                  pickup={pickup}
                  fare={fare}
                  vehicleType={vehicleType}
                  
                  destination={destination}
                 setConfirmRidePanel={setConfirmRidePanel} setVehicleFound={setVehicleFound}/>
                
            </div>

            {/* Looking for driver/captain */}

            <div ref={vehicleFoundRef}  className='fixed  w-full z-10 bg-white bottom-0 translate-y-full pt-12 py-6 px-3'>
                 <LookingForCaptain 
                  createRide={createRide}
                  pickup={pickup}
                  fare={fare}
                  vehicleType={vehicleType}
                  
                  destination={destination}
                 setVehicleFound={setVehicleFound}/>
            </div>

            {/* driver info */}
            <div ref={waitingForCaptainRef} className='fixed  w-full z-10 translate-y-full bg-white bottom-0 pt-12 py-6 px-3'>
                 <WaitingForCaptain 
                 ride={ride}
                 setVehicleFound={setVehicleFound}
                 setWaitingForCaptain={setWaitingForCaptain}/>
            </div>

      
   </div>
  
);
}

export default Home
