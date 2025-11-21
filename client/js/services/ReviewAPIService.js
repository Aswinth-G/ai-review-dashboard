export class ReviewAPIService {
  constructor() {
    console.log("✅ ReviewAPIService initialized");
  }

  async getReviews(productId) {
    const url = productId ? `/api/reviews?product_id=${productId}` : '/api/reviews';
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (err) {
      console.error("❌ Fetch error:", err);
      return [];
    }
  }

  async addReview(reviewData) {
    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reviewData),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (err) {
      console.error("❌ Add review error:", err);
      throw err;
    }
  }

  async analyzeReview(reviewText) {
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ review_text: reviewText }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (err) {
      console.error("❌ Analyze API error:", err);
      return {
        sentiment_label: 'NEUTRAL',
        sentiment_score: 0.5,
        key_phrases: ['API Error/Fallback'],
        summary: 'Neutral mock due to failure'
      };
    }
  }
}
