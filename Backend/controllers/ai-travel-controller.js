const aiService=require('../services/ai-service');
const saveHistory=async (req,res,next)=>{
   
    try {
        
         const { city, radius, travelStyle, categories } = req.body;
         

         const history=await aiService.createHistory({
            user:req.user._id,
            city,
            radius,
            travelStyle,
            categories
         });

         res.status(201).json({success:true,history});

    } catch (error) {
         
         res.status(500).json({
        success: false,
        message: error.message,
        });
    }
}
const getAiSuggestion=async(req,res,next)=>{
    try {
        const suggestions=await aiService.getAiSuggestions(req.body);
        return res.status(200).json({
            success: true,
            suggestions
        });
    } catch (error) {
        console.error(error);
        return res.status(error.status || 500).json({
            success: false,
            message: error.message
        });
    }
}

const getHistory = async (req, res) => {
    try {

        const history = await aiService.getTravelHistory({
            user: req.user._id,
        });

        return res.status(200).json({
            success: true,
            history,
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const chatWithAi = async (req, res) => {
    try {

        const { message } = req.body;

        if (!message) {
            return res.status(400).json({
                success: false,
                message: "Message is required"
            });
        }

        const response = await aiService.chatWithAi({
            message
        });

        return res.status(200).json({
            success: true,
            response
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
module.exports={saveHistory,getAiSuggestion,getHistory,chatWithAi};

// searchPlaces()

// getPlaceSummary()

// generateTrip()

// chatWithAI()


