const express=require('express')
const router=express.Router();
const {authUser}=require('../middlewares/auth-middleware')
const {query}=require('express-validator')
const {getCoordinates,getDistanceAndTime,getAutoCompleteSuggestion}=require('../controllers/map-controller')

router.get('/get-coordinates',
    query('address').isString().isLength({min:3}),
    authUser,
    getCoordinates
    );
  
router.get('/get-distance-time',
    query('origin').isString().isLength({min:3}),
    query('destination').isString().isLength({min:3}),
    authUser,
    getDistanceAndTime

)

router.get('/get-suggestions',
    query('input').isString().isLength({min:3}),
    authUser,
    getAutoCompleteSuggestion

)
module.exports=router;