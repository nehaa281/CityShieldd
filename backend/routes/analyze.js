const express = require('express');
const router = express.Router();
const axios = require('axios');
const { calculateImpact } = require('../utils/scoring');
const { getMockData } = require('../utils/mockData');
const { getRealEnvData } = require('../utils/envApi');
// Add near the top of analyze.js or move to ../utils/carbon.js later
const calculateCarbonReadiness = (inputs) => {
  const {
    riskScore = 0,                    // from calculateImpact result
    mitigationMeasures = [],          // array of strings like 'dust-suppression'
    projectType,
    duration,                         // actual months
    expectedDuration = 12,            // fallback / assume default
    equipment = [],                   // array of objects or just count length
    timing,
  } = inputs;

  // ─── Mitigation Bonus ───────────────────────────────────────
  const mitigationBonuses = {
    'low-emission-vehicles': 15,
    'dust-suppression': 10,
    'water-sprinklers': 8,
    'covered-storage': 6,
    'work-hour-restriction': 8,       // not in your current options → add if you want
    'traffic-optimization': 7,        // alias for 'traffic-management'?
    'green-practices': 10,
    // add more if you expand mitigationOptions
  };

  const mitigationBonus = mitigationMeasures.reduce(
    (sum, key) => sum + (mitigationBonuses[key] || 0),
    0
  );

  // ─── Carbon Penalty ─────────────────────────────────────────
  let penalty = 0;
  if (projectType === 'Industrial') penalty -= 10;
  if (duration && expectedDuration && duration > expectedDuration) penalty -= 5;
  if (equipment.length >= 3) penalty -= 5;
  if (timing === 'night') penalty -= 3;
  // you can add 'mixed' → -2 or something later

  // ─── Final calculation ──────────────────────────────────────
  let score = (100 - riskScore) + mitigationBonus + penalty;
  score = Math.max(0, Math.min(100, score));
  const rounded = Math.round(score);

  let level = 'Not Carbon Ready';
  if (rounded >= 80) level = 'High Carbon Readiness';
  else if (rounded >= 60) level = 'Moderate Readiness';
  else if (rounded >= 40) level = 'Low Readiness';

  return {
    carbonReadinessScore: rounded,
    carbonReadinessLevel: level,
    details: { baseline: 100 - riskScore, mitigationBonus, penalty }
  };
};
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
          // ...

  const crs = calculateCarbonReadiness({
    riskScore: result.score,                      // assuming calculateImpact returns .score
    mitigationMeasures: req.body.mitigationMeasures || [],
    projectType: req.body.projectType,
    duration: req.body.duration,
    expectedDuration: 12,                         // or make configurable
    equipment: req.body.equipment || [],
    timing: req.body.timing,
  });

  res.json({
    success: true,
    location,
    coordinates,
    inputDetails: { projectType, projectSize, ...req.body },
    environmentalData: { ...realEnvData },
    ...result,
    carbonReadiness: crs,                         // ← new field
  });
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
