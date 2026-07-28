const {model,Schema}=require('mongoose');

const blacklistTokenSchema=new Schema({
    token:{
        type:String,
        required:true,
        unique:true
    },
    createdAt:{
        type:Date,
        default:Date.now,
        expires:86400  //24 hours in second
    }
});

const blacklistToken=model('BlacklistToken',blacklistTokenSchema);
module.exports=blacklistToken;