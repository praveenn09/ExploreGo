const {model,Schema}=require('mongoose');

const rideSchema=new Schema({
   user:{
      type:Schema.Types.ObjectId,
      ref:'User',
      required:true
   },
   captain:{
    type:Schema.Types.ObjectId,
    ref:'captain',
   },
   pickup:{
     type:String,
     required:true
   },
   destination:{
      type:String,
      required:true,
   },
   fare:{
      type:Number,
      required:true
   },

   status:{
     type:String,
     enum:['pending','accepted','ongoing','completed','cancelled'],
     default:'pending'
   },

   duration:{
     type:Number,
   }, //in sec

   distance:{
      type:Number,
   }, //in meters
   paymentId:{
      type:String,
   },
   orderId:{
    type:String,
   },
   signature:{
    type:String,
   },
   otp:{
       type:String,
       select:false,
       required:true
   }
})

const rideModel=model('ride',rideSchema);
module.exports=rideModel;