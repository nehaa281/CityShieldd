const express = require('express');
const router = express.Router();
const axios = require('axios');
const { calculateImpact } = require('../utils/scoring');
const { getMockData } = require('../utils/mockData');
const { getRealEnvData } = require('../utils/envApi');

router.post('/', async (req, res) => {
    try {
        const { location, projectType, projectSize, soilType, elevation, drainage, material } = req.body;

        if (!location) {
            return res.status(400).json({ error: 'Location is required' });
        }

        // Geocoding using Nominatim (OpenStreetMap)
        let coordinates = { lat: 28.6139, lng: 77.2090 }; // Default New Delhi
        try {
            // Adding a user-agent is polite for OSM
            const geoRes = await axios.get(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(location)}&format=json&limit=1`, {
                headers: { 'User-Agent': 'CityShield-Hackathon-Project' }
            });
            
            if (geoRes.data && geoRes.data.length > 0) {
                coordinates = {
                    lat: parseFloat(geoRes.data[0].lat),
                    lng: parseFloat(geoRes.data[0].lon)
                };
            }
        } catch (geoError) {
            console.warn('Geocoding failed, using default:', geoError.message);
        }

        // 1. Get Base Mock Data (for Noise, Traffic, Safety - hard to get from free public APIs)
        const baseData = await getMockData(location);

        // 2. Fetch Real AQI & Weather from separate utility
        const realEnvData = await getRealEnvData(coordinates.lat, coordinates.lng);

        // Merge Real Data over Mock Data
        const environmentalData = {
            ...baseData,
            ...realEnvData,
            isRealData: Object.keys(realEnvData).length > 0
        };

        const result = calculateImpact(environmentalData, {  
            projectType, 
            projectSize,
            soilType,
            elevation,
            drainage,
            material 
        });

        res.json({
            success: true,
            location: location,
            coordinates: coordinates,
            inputDetails: { projectType, projectSize, soilType, elevation, drainage, material },
            environmentalData,
            ...result
        });
    } catch (error) {
        console.error('Analysis Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

module.exports = router;
