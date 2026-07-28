const express=require('express');
const router=express.Router();
const {body,query}=require('express-validator');
const {createRide,getFare,confirmRide,startRide,endRide}=require('../controllers/ride-controller')
const {authUser, authCaptain}=require('../middlewares/auth-middleware')

router.post('/create',
    authUser,
   
    body('pickup').isString().isLength({min:3})
    .withMessage('Invalid pickup address'),

    body('destination').isString().isLength({min:3})
    .withMessage('Invalid destination address'),

    body('vehicleType').isString().isIn(['auto','car','motorcycle'])
    .withMessage("Invalid VehicleType"),

    createRide

)

router.get('/get-fare',
     authUser,
     query('pickup').isString().isLength({min:3})
    .withMessage('Invalid pickup address'),

    query('destination').isString().isLength({min:3})
    .withMessage('Invalid destination address'),
   
    getFare

)

router.post('/confirm',
    authCaptain,
    body('rideId').isMongoId().withMessage('invalid ride id'),
    confirmRide

)
router.get('/start-ride',
    authCaptain,
    query('rideId').isMongoId().withMessage('Invalid ride id'),
    query('otp').isString().isLength({min:6,max:6}).withMessage("Invalid OTP"),
    startRide
)

router.post('/end-ride',
    authCaptain,
    body('rideId').isMongoId().withMessage('Invalid ride Id'),

    endRide
)
module.exports=router;