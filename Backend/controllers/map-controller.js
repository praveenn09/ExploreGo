const { getAddressCoordinate, getDistanceTime, getAutoCompleteSuggestionService } = require('../services/maps-service');
const { validationResult } = require('express-validator');

const getCoordinates = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { address } = req.query;
    try {
        const coordinates = await getAddressCoordinate(address);
        return res.status(200).json(coordinates);
    } catch (error) {
        return res.status(404).json({ message: error.message || 'Coordinates not found' });
    }
};

const getDistanceAndTime = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const { origin, destination } = req.query;
        const distanceTime = await getDistanceTime(origin, destination);
        return res.status(200).json(distanceTime);
    } catch (error) {
        return res.status(404).json({ message: error.message || 'Route not found' });
    }
};

const getAutoCompleteSuggestion = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const { input } = req.query;
        const suggestions = await getAutoCompleteSuggestionService(input);
        return res.status(200).json(suggestions);
    } catch (error) {
        return res.status(error.response?.status || 500).json({
            message: error.response?.data?.error?.message || error.message || 'Suggestions not found'
        });
    }
};

module.exports = { getCoordinates, getDistanceAndTime, getAutoCompleteSuggestion };
