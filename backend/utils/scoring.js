const calculateImpact = (envData, projectDetails) => {
    // Weights for different factors
    const WEIGHTS = {
        aqi: 0.2, // Reduced to make room for construction params
        noise: 0.15,
        traffic: 0.15,
        safety: 0.15,
        construction: 0.35 // New combined weight for construction parameters
    };

    // Normalize inputs to 0-100 scale where 100 is WORST impact
    
    // 1. Air Quality Impact
    let aqiScore = Math.min(100, (envData.aqi / 300) * 100); 

    // 2. Noise Pollution Impact
    let noiseScore = Math.min(100, (envData.noiseLevel / 100) * 100);

    // 3. Traffic Disruption
    let trafficScore = envData.trafficDensity;

    // 4. Safety Risks
    let safetyScore = envData.nearbySchoolsHospitals ? 80 : 20;

    // 5. Construction Parameters Scoring (New)
    let constructionScore = 50; // Base score

    // Soil Type Impact
    if (projectDetails.soilType === 'Sandy') constructionScore += 20;
    else if (projectDetails.soilType === 'Clay') constructionScore += 10;
    // Rocky is neutral/good (0)

    // Elevation/Slope Impact
    if (projectDetails.elevation === 'Steep') constructionScore += 25;
    else if (projectDetails.elevation === 'Moderate') constructionScore += 10;
    // Flat is good (0)

    // Drainage Impact
    if (projectDetails.drainage === 'Poor') constructionScore += 20;
    else if (projectDetails.drainage === 'Moderate') constructionScore += 5;
    // Good is good (0)

    // Material Impact (Eco-friendly reduces impact)
    if (projectDetails.material === 'High Carbon') constructionScore += 15;
    else if (projectDetails.material === 'Eco-friendly') constructionScore -= 15;

    constructionScore = Math.min(100, Math.max(0, constructionScore));

    // Adjust based on project size
    const sizeMultiplier = projectDetails.projectSize === 'Large' ? 1.2 : (projectDetails.projectSize === 'Medium' ? 1.1 : 1.0);

    // Calculate weighted average
    let rawScore = (
        (aqiScore * WEIGHTS.aqi) +
        (noiseScore * WEIGHTS.noise) +
        (trafficScore * WEIGHTS.traffic) +
        (safetyScore * WEIGHTS.safety) +
        (constructionScore * WEIGHTS.construction)
    ) * sizeMultiplier;

    // Cap at 100
    const impactScore = Math.min(100, Math.round(rawScore));

    // Categorize Risk
    let riskCategory = 'Low';
    if (impactScore > 70) riskCategory = 'High';
    else if (impactScore > 40) riskCategory = 'Medium';

    // Generate Mitigation Measures
    const mitigations = [];
    if (aqiScore > 50) mitigations.push("Install anti-smog guns and dust barriers.");
    if (noiseScore > 60) mitigations.push("Restrict high-noise activities to daytime hours.");
    if (trafficScore > 60) mitigations.push("Deploy traffic marshals and schedule deliveries for off-peak hours.");
    if (envData.nearbySchoolsHospitals) mitigations.push("Create a safety buffer zone and install noise barriers near sensitive areas.");
    if (projectDetails.soilType === 'Sandy') mitigations.push("Implement soil stabilization techniques and deep piling.");
    if (projectDetails.elevation === 'Steep') mitigations.push("Use retaining walls and erosion control blankets.");
    if (projectDetails.drainage === 'Poor') mitigations.push("Install advanced dewatering systems and stormwater management.");
    if (riskCategory === 'High') mitigations.push("Mandatory Environmental Impact Assessment (EIA) review required.");

    return {
        score: impactScore,
        riskLevel: riskCategory,
        breakdown: {
            airQuality: Math.round(aqiScore),
            noise: Math.round(noiseScore),
            traffic: Math.round(trafficScore),
            safety: Math.round(safetyScore),
            construction: Math.round(constructionScore)
        },
        mitigations
    };
};

module.exports = { calculateImpact };
