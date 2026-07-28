import React,{useContext} from 'react'
import {CaptainDataContext} from '../context/CaptainContext';

const CaptainDetails = () => {

  const {captain}=useContext(CaptainDataContext);
  return (
    <div>
          {/* name &image& earning */}
                    <div className='flex items-center justify-between'> 
                        <div className='flex items-center justify-start gap-3'>
                            <img className='h-10 w-10 rounded-full object-cover' src="https://imgs.search.brave.com/Nh-7RzpUZIU70KhGc3T0zwvBghEkmcqtdSKO5UAyN_4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjE3/NjM2ODI4MS9waG90/by9tYW4tc3R1ZGVu/dC1hbmQtdHlwaW5n/LXdpdGgtcGhvbmUt/b3V0ZG9vci1mb3It/Y29tbXVuaWNhdGlv/bi1zY2hvbGFyc2hp/cC1mZWVkYmFjay1h/bmQuanBnP3M9NjEy/eDYxMiZ3PTAmaz0y/MCZjPS1abVFJcUVk/QzA0Mi1CbVFZQlQt/UVN4cjBKTzVhVEVT/QWZuWExheGJ0Wms9" alt="driver" />
                            <h4 className="text-lg font-medium capitalize">
                              {captain?.fullname?.firstname}
                              {captain?.fullname?.lastname
                                ? ` ${captain.fullname.lastname}`
                                : ""}
                            </h4>
                        </div>

                        <div className='text-right'>
                            <h4 className='text-xl font-semibold'>₹295.56</h4>
                            <p className='text-sm text-gray-600'>Earned</p>
                        </div>
                    </div>
                  
                  {/* total distance */}
                  <div className='flex p-3 mt-6 bg-gray-100 rounded-xl justify-center gap-5 items-start'> 
                        <div className='text-center '>
                          <i className="text-3xl mb-2 font-thin ri-time-line"></i>
                          <h5 className='text-lg font-medium'>10.2</h5>
                          <p className='text-sm text-gray-600'>Hours Online</p>
                        </div>

                        <div className='text-center '>
                                <i className="text-3xl  mb-2font-thin ri-speed-up-line"></i>
                                <h5 className='text-lg font-medium'>10.2</h5>
                                <p className='text-sm text-gray-600'>Hours Online</p>
                        </div>
                          

                        <div className='text-center '>
                            <i className="text-3xl mb-2 font-thin ri-booklet-line"></i>
                            <h5 className='text-lg font-medium'>10.2</h5>
                            <p className='text-sm text-gray-600'>Hours Online</p>
                        </div>
                     
                  </div>
    </div>
  )
}

export default CaptainDetails
