const path=require('path');
const dotenv=require('dotenv');
dotenv.config({ path: path.join(__dirname, '.env'), override: true });

const express=require('express');
const cors=require('cors');
const ConnectDB=require('./db/db');
const userRoutes=require('./routes/user-routes');
const captainRoutes=require('./routes/captain-routes');
const cookieParser=require('cookie-parser');
const mapRoutes=require('./routes/maps-route');
const rideRoutes=require('./routes/ride-route');
const historyRoutes=require('./routes/ai-travel-routes')

ConnectDB();

const app=express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors());
app.use(cookieParser());


app.use('/users',userRoutes);
app.use('/captains',captainRoutes);
app.use('/maps',mapRoutes);
app.use('/rides',rideRoutes);
app.use('/ai-travel',historyRoutes);


app.get('/',(req,res)=>{
    res.send("Hello world");
})

module.exports=app;