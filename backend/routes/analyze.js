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

        // In router.post('/' ...)

        const baseData = {}; // no mock needed anymore

        // Keep realEnvData if your envApi is working
        const realEnvData = await getRealEnvData(coordinates.lat, coordinates.lng).catch(() => ({}));

        const result = calculateImpact(
            {
                aqi: realEnvData?.aqi || 120,
                noiseLevel: realEnvData?.noiseLevel || 68,
                trafficDensity: realEnvData?.trafficDensity || 50,
            },
            {
                projectType,
                projectSize,
                duration: req.body.duration,
                area: req.body.area,
                timing: req.body.timing,
                season: req.body.season,
                populationDensity: req.body.populationDensity,
                nearSensitiveArea: req.body.nearSensitiveArea || [],
                mitigationMeasures: req.body.mitigationMeasures || [],
                equipment: req.body.equipment || [],
                soilType: req.body.soilType,     // keep old ones too
                elevation: req.body.elevation,
                drainage: req.body.drainage,
                material: req.body.material,
            }
        );

        // Rest stays same
        res.json({
            success: true,
            location,
            coordinates,
            inputDetails: { projectType, projectSize, soilType, elevation, drainage, material },
            environmentalData: { ...realEnvData },
            ...result
        });
    } catch (error) {
        console.error('Analysis Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

module.exports = router;
