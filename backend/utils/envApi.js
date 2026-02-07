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
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// --- FREE PLAN RATE LIMITER ---
// Gemini Free Tier: 15 Requests Per Minute (RPM)
const FREE_PLAN_LIMIT = 15; 
const RESET_INTERVAL = 60 * 1000; // 1 minute

let requestCount = 0;
let lastResetTime = Date.now();

// Reset counter every minute
setInterval(() => {
    requestCount = 0;
    lastResetTime = Date.now();
}, RESET_INTERVAL);

// Simple in-memory cache to save API quota
const responseCache = new Map();

const getFallbackResponse = (prompt) => {
    const p = prompt.toLowerCase();
    if (p.includes('score') || p.includes('calculate')) {
        return "The Construction Impact Score (CIS) is calculated based on air quality, noise, traffic, and safety compliance. A lower score is better. <<NAVIGATE: /analyze>>";
    }
    if (p.includes('mitigation') || p.includes('reduce')) {
        return "To reduce your impact score, consider using electric machinery, scheduling deliveries during off-peak hours, and installing noise barriers. <<NAVIGATE: /mitigation>>";
    }
    if (p.includes('regulation') || p.includes('law') || p.includes('ban')) {
        return "You can view the latest local construction bans and environmental regulations on our Regulations page. <<NAVIGATE: /regulations>>";
    }
    if (p.includes('dashboard') || p.includes('trend')) {
        return "The Dashboard shows real-time city-wide construction impact trends and active project statuses. <<NAVIGATE: /dashboard>>";
    }
    if (p.includes('map')) {
        return "The Full Map view displays all active construction sites and their current impact levels. <<NAVIGATE: /full-map>>";
    }
    return "I'm currently experiencing high traffic, but I can help you navigate the platform. Try asking about 'scores', 'mitigation', or 'regulations'.";
};

// List of models to try in order of preference
const GEMINI_MODELS = ["gemini-2.5-flash"];

const askGemini = async (prompt, retries = 3, modelIndex = 0) => {
    // DEBUG: Check if API Key is loaded
    if (!process.env.GEMINI_API_KEY) {
        console.error("CRITICAL ERROR: GEMINI_API_KEY is missing in process.env!");
        return "System Error: API Key is missing. Please check backend logs.";
    }

    // 1. Check Rate Limit (Free Plan Enforcement)
    if (requestCount >= FREE_PLAN_LIMIT) {
        console.warn(`[FREE PLAN LIMIT] Quota exceeded (${FREE_PLAN_LIMIT} RPM). Switching to fallback.`);
        return getFallbackResponse(prompt);
    }

    // 2. Check Cache First
    const cacheKey = prompt.trim().toLowerCase();
    if (responseCache.has(cacheKey)) {
        console.log("Serving response from cache (saving quota)");
        return responseCache.get(cacheKey);
    }

    // Increment usage
    requestCount++;

    const currentModel = GEMINI_MODELS[modelIndex];

    try {
        const response = await axios.post(
            `https://generativelanguage.googleapis.com/v1/models/${currentModel}:generateContent?key=${process.env.GEMINI_API_KEY}`,

            {
                contents: [
                    {
                        parts: [{ text: prompt }]
                    }
                ]
            }
        );

        const reply = response.data.candidates?.[0]?.content?.parts?.[0]?.text || "No response generated.";

        // 3. Save to Cache (Keep size manageable)
        if (responseCache.size > 100) {
            const firstKey = responseCache.keys().next().value;
            responseCache.delete(firstKey);
        }
        responseCache.set(cacheKey, reply);

        return reply;
    } catch (error) {
        // Handle Model Not Found (404) - Try next model
        if (error.response && error.response.status === 404 && modelIndex < GEMINI_MODELS.length - 1) {
            console.warn(`Gemini Model '${currentModel}' failed (404). Trying fallback model '${GEMINI_MODELS[modelIndex + 1]}'...`);
            return askGemini(prompt, retries, modelIndex + 1);
        }

        // Handle Rate Limit (429) with Retry Logic
        if (error.response && error.response.status === 429 && retries > 0) {
            // Exponential backoff: 4s, 8s, 16s...
            const delay = Math.pow(2, 5 - retries) * 1000; 
            console.warn(`Gemini API rate limit hit (429). Retrying in ${delay}ms... (Attempts left: ${retries})`);
            await wait(delay);
            return askGemini(prompt, retries - 1, modelIndex);
        }

        console.error(`Gemini API error (${currentModel}):`, error.message);
        if (error.response) {
             console.error("API Response Data:", JSON.stringify(error.response.data, null, 2));
        }
        
        // Fallback to offline mode if API fails
        console.warn("Switching to offline fallback response.");
        return getFallbackResponse(prompt);
    }
};

module.exports = {

    askGemini, //update for chatbot
    getRealEnvData 
};
