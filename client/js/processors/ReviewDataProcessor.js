export class ReviewDataProcessor {
  getProductSummary(reviews) {
    const summary = {
      total: reviews.length,
      positive: 0,
      negative: 0,
      neutral: 0,
      mixed: 0,
      keyPhraseCounts: {},
      trendData: []
    };

    // Process each review
    reviews.forEach(review => {
      const sentiment = review.analysis?.sentiment_label || review.sentiment || 'NEUTRAL';

      if (sentiment === 'POSITIVE') summary.positive++;
      else if (sentiment === 'NEGATIVE') summary.negative++;
      else if (sentiment === 'MIXED') summary.mixed++;
      else summary.neutral++;

      // Extract key phrases from review text and analysis
      const keyPhrases = this.extractKeyPhrases(review);
      keyPhrases.forEach(phrase => {
        const key = phrase.toLowerCase().trim();
        if (key.length > 2) { // Filter out very short phrases
          summary.keyPhraseCounts[key] = (summary.keyPhraseCounts[key] || 0) + 1;
        }
      });
    });

    // Calculate percentages
    summary.positivePercent = summary.total > 0 ? (summary.positive / summary.total) * 100 : 0;
    summary.negativePercent = summary.total > 0 ? (summary.negative / summary.total) * 100 : 0;
    summary.neutralPercent = summary.total > 0 ? (summary.neutral / summary.total) * 100 : 0;
    summary.mixedPercent = summary.total > 0 ? (summary.mixed / summary.total) * 100 : 0;

    // Get top key phrases
    summary.topKeyPhrases = Object.entries(summary.keyPhraseCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    // Generate trend data
    let score = 0;
    const sorted = [...reviews].sort((a, b) => {
      const timeA = a.timestamp || a.createdAt || 0;
      const timeB = b.timestamp || b.createdAt || 0;
      return timeA - timeB;
    });

    sorted.forEach(review => {
      const sentiment = review.analysis?.sentiment_label || review.sentiment || 'NEUTRAL';
      if (sentiment === 'POSITIVE') score++;
      else if (sentiment === 'NEGATIVE') score--;
      
      const timestamp = review.timestamp || review.createdAt || Date.now();
      summary.trendData.push({
        x: new Date(timestamp).toLocaleTimeString(),
        y: score
      });
    });

    return summary;
  }

  extractKeyPhrases(review) {
    const phrases = [];
    const text = review.review_text || review.reviewText || '';
    
    // Extract from analysis if available
    if (review.analysis?.key_phrases) {
      phrases.push(...review.analysis.key_phrases);
    }
    
    // Extract common negative phrases from review text
    const negativePhrases = [
      'poor quality', 'terrible', 'useless', 'stopped working', 'battery life',
      'microphone', 'calls', 'charging', 'broken', 'defective', 'disappointed',
      'waste of money', 'not worth', 'bad experience', 'worst', 'awful'
    ];
    
    negativePhrases.forEach(phrase => {
      if (text.toLowerCase().includes(phrase.toLowerCase())) {
        phrases.push(phrase);
      }
    });
    
    // Extract from confidence scores if available
    if (review.analysis?.confidence_scores) {
      const scores = review.analysis.confidence_scores;
      if (scores.negative > 0.7) {
        phrases.push('negative sentiment');
      }
      if (scores.positive > 0.7) {
        phrases.push('positive sentiment');
      }
      if (scores.mixed > 0.7) {
        phrases.push('mixed sentiment');
      }
    }
    
    return phrases;
  }
}
