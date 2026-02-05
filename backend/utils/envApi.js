const axios = require('axios');

/**
 * Fetches real-time environmental data (AQI, Weather) from Open-Meteo.
 * @param {number} lat - Latitude
 * @param {number} lng - Longitude
 * @returns {Promise<Object>} - Object containing aqi, temperature, windSpeed (if available)
 */
const getRealEnvData = async (lat, lng) => {
    const realEnvData = {};
    
    try {
        // Parallel fetch for efficiency
        // Open-Meteo is free for non-commercial use, requires no API key
        const [aqiRes, weatherRes] = await Promise.all([
            axios.get(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lng}&current=us_aqi`),
            axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,wind_speed_10m`)
        ]);

        if (aqiRes.data?.current?.us_aqi !== undefined) {
            realEnvData.aqi = aqiRes.data.current.us_aqi;
        }

        if (weatherRes.data?.current) {
            realEnvData.temperature = weatherRes.data.current.temperature_2m;
            realEnvData.windSpeed = weatherRes.data.current.wind_speed_10m;
        }

    } catch (error) {
        console.warn('Real-time API fetch failed (falling back to mock data):', error.message);
        // Return empty object so we fall back to mock data
    }

    return realEnvData;
};

/**
 * Ask Gemini AI (CityShield Chatbot)
 */
const askGemini = async (prompt) => {
    try {
        const response = await axios.post(
           "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",

            {
                contents: [
                    {
                        parts: [{ text: prompt }]
                    }
                ]
            }
        );

        return (
            response.data.candidates?.[0]?.content?.parts?.[0]?.text ||
            "No response generated."
        );
    } catch (error) {
        console.error("Gemini API error:", error.message);
        return "AI service is currently unavailable.";
    }
};

module.exports = {

    askGemini, //update for chatbot
    getRealEnvData 
};
