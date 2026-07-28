import React,{ createContext,useEffect } from "react";
import {io} from 'socket.io-client';

export const SocketContext=createContext();

const socket=io(`${import.meta.env.VITE_BASE_URL}`);

const SocketProvider=({children})=>{
   
    // console.log("Socket Provider Rendered");

    useEffect(()=>{

       console.log("UserHome mounted");
        socket.on('connect',()=>{
            console.log('Connected to server');
        });

        socket.on('disconnect',()=>{
            console.log('Disconnected from server');
        });
      
        // return ()=>{
        //     socket.disconnect();
        // }
    },[]);

    // const sendMessage=(eventName,message)=>{
    // 
        // console.log(`sending message:${message} to ${eventName}`);
        // socket.emit(eventName,message);
    // }

    // const receiveMessage=(eventName,callback)=>{
        // socket.off(eventName);
        //  socket.on(eventName,callback);
    // }

    return (
        <SocketContext.Provider value={{socket}}>
                     {children}
        </SocketContext.Provider>
    )
}

export default SocketProvider;