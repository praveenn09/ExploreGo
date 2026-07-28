import React from 'react'
import {Link,useLocation} from 'react-router-dom'
import { useEffect ,useContext} from 'react';  
import { SocketContext } from '../context/SocketContext';
import { useNavigate } from 'react-router-dom';
import LiveTracking from '../components/LiveTracking';

const Riding = () => {

      const location=useLocation();
      const {ride}=location.state ||{};
      const {socket} =useContext(SocketContext);

     const navigate=useNavigate();


     socket.on('ride-ended',()=>{
        navigate('/home');
     })

      

  return (
    <div className='h-screen '>
          <Link to='/home' className='right-2 top-2 fixed  h-10 w-10 bg-white flex items-center justify-center rounded-full'>
              <i className="text-lg font-medium ri-home-3-line"></i>
          </Link>
         <div className='h-1/2'>
            {/* <img
               className="w-full h-full object-cover"
               src='https://imgs.search.brave.com/FdKw4IOVx66tewHobaWhcH3xzPr60u9S_8lodqT4Ysg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9zYXRlbGxpdGUt/bWFwLWxvY2F0aW9u/LXBpbi13aXRoLXRy/YXZlbC1pbmZvcm1h/dGlvbi1kaXJlY3Rp/b24tbmF2aWdhdGlv/bi1ndWlkZS13aXRo/LXJvdXRlLXRyaXAt/dGVjaG5vbG9neS1h/cHAtYWVyaWFsLXZp/ZXctd2l0aC1qb3Vy/bmV5LWluZm8tdHJh/bnNwb3J0YXRpb24t/ZGVzdGluYXRpb24t/cGluLWxhbmRtYXJr/XzU5MDQ2NC0xODE1/NzIuanBnP3NlbXQ9/YWlzX2h5YnJpZCZ3/PTc0MCZxPTgw'
               alt="map"
               /> */}
               <LiveTracking/>
         </div>

         <div className='h-1/2 p-4'>
              <div className='flex items-center justify-between'>
                     <img className='h-20' src="https://imgs.search.brave.com/mFtP_GuarTjqvrma-m-8A36Xd1UubYfNUU709JZH_Cw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjkv/OTQ2LzIwMS9zbWFs/bC93aGl0ZS1tb2Rl/cm4tY2FyLWlzb2xh/dGVkLW9uLXRyYW5z/cGFyZW50LWJhY2tn/cm91bmQtM2QtcmVu/ZGVyaW5nLWlsbHVz/dHJhdGlvbi1mcmVl/LXBuZy5wbmc" alt="car" />
                      <div className='text-right'>
                          <h2 className=' capitalizetext-lg font-medium'>{ride?.captain?.fullname?.firstname}{" "}
                            {ride?.captain?.fullname?.lastname}</h2>
                          <h4 className='text-xl font-semibold -mt-1 -mb-1'>{ride?.captain.vehicle.plate}</h4>
                          <p className='text-sm text-gray-600'>{ride?.captain.vehicle.vehicleType}</p>
                      </div>
                  </div>
                <div className='flex flex-col  gap-2 justify-between items-center'>
                    
                      <div className='w-full mt-5 '>
                            {/* user location */}
                             <div className='flex items-center gap-5 p-3 border-b-2'>
                                 <i className="text-lg ri-map-pin-line "></i>
                                 <div>
                                     <h3 className='text-lg font-medium'>562/11-A</h3>
                                     <p className='text-sm -mt-1 text-gray-600'>{ride?.destination} </p>
                                 </div>
                             </div>

           
                            {/* Cash */}
                             <div className='flex items-center gap-5 p-3 '>
                                  <i className=" text-lg ri-wallet-3-line"></i>
                                 <div>
                                     <h3 className='text-lg font-medium'>₹{ride.fare}</h3>
                                     <p className='text-sm -mt-1 text-gray-600'>Cash </p>
                                 </div>
                             </div>
                      </div>
                </div>

            <button className='w-full mt-5 bg-green-600 text-white font-semibold p-2 rounded-lg'>Make a Payment</button>


         </div>
    </div>
  )
}

export default Riding
