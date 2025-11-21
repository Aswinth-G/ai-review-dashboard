import { ReviewAPIService } from '../services/ReviewAPIService.js';
import { ReviewDataProcessor } from '../processors/ReviewDataProcessor.js';
import { UIDashboardRenderer } from '../renderers/UIDashboardRenderer.js';

export class ReviewController {
  constructor(productData) {
    this.productData = productData;
    this.apiService = new ReviewAPIService();
    this.dataProcessor = new ReviewDataProcessor();
    this.renderer = new UIDashboardRenderer();
    this.userId = crypto.randomUUID();
    this.manualForm = document.getElementById('manual-analysis-form');
    this.analyzeButton = document.getElementById('analyze-button');
    this.initialProductId = 1001;
  }

  async loadAndDisplayReviews(productId) {
    this.renderer.showStatus(`Fetching Product ${productId} data...`);
    const reviews = await this.apiService.getReviews(productId);
    const summary = this.dataProcessor.getProductSummary(reviews);
    this.renderer.renderProductSummary(productId, summary, this.productData);
    this.renderer.renderReviews(reviews);
  }

  async handleManualAnalysis(event) {
    event.preventDefault();
    const productId = this.manualForm.product_id_manual.value;
    const reviewText = this.manualForm.review_text_manual.value.trim();

    this.renderer.showStatus("Analyzing review...");
    this.analyzeButton.disabled = true;

    const analysis = await this.apiService.analyzeReview(reviewText);
    const review = {
      product_id: parseInt(productId),
      review_text: reviewText,
      user_id: this.userId,
      timestamp: Date.now(),
      analysis
    };
    await this.apiService.addReview(review);
    await this.loadAndDisplayReviews(productId);
    this.analyzeButton.disabled = false;
    this.manualForm.review_text_manual.value = '';
  }

  init() {
    console.log('ReviewController init called');
    console.log('productData:', this.productData);
    console.log('renderer:', this.renderer);
    this.renderer.populateProductIds(this.productData);
    this.manualForm.addEventListener('submit', e => this.handleManualAnalysis(e));
    this.loadAndDisplayReviews(this.initialProductId);
  }
}
