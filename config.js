import "dotenv/config";

const requiredEnvVars = ["OPENAI_API_KEY"];

for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    throw new Error(`Missing required environment variable: ${envVar}`);
  }
}

export const config = {
  openAiApiKey: process.env.OPENAI_API_KEY,

  rssUrl:
    "https://news.google.com/rss/search?q=markets%20OR%20economy%20OR%20stocks%20OR%20inflation&hl=en-US&gl=US&ceid=US:en",

  headlineLimit: 5,

  model: "gpt-5-mini",
};