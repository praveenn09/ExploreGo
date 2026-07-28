import React,{useContext,useEffect,useState} from 'react'
import { useNavigate } from 'react-router-dom';
import { UserDataContext } from '../context/UserContext';
import axios from 'axios';
const UserProtectWrapper = ({children}) => {

     const {user,setUser}=useContext(UserDataContext);
     const [isLoading, setIsLoading] = useState(true);
    const navigate=useNavigate();

     const token = localStorage.getItem("token");

  

       useEffect(()=>{

             const getProfile=async()=>{
                   
                 if(!token){
                   navigate('/login');
                   return;
                 }

                 try {
                  
                  const url = `${import.meta.env.VITE_BASE_URL}/users/profile`;

                  const response=await axios.get(url,{
                      headers:{
                        Authorization:`Bearer ${token}`
                      }
                  })

                  if(response.status  === 200){
                     const data=response.data;
                     setUser(data.user);
                      // setUser(data);
                  }

                 } catch (error) {
                     
                   console.log(error);
                   localStorage.removeItem('token');
                   navigate('/login');
                 }
                 finally{
                  setIsLoading(false);
                 }
             }
             getProfile();

       },[token,navigate,setUser]);

      
       if(isLoading)
       {
          return (
            <div>
              Loading...
            </div>
          )
       }
    
   
   
    return (
      <>
        {children}
      </>
  )
}

export default UserProtectWrapper
