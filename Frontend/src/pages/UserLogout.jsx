import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';

const UserLogout = () => {
  
    const navigate=useNavigate();
    const token=localStorage.getItem('token');
    const url = `${import.meta.env.VITE_BASE_URL}/users/logout`;

     axios.get(url,{
        headers:{
            Authorization:`Bearer ${token}`
        }
     }).then((response)=>{
         if(response.status ===200){
            localStorage.removeItem('token');
            navigate('/login');
         }
     })


  return (
    <div>
      
    </div>
  )
}

export default UserLogout
