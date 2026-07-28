import React, { useContext, useState } from 'react'
import { createContext } from 'react'

export const CaptainDataContext=createContext();

// export const useCaptain=()=>{
//     const context=useContext(CaptainContext);
//     if(!context){
//        throw new Error('useCaptain must be used within a CaptainDataProvider');
//     }
//     return context;
// }

const CaptainContext = ({children}) => {

    const [captain,setCaptain]=useState('');
    const [isLoading,setIsLoading]=useState(false);
    const [error,setError]=useState('');

    const updateCaptain=(captainData)=>{
        setCaptain(captainData);
    };

    const value={
        captain,
        setCaptain,
        isLoading,
        setIsLoading,
        error,
        setError,
        updateCaptain

    };
  return (
     <CaptainDataContext.Provider value={value}>
        {children}
     </CaptainDataContext.Provider>
  )
}

export default CaptainContext
