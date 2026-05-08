export function renderReport({ headlines, globalRiskScore, globalRiskLabel }) {
  console.log("\nLatest Market Headlines\n");

  headlines.forEach((headline, index) => {
    console.log(`${index + 1}. ${headline.title}`);
    console.log(`   Source: ${headline.source}`);

    if (headline.publishedAt) {
      console.log(`   Published: ${headline.publishedAt}`);
    }

    console.log(`   Sentiment Score: ${headline.sentimentScore}/10`);
    console.log(`   Market Urgency: ${headline.marketUrgencyCategory}`);
    console.log(`   Reasoning: ${headline.reasoning}`);
    console.log(`   Link: ${headline.link}`);
    console.log("");
  });

  console.log("Global Risk Score");
  console.log(`Score: ${globalRiskScore}/10`);
  console.log(`Category: ${globalRiskLabel}`);
  console.log("");
}