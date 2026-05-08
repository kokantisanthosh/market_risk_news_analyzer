export const marketHeadlineAnalysisSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    sentimentScore: {
      type: "number",
      minimum: 1,
      maximum: 10,
      description:
        "A score from 1 to 10. 1 means very negative for markets, 10 means very positive for markets.",
    },
    marketUrgencyCategory: {
      type: "string",
      enum: ["Low", "Medium", "High"],
      description:
        "How urgently market participants should pay attention to this headline.",
    },
    reasoning: {
      type: "string",
      description:
        "One concise sentence explaining the sentiment and urgency classification.",
    },
  },
  required: ["sentimentScore", "marketUrgencyCategory", "reasoning"],
};