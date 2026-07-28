import React from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const CaptainLogout =  () => {
    
     const navigate=useNavigate();

    const url = `${import.meta.env.VITE_BASE_URL}/captains/logout`;
    const token=localStorage.getItem('token');

      axios.get(url,{
      headers:{
        Authorization:`Bearer ${token}`
      }
     }).then(response=>{
         if(response.status===200){
           
          localStorage.removeItem('token');
          navigate('/captain-login');
         }
     })

  return (
    <div>
      
    </div>
  )
}

export default CaptainLogout
