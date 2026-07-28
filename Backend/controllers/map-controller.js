const {getAddressCoordinate,getDistanceTime,getAutoCompleteSuggestionService}=require('../services/maps-service');
const {validationResult}=require('express-validator')
const getCoordinates=async (req,res,next)=>{
     
    const errors=validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()});
    }
   
    const {address}=req.query; 
    // console.log(address);
    try {
        const coordinates=await getAddressCoordinate(address);
        res.status(200).json(coordinates)
    } catch (error) {
        res.status(404).json({message:'Coordinates not found'});
    }

}
const getDistanceAndTime=async (req,res,next)=>{
    const errors=validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()});
    }

    try {
         
        const {origin,destination}=req.query;

        const distanceTime=await getDistanceTime(origin,destination);
        res.status(200).json(distanceTime);

    } catch (error) {
         res.status(404).json({message:'Route not found'});
    }

}

const getAutoCompleteSuggestion =async (req,res,next)=>{
    
    const errors=validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()});
    }

    try {
         
        const {input}=req.query;

        const suggestions=await getAutoCompleteSuggestionService(input)
        res.status(200).json(suggestions);

    } catch (error) {
         res.status(404).json({message:'Suggestions not found'});
    }
}

module.exports={getCoordinates,getDistanceAndTime,getAutoCompleteSuggestion};