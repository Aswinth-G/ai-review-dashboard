import Review from "../models/Review.js";
import { analyzeSentimentAWS } from "../services/awsService.js";

export const addReview = async (req, res) => {
  try {
    const { product_id, review_text, user_id, timestamp, analysis } = req.body;

    // Call AWS Comprehend v3
    const sentimentResult = await analyzeSentimentAWS(review_text);

    // Map AWS v3 response to your schema
    const sentiment = sentimentResult.Sentiment || "NEUTRAL";
    const confidenceScores = sentimentResult.SentimentScore || {};

    const newReview = new Review({
      product_id: product_id,
      review_text: review_text,
      user_id: user_id,
      timestamp: timestamp || Date.now(),
      analysis: {
        sentiment_label: sentiment,
        sentiment_score: confidenceScores[sentiment] || 0.5,
        confidence_scores: confidenceScores,
        key_phrases: analysis?.key_phrases || [],
        summary: analysis?.summary || `Detected ${sentiment.toLowerCase()} sentiment with ${((confidenceScores[sentiment] || 0.5) * 100).toFixed(1)}% confidence`
      }
    });

    await newReview.save();

    res.json({ message: "Review added!", data: newReview });
  } catch (err) {
    console.error("Error adding review:", err);
    res.status(500).json({ error: err.message });
  }
};

export const getReviews = async (req, res) => {
  try {
    const { product_id } = req.query;
    let query = {};
    
    if (product_id) {
      query.product_id = parseInt(product_id);
    }
    
    const reviews = await Review.find(query).sort({ timestamp: -1 });
    res.json(reviews);
  } catch (err) {
    console.error("Error fetching reviews:", err);
    res.status(500).json({ error: err.message });
  }
};
