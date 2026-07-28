import React from 'react'
import arrowDown from "../assets/arrow-down.png";

const VehiclePanel = (props) => {
  return (
    <div>
              <div className=' flex justify-center' onClick={()=>{props.setVehiclePanelOpen(false)}}>
                  <img src={arrowDown} 
                  />
                </div>
               <h3 className='text-2xl font-semibold mb-3'>Choose a Vehicle </h3>
                <div onClick={()=>{ 
                      
                      props.setConfirmRidePanel(true),
                      props.selectVehicleType('car')
                  }
                  } className='flex border-2 mb-2 active:border-black bg-gray-100 rounded-xl w-full p-3 items-center justify-between '>
                    <img className='h-14' src="https://imgs.search.brave.com/mFtP_GuarTjqvrma-m-8A36Xd1UubYfNUU709JZH_Cw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjkv/OTQ2LzIwMS9zbWFs/bC93aGl0ZS1tb2Rl/cm4tY2FyLWlzb2xh/dGVkLW9uLXRyYW5z/cGFyZW50LWJhY2tn/cm91bmQtM2QtcmVu/ZGVyaW5nLWlsbHVz/dHJhdGlvbi1mcmVl/LXBuZy5wbmc" alt="car" />
                    <div className=' w-1/2'>
                       <h4 className='font-medium text-base'>UberGo<span><i className="ml-2 ri-user-fill"></i>4</span></h4>
                       <h5 className='font-medium text-sm'>2 mins away</h5>
                       <p className='font-normal text-xs text-gray-600'>Affordable,compace rides</p>
                    </div>
                    <h2 className='text-lg font-semibold'>₹{props.fare.car}</h2>
                </div>

                <div onClick={()=>{
                  props.setConfirmRidePanel(true),
                  props.selectVehicleType('motorcycle')
                  }} className='flex border-2 mb-2 active:border-black bg-gray-100 rounded-xl w-full p-3 items-center justify-between '>
                    <img className='h-12 ml-2' src="https://imgs.search.brave.com/nzViY3sVGfFE2BEQLOIyEo1sTnosDayZRtyA3rw6hNU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90b3Bw/bmcuY29tL3VwbG9h/ZHMvcHJldmlldy91/YmVyLWZvci1mb29k/LWRlbGl2ZXJ5LWFw/cC1zaG9wZWUtY2Fz/aC1vbi1kZWxpdmVy/eS0xMTU2MzE2NTQ5/MXhmejY4eDlraW0u/cG5n" alt="car" />
                    <div className=' w-1/2'>
                       <h4 className='font-medium text-base'>Moto<span><i className="ml-2 ri-user-fill"></i>1</span></h4>
                       <h5 className='font-medium text-sm'>3 mins away</h5>
                       <p className='font-normal text-xs text-gray-600'>Affordable motorcycle rides</p>
                    </div>
                    <h2 className='text-lg font-semibold'>₹{props.fare.motorcycle}</h2>
                </div>

                <div onClick={()=>{props.setConfirmRidePanel(true)
                  props.selectVehicleType('auto')
                }} className='flex border-2 mb-2 active:border-black bg-gray-100 rounded-xl w-full p-3 items-center justify-between '>
                    <img className='h-12 ml-2' src="https://imgs.search.brave.com/nSGVL7sfQCb41AuUz4gaPreHhw1LTfmVKxV7ynUMKgk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNzUv/MDI2LzU1NS9zbWFs/bC92aWJyYW50LXll/bGxvdy1hdXRvLXJp/Y2tzaGF3LXdpdGgt/b3Blbi1pbnRlcmlv/ci1wbmcucG5n" alt="car" />
                    <div className=' w-1/2'>
                       <h4 className='font-medium text-base'>UberAuto<span><i className="ml-2 ri-user-fill"></i>3</span></h4>
                       <h5 className='font-medium text-sm'>3 mins away</h5>
                       <p className='font-normal text-xs text-gray-600'>Affordable auto rides</p>
                    </div>
                    <h2 className='text-lg font-semibold'>₹{props.fare.auto}</h2>
                </div>
    </div>
  )
}

export default VehiclePanel
