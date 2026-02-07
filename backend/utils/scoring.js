// backend/utils/scoring.js

const calculateImpact = (envData, projectDetails) => {
    console.group('🏗️  CityShield Full Impact Calculation');
    const mitigationMeasures = projectDetails.mitigationMeasures || [];
const nearSensitiveArea = projectDetails.nearSensitiveArea || [];
    // ─── CONFIG ────────────────────────────────────────────────────────────────
    const PROJECT_TYPES = {
        Residential: { multiplier: 1.0, expectedMax: 12 },
        Commercial: { multiplier: 1.8, expectedMax: 20 },
        Industrial: { multiplier: 3.0, expectedMax: 36 },
        Infrastructure: { multiplier: 2.5, expectedMax: 24 },
    };

    const proj = PROJECT_TYPES[projectDetails.projectType] || { multiplier: 1.5, expectedMax: 18 };
    const projMul = proj.multiplier;
    const expectedMax = proj.expectedMax;

    const duration = Number(projectDetails.duration) || 12;
    const area = Number(projectDetails.area) || 10000;

    // Duration multiplier (exact same as Python)
    let durMul = 1.0;
    if (duration > expectedMax) {
        const over = ((duration - expectedMax) / expectedMax) * 100;
        durMul = over <= 30 ? 1.2 : over <= 50 ? 1.5 : 2.0;
    }

    // Timing & Season multipliers (your TIMING_IMPACT & SEASON_IMPACT)
    const timingImpact = {
        day: { traffic: 1.8, noise: 1.0, air: 1.2 },
        night: { traffic: 0.6, noise: 2.5, air: 0.8 },
        mixed: { traffic: 1.3, noise: 1.8, air: 1.5 },
    }[projectDetails.timing || 'day'];

    const seasonImpact = {
        summer: { air: 10, dust: 15, traffic: 0 },
        monsoon: { air: -5, dust: -10, traffic: 20 },
        winter: { air: 15, dust: 5, traffic: 0 },
    }[projectDetails.season || 'summer'];

    const popMul = { low: 1.0, medium: 1.3, high: 1.6 }[projectDetails.populationDensity || 'medium'];

    // ─── ENVIRONMENTAL ─────────────────────────────────────────────────────────
    const aqi = envData.aqi ?? 120;
    const noise = envData.noiseLevel ?? 68;

    // AQI & Noise multipliers (exact same ranges)
    const aqiMul = aqi <= 50 ? 1.0 : aqi <= 100 ? 1.3 : aqi <= 200 ? 1.6 : aqi <= 300 ? 2.0 : 2.5;
    const noiseMul = noise <= 50 ? 1.0 : noise <= 70 ? 1.2 : noise <= 85 ? 1.5 : 2.0;

    // ─── EQUIPMENT IMPACT (your calculate_equipment_impact) ─────────────────────
    let equipNoise = 0, equipAir = 0, equipDust = 0;
    const pollutionLevels = { low: 10, medium: 20, high: 35, very_high: 50 };

    (projectDetails.equipment || []).forEach(e => {
        const db = e.specs?.noise || 70;
        equipNoise += db >= 95 ? 40 : db >= 85 ? 30 : db >= 75 ? 20 : 10;
        equipAir += pollutionLevels[e.specs?.airPollution || 'medium'];
        equipDust += pollutionLevels[e.specs?.dust || 'medium'];
    });
    equipNoise = Math.min(40, equipNoise);
    equipAir = Math.min(40, equipAir);
    equipDust = Math.min(40, equipDust);
    // ─── INDIVIDUAL SCORES (your exact methods, adapted) ────────────────────────
    // Air Quality
    let airScore = (20 + equipAir + equipDust) * projMul * aqiMul * durMul * timingImpact.air;
    airScore += seasonImpact.air + seasonImpact.dust;
    // Mitigation reduction (your sum logic)
    // Mitigation reduction (only applies to air score in your original logic)
    const mitigationReduction = (projectDetails.mitigationMeasures || []).reduce((sum, m) => {
        if (m === 'dust-suppression') return sum + 15;
        if (m === 'water-sprinklers') return sum + 12;
        if (m === 'covered-storage') return sum + 8;
        if (['low-emission-vehicles', 'green-practices'].includes(m)) return sum + 10;
        return sum;
    }, 0);

    airScore = Math.max(0, Math.min(100, airScore - mitigationReduction));

    // Noise
    let noiseScore = (15 + equipNoise) * projMul * noiseMul * durMul * timingImpact.noise;
    if (nearSensitiveArea.includes('school')) noiseScore += 30;
    noiseScore = Math.max(0, Math.min(100, noiseScore));

    // Traffic
    let trafficScore = (25 + (area > 10000 ? 15 : area > 5000 ? 10 : 0)) * projMul * durMul * timingImpact.traffic * popMul;
    trafficScore += seasonImpact.traffic || 0;
    trafficScore = Math.max(0, Math.min(100, trafficScore));

    // Community Wellbeing / Safety
    let communityScore = 20 * projMul * durMul * popMul;
    communityScore = Math.max(0, Math.min(100, communityScore));

    // ─── DYNAMIC WEIGHTS ───────────────────────────────────────────────────────
    let weights = { air: 0.30, noise: 0.30, traffic: 0.25, community: 0.15 };
    if (aqi > 200 || projectDetails.season === 'winter') {
        weights = { air: 0.40, noise: 0.25, traffic: 0.20, community: 0.15 };
    }
    if (projectDetails.timing === 'night' && nearSensitiveArea.some(a => ['hospital', 'school'].includes(a))) {
        weights = { air: 0.25, noise: 0.40, traffic: 0.20, community: 0.15 };
    }

    // ─── FINAL SCORE & CATEGORY ────────────────────────────────────────────────
    const overallScore = Math.round(
        airScore * weights.air +
        noiseScore * weights.noise +
        trafficScore * weights.traffic +
        communityScore * weights.community
    );

    const riskLevel =
        overallScore < 30 ? 'Low' :
            overallScore < 60 ? 'Medium' :
                overallScore < 80 ? 'High' : 'Very High';

    // ─── MITIGATIONS (your style + extras from form) ────────────────────────────
    const mitigations = [];
    if (airScore > 50) mitigations.push("Install dust suppression systems and increase water sprinkling frequency.");
    if (noiseScore > 60) mitigations.push("Erect 3–5m acoustic barriers and restrict high-noise activities at night.");
    if (trafficScore > 60) mitigations.push("Schedule heavy vehicle movements during off-peak hours and deploy traffic marshals.");
    if (nearSensitiveArea.length > 0) mitigations.push("Establish safety buffer zones around sensitive receptors.");
    if (projectDetails.soilType === 'Sandy' || projectDetails.elevation === 'Steep') mitigations.push("Implement soil stabilization and slope protection measures.");
    if (projectDetails.drainage === 'Poor') mitigations.push("Install advanced dewatering and stormwater management systems.");

    // ─── LOGGING ────────────────────────────────────────────────────────────────
    console.log('Project:', { type: projectDetails.projectType, mul: projMul });
    console.log('Env:', { aqi, noise, duration, area });
    console.log('Multipliers:', { projMul, durMul, aqiMul, noiseMul, popMul });
    console.log('Scores:', { air: airScore, noise: noiseScore, traffic: trafficScore, community: communityScore });
    console.log('Weights:', weights);
    console.log('Final:', { overallScore, riskLevel });
    console.log('Mitigations:', mitigations);
    console.groupEnd();

    // ─── RETURN FORMAT FRONTEND EXPECTS ─────────────────────────────────────────
    return {
        score: Math.min(100, overallScore),
        riskLevel,
        breakdown: {
            airQuality: airScore,
            noise: noiseScore,
            traffic: trafficScore,
            safety: communityScore,
            construction: Math.round((airScore + noiseScore + equipNoise) / 3),
        },
        mitigations,
    };
};

module.exports = { calculateImpact };