const rideService=require('../services/ride-service');
const {validationResult}=require('express-validator');
const {getCaptainInTheRadius,getAddressCoordinate}=require('../services/maps-service');
const {sendMessageToSocketId}=require('../socket');
const rideModel = require('../models/ride-model');

const createRide=async(req,res,next)=>{
    
    const erros=validationResult(req);
    if(!erros.isEmpty()){
        return res.status(400).json({erros:erros.array()});
    }
     
    // console.log("req.user:", req.user);
    // console.log("Authorization:", req.headers.authorization);

    const {userId,pickup,destination,vehicleType}=req.body;

    try {
         
        const ride=await rideService.createRide({
            user:req.user._id,
            pickup,
            destination,
            vehicleType
        });        
        
        //call captain
        const pickupCoordinates=await getAddressCoordinate(pickup);
        // console.log(pickupCoordinates);

        const captainInRadius=await getCaptainInTheRadius(pickupCoordinates.ltd,pickupCoordinates.lng,2000);
        // console.log(captainInRadius);


        ride.otp= "";

        const rideWithUser=await rideModel.findOne({_id:ride._id}).populate('user');  
       
        captainInRadius.map(captain=>{
            console.log(captain,ride);
            sendMessageToSocketId(captain.socketId,{
                event:'new-ride',
                data:rideWithUser
            })
        })


       return res.status(201).json(ride);

    } catch (error) {
        console.log(error);
        return res.status(400).json({message:error.message});
    }
}

const getFare=async (req,res,next)=>{
     
     const erros=validationResult(req);
    if(!erros.isEmpty()){
        return res.status(400).json({erros:erros.array()});
    }

    const {pickup,destination}=req.query;
    
    try {
        
      const fare=await rideService.getFare(pickup,destination);
      res.status(200).json(fare);

    } catch (error) {
        
    }
}

const confirmRide=async(req,res,next)=>{
   
    const erros=validationResult(req);
    if(!erros.isEmpty()){
        return res.status(400).json({erros:erros.array()});
    }

    const {rideId}=req.body;

    try {
        const ride=await rideService.confirmRide({rideId,captain:req.captain});
          
        sendMessageToSocketId(ride.user.socketId,{
            event:'ride-confirmed',
            data:ride
        })

        return res.status(200).json(ride)
;    } catch (error) {
        return res.status(400).json({message:error.message});
        
    }
}

const startRide=async(req,res,next)=>{
      
     const erros=validationResult(req);
    if(!erros.isEmpty()){
        return res.status(400).json({erros:erros.array()});
    }
    
    const {rideId,otp}=req.query;
    try{
        const ride=await rideService.startRide({rideId,otp,captain:req.captain});
       
        sendMessageToSocketId(ride.user.socketId,{
            event:'ride-started',
            data:ride
        })

        return res.status(200).json(ride);
    }catch(err){
        return res.status(500).json({message:err.message});
    }
      
}
const endRide=async(req,res,next)=>{
       const erros=validationResult(req);
       if(!erros.isEmpty()){
         return res.status(400).json({erros:erros.array()});
     }
     const {rideId}=req.body;

     try {
        const ride=await rideService.endRide({rideId,captain:req.captain});

        sendMessageToSocketId(ride.user.socketId,{
            event:'ride-ended',
            data:ride
        })
        

        return res.status(200).json(ride);

     } catch (error) {
        return res.status(500).json({message:err.message});
     }
}
module.exports={createRide,getFare,confirmRide,startRide,endRide};