// Mock data generator for demo purposes
// Simulates fetching live AQI, Weather, Traffic data

const getMockData = async (location) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Generate semi-random data based on location length to be consistent for same input
    const seed = location.length;
    
    return {
        aqi: 50 + (seed * 5) % 150, // Range 50-200
        temperature: 20 + (seed * 2) % 15, // Range 20-35
        windSpeed: 5 + (seed % 20), // Range 5-25 km/h
        trafficDensity: (seed * 7) % 100, // 0-100 score
        noiseLevel: 40 + (seed * 3) % 50, // 40-90 dB
        nearbySchoolsHospitals: seed % 2 === 0 // Boolean
    };
};

module.exports = { getMockData };
