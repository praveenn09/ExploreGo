const userModel=require('../models/user-model');
const captainModel=require('../models/captain-model');
const blackListTokenModel=require('../models/blacklistToken-model')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken');


const authUser=async (req,res,next)=>{
    
    const token=req.cookies.token || req.headers.authorization?.split(' ')[1];
    if(!token){
        return res.status(401).json({messgae:'Unauthorized'});

    }

    const isBlackListed=await blackListTokenModel.findOne({token:token});

     if(isBlackListed){
        return res.status(401).json({messgae:'Unauthorized'});
     }
    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET);

        const user=await userModel.findById(decoded._id);
        
        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        req.user=user;
        return next();


    }
    catch(err){
        return res.status(401).json({messgae:'Unauthorized'})
    }
}


const authCaptain=async (req,res,next)=>{
    
    const token=req.cookies.token || req.headers.authorization?.split(' ')[1];
    if(!token){
        return res.status(401).json({messgae:'Unauthorized'});

    }

    const isBlackListed=await blackListTokenModel.findOne({token:token});

     if(isBlackListed){
        return res.status(401).json({messgae:'Unauthorized'});
     }
    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        const captain=await captainModel.findById(decoded._id);

          if (!captain) {
            return res.status(401).json({
                message: "Captain not found"
            });
        }
        req.captain=captain;
        return next();


    }
    catch(err){
        return res.status(401).json({messgae:'Unauthorized'})
    }
}

module.exports={authUser,authCaptain};