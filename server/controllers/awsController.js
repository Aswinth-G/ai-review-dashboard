// server/controllers/awsController.js
import { analyzeSentimentAWS } from "../services/awsService.js";

export const analyzeReview = async (req, res) => {
  try {
    const { review_text } = req.body;
    if (!review_text) {
      return res.status(400).json({ error: "Missing review_text" });
    }

    // 1️⃣ Call AWS Comprehend service
    const result = await analyzeSentimentAWS(review_text);

    // 2️⃣ Extract useful info
    const sentiment = result.Sentiment || "NEUTRAL";

    // AWS v3 returns SentimentScore as {Positive, Negative, Neutral, Mixed}
    // We can map to the detected sentiment
    const score = result.SentimentScore?.[sentiment] || 0.5;

    // 3️⃣ Respond to client
    res.json({
      sentiment_label: sentiment.toUpperCase(),
      sentiment_score: score,
      summary: `Detected ${sentiment.toLowerCase()} sentiment (${(score * 100).toFixed(1)}%)`,
    });
  } catch (error) {
    console.error("AWS error:", error.message);
    res.status(500).json({
      sentiment_label: "NEUTRAL",
      sentiment_score: 0.5,
      summary: "AWS API error or fallback",
    });
  }
};
