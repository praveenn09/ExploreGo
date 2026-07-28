const axios = require('axios');
const captainModel=require('../models/captain-model');

const getAddressCoordinate = async (address) => {

    if (!address) {
        throw new Error('Address is required');
    }

    const apiKey = process.env.GOOGLE_MAPS_API;
    

    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${apiKey}`;
   
    // console.log(url);
    //RESPONSE>DATA
    try {

        const response = await axios.get(url);
        console.log(response.data);

        if (response.data.status === 'OK') {

            const location = response.data.results[0].geometry.location;

            return {
                ltd: location.lat,
                lng: location.lng
            };

        } else {

            throw new Error('Unable to fetch coordinates');

        }

    } catch (error) {

        console.error(error);

        throw error;

    }
}


const getDistanceTime = async (origin, destination) => {

    if (!origin || !destination) {
        throw new Error("Origin and Destination are required");
    }

    const apiKey = process.env.GOOGLE_MAPS_API;

    const url = "https://routes.googleapis.com/directions/v2:computeRoutes";

    try {

        const response = await axios.post(
            url,
            {
                origin: {
                    address: origin
                },
                destination: {
                    address: destination
                },
                travelMode: "DRIVE"
            },
            {
                headers: {
                    "Content-Type": "application/json",
                    "X-Goog-Api-Key": apiKey,
                    "X-Goog-FieldMask":
                        "routes.distanceMeters,routes.duration"
                }
            }
        );

        // console.log(response.data);

         const route = response.data.routes[0];

        const seconds = parseInt(route.duration.replace("s", ""));

        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);

        const durationText =
            hours > 0
                ? `${hours} hr ${minutes} min`
                : `${minutes} min`;

        
        const time=parseInt(route.duration.replace("s",""));
        // console.log(time);
       

        return {
            distance: {
                text: `${(route.distanceMeters / 1000).toFixed(2)} km`,
                value: route.distanceMeters
            },
            duration: {
                text: durationText,
                value: time
            }
        };

    } catch (error) {

        console.log(error.response?.data || error.message);
        throw error;

    }
};

const getAutoCompleteSuggestionService = async (input) => {

    if (!input) {
        throw new Error("Input is required");
    }

    const apiKey = process.env.GOOGLE_MAPS_API;

    const url = "https://places.googleapis.com/v1/places:autocomplete";

    try {

        const response = await axios.post(
            url,
            {
                input: input
            },
            {
                headers: {
                    "Content-Type": "application/json",
                    "X-Goog-Api-Key": apiKey
                }
            }
        );

        return response.data.suggestions;

    } catch (error) {

        console.log(error.response?.data || error.message);
        throw error;

    }

};

const getCaptainInTheRadius=async(ltd,lng,radius)=>{
    
    //radius in km
    const captain=await captainModel.find({
        location:{
            $geoWithin:{
                $centerSphere:[[ltd,lng],radius/6371]
            }
        }
    });
    return captain;
}
module.exports = { getAddressCoordinate,getDistanceTime,getAutoCompleteSuggestionService,getCaptainInTheRadius };