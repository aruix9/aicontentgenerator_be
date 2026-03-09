function buildPrompt({ brand, description, tone }) {
  return `
You are a professional brand copywriter.

Brand: ${brand}

Description:
${description}

Tone:
${tone}

Generate new unique marketing content for this brand.

Rules:
- Keep it brand aligned
- Make it engaging
- Avoid generic AI sounding phrases
- Output clean text only
`;
}

module.exports = { buildPrompt };