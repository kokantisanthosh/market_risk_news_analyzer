import { config } from "./config.js";
import { fetchHeadlines } from "./rssClient.js";
import { analyzeHeadline } from "./llmAnalyzer.js";
import { calculateGlobalRiskScore, getRiskLabel } from "./riskScore.js";
import { renderReport } from "./reportRenderer.js";

async function main() {
  const headlines = await fetchHeadlines(config.rssUrl, config.headlineLimit);

  const analyzedHeadlines = await Promise.all(
    headlines.map(async (headline) => {
      const analysis = await analyzeHeadline(headline);

      return {
        ...headline,
        ...analysis,
      };
    })
  );

  const globalRiskScore = calculateGlobalRiskScore(analyzedHeadlines);
  const globalRiskLabel = getRiskLabel(globalRiskScore);

  renderReport({
    headlines: analyzedHeadlines,
    globalRiskScore,
    globalRiskLabel,
  });
}

main().catch((error) => {
  console.error("Something went wrong:");
  console.error(error.message);
  process.exit(1);
});