const express = require("express");

const { buildPrompt } = require("../utils/promptBuilder");

const { generateWithOpenAI } = require("../services/openaiService");
const { generateWithGemini } = require("../services/geminiService");
const { generateWithPerplexity } = require("../services/perplexityService");

const router = express.Router();

router.post("/generate-content", async (req, res) => {

  try {

    const { brand, description, tone } = req.body;

    const prompt = buildPrompt({ brand, description, tone });

    const [openai, gemini, perplexity] = await Promise.all([
      generateWithOpenAI(prompt),
      generateWithGemini(prompt),
      generateWithPerplexity(prompt)
    ]);

    res.json({
      success: true,
      data: {
        openai,
        gemini,
        perplexity
      }
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "AI generation failed"
    });

  }

});

module.exports = router;