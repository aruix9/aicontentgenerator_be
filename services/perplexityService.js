const axios = require("axios");

async function generateWithPerplexity(prompt) {

  const response = await axios.post(
    "https://api.perplexity.ai/chat/completions",
    {
      model: "sonar-small-chat",
      messages: [
        {
          role: "user",
          content: prompt
        }
      ]
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.PERPLEXITY_API_KEY}`,
        "Content-Type": "application/json"
      }
    }
  );

  return response.data.choices[0].message.content;
}

module.exports = { generateWithPerplexity };