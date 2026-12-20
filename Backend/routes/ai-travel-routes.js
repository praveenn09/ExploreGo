const express=require('express');
const {authUser}=require('../middlewares/auth-middleware');
const {saveHistory,getAiSuggestion,getHistory,chatWithAi}=require('../controllers/ai-travel-controller');
const router=express.Router();



router.post("/history",authUser,saveHistory);

router.post('/suggestions',authUser,getAiSuggestion)

router.get('/get-history',authUser,getHistory);


router.post('/chat',authUser,chatWithAi)

// POST /travel/summary
// POST /travel/itinerary



module.exports=router;