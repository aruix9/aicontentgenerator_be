const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function generateWithOpenAI(prompt) {
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "You are a professional copywriter." },
      { role: "user", content: prompt }
    ],
    temperature: 0.8
  });

  return response.choices[0].message.content;
}

module.exports = { generateWithOpenAI };