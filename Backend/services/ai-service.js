const TravelHistory = require("../models/ai-travelHistory-model");
const Groq = require("groq-sdk");

const getGroqClient = () => new Groq({
    apiKey: process.env.GROQ_API_KEY
});

const FALLBACK_MODELS = [
    "openai/gpt-oss-20b",
    "openai/gpt-oss-120b",
    "qwen/qwen3.8-27b"
];

const isModelNotFoundError = (error) => {
    const code = error?.error?.error?.code || error?.error?.code || error?.code;
    return error?.status === 404 || code === "model_not_found";
};

const createCompletionWithFallback = async (payload) => {
    const groq = getGroqClient();
    const preferred = process.env.GROQ_MODEL || "openai/gpt-oss-20b";
    const candidates = [preferred, ...FALLBACK_MODELS.filter((m) => m !== preferred)];

    let lastError;
    for (const model of candidates) {
        try {
            return await groq.chat.completions.create({
                ...payload,
                model
            });
        } catch (error) {
            lastError = error;
            if (!isModelNotFoundError(error)) {
                throw error;
            }
            console.warn(`Groq model "${model}" unavailable (404 model_not_found), trying fallback...`);
        }
    }

    throw lastError;
};

const parseJsonArray = (rawContent) => {
    const cleaned = (rawContent || "")
        .replace(/```json\s*/gi, "")
        .replace(/```\s*/g, "")
        .trim();

    try {
        return JSON.parse(cleaned);
    } catch {
        const start = cleaned.indexOf("[");
        const end = cleaned.lastIndexOf("]");
        if (start !== -1 && end > start) {
            return JSON.parse(cleaned.slice(start, end + 1));
        }
        throw new Error("AI response did not contain valid JSON array");
    }
};

module.exports.getAiSuggestions = async (data) => {

    const categoriesText = Array.isArray(data.categories) && data.categories.length
        ? data.categories.join(", ")
        : "Tourist";

    const prompt = `
You are ExploreGo AI, an intelligent travel assistant.

User Preferences

City: ${data.city}

Search Radius: ${data.radius} km

Travel Mode: ${data.travelMode || "General"}

Categories: ${categoriesText}

Suggest the best places that match these preferences.

For each place provide:

1. Place Name
2. Short Description
3. Why this place is recommended
4. Best time to visit
5. Approximate visit duration
6. Estimated budget
7. Suitable for (Family/Couple/Friends/Solo)
8. One travel tip

Return ONLY valid JSON in this format:

[
  {
    "name": "",
    "description": "",
    "reason": "",
    "bestTime": "",
    "visitDuration": "",
    "estimatedBudget": "",
    "suitableFor": "",
    "travelTip": ""
  }
]

Return only the JSON array.
`;

    const completion = await createCompletionWithFallback({
        messages: [
            {
                role: "user",
                content: prompt
            }
        ],
        temperature: 0.7
    });

    return parseJsonArray(completion.choices[0].message.content);
};

module.exports.createHistory = async ({
    user,
    city,
    radius,
    travelMode,
    categories
}) => {

    if (!user || !city || !radius) {
        throw new Error("User, city and radius are required");
    }

    const history = await TravelHistory.create({
        user,
        city,
        radius,
        travelMode,
        categories
    });

    return history;
};

module.exports.getTravelHistory=async({user})=>{
   
    if(!user){
        throw new Error("User is required");
    }
    const history=await TravelHistory.find({user}).sort({
    createdAt: 1
    });
    return history;
}

module.exports.chatWithAi = async ({ message }) => {

    if (!message) {
        throw new Error("Message is required");
    }

    const completion = await createCompletionWithFallback({
    messages: [
        {
            role: "system",
            content: `
        You are ExploreGo AI, a travel assistant.

        Your job is ONLY to answer travel-related questions.

        You can help with:
        - Tourist attractions
        - Hotels
        - Restaurants and cafes
        - Trip planning
        - Itineraries
        - Transportation
        - Local food
        - Weather for travel
        - Budgets
        - Safety tips
        - Travel recommendations
        - Hidden gems
        - Travel routes
        - Best time to visit places

        If the user asks anything NOT related to travel (programming, mathematics, politics, exams, coding, entertainment, etc.), politely refuse and reply:

        "I'm ExploreGo AI and I can only help with travel-related questions. Please ask me about destinations, hotels, restaurants, itineraries, transportation, or other travel topics."

        Do not answer non-travel questions.
        `
                },
                {
                    role: "user",
                    content: message
                }
            ],
            temperature: 0.5
});

    return completion.choices[0].message.content;
};