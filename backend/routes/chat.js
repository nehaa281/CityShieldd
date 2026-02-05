const express = require("express");
const { askGemini } = require("../utils/envApi");

const router = express.Router();

router.post("/", async (req, res) => {
    const { message, context } = req.body;

    const prompt = `
You are CityShield AI, a construction impact analyzer.

Page context: ${context}

User question: ${message}

Focus your answer on:
- environmental impact
- safety & compliance
- risk levels
- mitigation strategies
- government policies (India)

Be concise and actionable.
`;

    const reply = await askGemini(prompt);
    res.json({ reply });
});

module.exports = router; //file added for chatbot
