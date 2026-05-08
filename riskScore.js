export function calculateGlobalRiskScore(headlines) {
  if (!Array.isArray(headlines) || headlines.length === 0) {
    return 0;
  }

  const totalSentiment = headlines.reduce((sum, headline) => {
    return sum + Number(headline.sentimentScore);
  }, 0);

  const averageSentiment = totalSentiment / headlines.length;

  return Number(averageSentiment.toFixed(2));
}

export function getRiskLabel(globalRiskScore) {
  if (globalRiskScore <= 3.5) {
    return "High Risk";
  }

  if (globalRiskScore <= 6.5) {
    return "Moderate Risk";
  }

  return "Low Risk";
}