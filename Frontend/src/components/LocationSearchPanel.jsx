import React from 'react'
import 'remixicon/fonts/remixicon.css'

const LocationSearchPanel = (props) => {
     
    const handleSuggestions=(item)=>{
       
        const address = item.placePrediction.text.text;

        if(props.activeField === 'pickup'){
            props.setPickup(address);
        }else{
            props.setDestination(address);
        }

        // props.setVehiclePanelOpen(true);
        // props.setPanelOpen(false);
    }

 


  return (
    <div >
       
       {props.suggestions?.map((item,index)=>(
         <div
           key={index}
           onClick={()=>{ handleSuggestions(item)}}
          className='flex  gap-3 my-4 border-gray-50 active:border-black border-2 p-2 rounded-xl items-center justify-start cursor-pointer'
         >
          <h2 className='bg-[#eee] h-10 w-10 flex justify-center items-center rounded-full'>
              <i className="ri-map-pin-line "></i>
          </h2>
           <h4>
              {item.placePrediction.text.text}
           </h4>
         </div>
       )) }

    </div> 
  )
}

export default LocationSearchPanel
