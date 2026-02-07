const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const analyzeRoute = require('./routes/analyze');
const chatRoutes = require("./routes/chat");// modification for chatbot
const regulationsRoute = require('./routes/regulations');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/analyze', analyzeRoute);
app.use("/api/chat", chatRoutes); //modification for chatbot
app.use('/api/regulations', regulationsRoute);

app.get('/', (req, res) => {
    res.send('CityShield API is running');
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
        console.log(`Gemini Free Plan Rate Limiter: Active (15 RPM)`);
    });
}

module.exports = app;
