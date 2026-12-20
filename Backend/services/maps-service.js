const axios = require('axios');
const captainModel = require('../models/captain-model');

const NOMINATIM_HEADERS = {
    'User-Agent': 'ExploreGo/1.0 (local-dev)'
};

const formatDuration = (seconds) => {
    const total = Math.round(seconds);
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    return hours > 0 ? `${hours} hr ${minutes} min` : `${minutes} min`;
};

const geocodeWithNominatim = async (address) => {
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&limit=1`;
    const response = await axios.get(url, { headers: NOMINATIM_HEADERS, timeout: 8000 });

    if (!Array.isArray(response.data) || response.data.length === 0) {
        throw new Error('Unable to fetch coordinates');
    }

    return {
        ltd: parseFloat(response.data[0].lat),
        lng: parseFloat(response.data[0].lon)
    };
};

const getAddressCoordinate = async (address) => {
    if (!address) {
        throw new Error('Address is required');
    }

    const apiKey = process.env.GOOGLE_MAPS_API;

    if (apiKey) {
        try {
            const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${apiKey}`;
            const response = await axios.get(url);

            if (response.data.status === 'OK' && response.data.results?.length) {
                const location = response.data.results[0].geometry.location;
                return {
                    ltd: location.lat,
                    lng: location.lng
                };
            }
            console.warn('Google Geocoding fallback:', response.data.status, response.data.error_message || '');
        } catch (error) {
            console.warn('Google Geocoding failed, falling back to Nominatim:', error.message);
        }
    }

    return await geocodeWithNominatim(address);
};

const getDistanceTime = async (origin, destination) => {
    if (!origin || !destination) {
        throw new Error('Origin and Destination are required');
    }

    const apiKey = process.env.GOOGLE_MAPS_API;

    if (apiKey) {
        try {
            const url = 'https://routes.googleapis.com/directions/v2:computeRoutes';
            const response = await axios.post(
                url,
                {
                    origin: { address: origin },
                    destination: { address: destination },
                    travelMode: 'DRIVE'
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'X-Goog-Api-Key': apiKey,
                        'X-Goog-FieldMask': 'routes.distanceMeters,routes.duration'
                    }
                }
            );

            const route = response.data?.routes?.[0];
            if (route) {
                const seconds = parseInt(route.duration.replace('s', ''), 10);
                return {
                    distance: {
                        text: `${(route.distanceMeters / 1000).toFixed(2)} km`,
                        value: route.distanceMeters
                    },
                    duration: {
                        text: formatDuration(seconds),
                        value: seconds
                    }
                };
            }
        } catch (error) {
            console.warn('Google Routes failed, falling back to OSRM:', error.response?.data?.error?.message || error.message);
        }
    }

    const [originCoords, destCoords] = await Promise.all([
        getAddressCoordinate(origin),
        getAddressCoordinate(destination)
    ]);

    const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${originCoords.lng},${originCoords.ltd};${destCoords.lng},${destCoords.ltd}?overview=false`;
    const osrmRes = await axios.get(osrmUrl, { timeout: 8000 });
    const route = osrmRes.data?.routes?.[0];

    if (!route) {
        throw new Error('Route not found');
    }

    const seconds = Math.round(route.duration);
    const meters = Math.round(route.distance);

    return {
        distance: {
            text: `${(meters / 1000).toFixed(2)} km`,
            value: meters
        },
        duration: {
            text: formatDuration(seconds),
            value: seconds
        }
    };
};

const getAutoCompleteSuggestionService = async (input) => {
    if (!input) {
        throw new Error('Input is required');
    }

    const apiKey = process.env.GOOGLE_MAPS_API;

    if (apiKey) {
        try {
            const url = 'https://places.googleapis.com/v1/places:autocomplete';
            const response = await axios.post(
                url,
                { input },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'X-Goog-Api-Key': apiKey
                    }
                }
            );

            if (Array.isArray(response.data?.suggestions)) {
                return response.data.suggestions;
            }
        } catch (error) {
            console.warn('Google Places Autocomplete failed, falling back to Nominatim:', error.response?.data?.error?.message || error.message);
        }
    }

    const nominatimUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(input)}&format=json&limit=5`;
    const fallbackRes = await axios.get(nominatimUrl, {
        headers: NOMINATIM_HEADERS,
        timeout: 8000
    });

    if (!Array.isArray(fallbackRes.data)) {
        return [];
    }

    return fallbackRes.data.map((item) => ({
        placePrediction: {
            text: {
                text: item.display_name
            }
        }
    }));
};

const getCaptainInTheRadius = async (ltd, lng, radius) => {
    // radius in km
    const captain = await captainModel.find({
        location: {
            $geoWithin: {
                $centerSphere: [[ltd, lng], radius / 6371]
            }
        }
    });
    return captain;
};

module.exports = {
    getAddressCoordinate,
    getDistanceTime,
    getAutoCompleteSuggestionService,
    getCaptainInTheRadius
};
