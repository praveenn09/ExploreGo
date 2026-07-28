import React from "react";
import {Route,Routes} from 'react-router-dom';
import Home from "./pages/Home";
import UserLogin from "./pages/UserLogin";
import UserSignup from "./pages/UserSignup";
import CaptainLogin from "./pages/CaptainLogin";
import CaptainSignup from "./pages/CaptainSignup";
import { useContext } from "react";
import { UserDataContext } from "./context/UserContext";
import StartPage from "./pages/StartPage";
import UserProtectWrapper from "./pages/UserProtectWrapper";
import UserLogout from "./pages/UserLogout";
import CaptainHome from "./pages/CaptainHome";
import CaptainProtectWrapper from "./pages/CaptainProtectWrapper";
import CaptainLogout from "./pages/CaptainLogout";
import Riding from "./pages/Riding";
import CaptainRiding from "./pages/CaptainRiding";

function App() {

  // const user=useContext(UserDataContext);
  // console.log(user);
  return (
    <div >
      <Routes>
       
       <Route path='/' element={<StartPage/>}/>
       <Route path='/login' element={<UserLogin/>} />
        <Route path='/signup' element={<UserSignup/>} />
        
         <Route path='/captain-login' element={<CaptainLogin/>} />
        <Route path='/captain-signup' element={<CaptainSignup/>} />
         <Route path='/home' element={
           <UserProtectWrapper>
            <Home/>
           </UserProtectWrapper>
          }/>

          <Route 
          path="/user-logout"
          element={
            <UserProtectWrapper>
              <UserLogout/>
            </UserProtectWrapper>
          }
          />

          <Route
          path="/captain-home"
          element={
            <CaptainProtectWrapper>
              <CaptainHome/>
            </CaptainProtectWrapper>
          }
          
          />
           <Route
          path="/captain-logout"
          element={
            <CaptainProtectWrapper>
              <CaptainLogout/>
            </CaptainProtectWrapper>
          }
          
          />

          <Route path='/riding' element={<Riding/>} />
          <Route path='/captain-riding' element={<CaptainRiding/>} />
        

      </Routes>
    </div>
  );
}


export default App;