import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  product_id: { type: Number, required: true },
  review_text: { type: String, required: true },
  user_id: { type: String, required: true },
  timestamp: { type: Number, default: Date.now },
  analysis: {
    sentiment_label: { type: String, default: 'NEUTRAL' },
    sentiment_score: { type: Number, default: 0.5 },
    confidence_scores: {
      positive: { type: Number, default: 0 },
      negative: { type: Number, default: 0 },
      neutral: { type: Number, default: 0 },
      mixed: { type: Number, default: 0 }
    },
    key_phrases: [{ type: String }],
    summary: { type: String, default: '' }
  },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Review", reviewSchema);
