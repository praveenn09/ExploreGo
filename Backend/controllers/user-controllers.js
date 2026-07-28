const userModel=require('../models/user-model');
const userService=require('../services/user-service');
const {validationResult}=require('express-validator');
const blacklistToken=require('../models/blacklistToken-model');


const registerUser=async (req,res,next)=>{
   
    const errors=validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()});
    }
   
    const {fullname,email,password}=req.body;

    const isUserAlreadyExists=await userModel.findOne({email});
    
        if(isUserAlreadyExists){
            return res.status(400).json({message:'User already exits'});
        }

    const hashPassword=await userModel.hashPassword(password);

    const user=await userService.createUser({
        firstname:fullname.firstname,
        lastname:fullname.lastname,
        email,
        password:hashPassword
    });

    const token=user.generateAuthToken();

     res.status(201).json({token,user});


}

const loginUser=async (req,res,next)=>{
   
    const erros=validationResult(req);
    if(!erros.isEmpty()){
        res.status(400).json({erros:erros.array()});
    }
    
    const {email,password}=req.body;

    if(!email || !password){
        return res.status(401).json({message:'All fields are required'});
    }

    const user=await userModel.findOne({email}).select('+password');

    // console.log("Login User:", user);

    if(!user){

        return res.status(401).json({message:'Invalid email or password'});
    }
    const isMatch=await user.comparePassword(password);

    

    if(!isMatch){
        return res.status(401).json({messgae:'Invalid email or passowrd'});
    }

    const token=user.generateAuthToken();

    // console.log("User ID:", user._id);
    // console.log("Token:", token);

    res.cookie('token',token);
    res.status(200).json({token,user});
}

const getUserProfile=async (req,res,next)=> {
    
    res.status(200).json({ user: req.user});
}

const logoutUser=async (req,res,next)=>{

   const token=req.cookies.token || req.headers.authorization.split(' ')[1];

   await blacklistToken.create({token});
   res.clearCookie('token');
   

   res.status(200).json({message:'Logged out successfully'});

}
module.exports={registerUser,loginUser,getUserProfile,logoutUser};