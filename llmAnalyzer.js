import OpenAI from "openai";
import { config } from "./config.js";
import { marketHeadlineAnalysisSchema } from "./analysisSchema.js";

const client = new OpenAI({
  apiKey: config.openAiApiKey,
});

export async function analyzeHeadline(headline) {
  const response = await client.responses.create({
    model: config.model,
    input: [
      {
        role: "system",
        content:
          "You are a financial news analyst. Analyze market headlines conservatively. Return only structured JSON that matches the provided schema.",
      },
      {
        role: "user",
        content: buildPrompt(headline),
      },
    ],
    text: {
      format: {
        type: "json_schema",
        name: "market_headline_analysis",
        strict: true,
        schema: marketHeadlineAnalysisSchema,
      },
    },
  });

  return JSON.parse(response.output_text);
}

function buildPrompt(headline) {
  return `
Analyze this market headline.

Headline: ${headline.title}
Source: ${headline.source}
Published At: ${headline.publishedAt ?? "Unknown"}

Return:
- sentimentScore from 1 to 10
- marketUrgencyCategory as Low, Medium, or High
- reasoning as one concise sentence
`.trim();
}