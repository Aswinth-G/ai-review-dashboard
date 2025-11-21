import Chart from "chart.js/auto";

export class UIDashboardRenderer {
  constructor() {
    this.statusEl = document.getElementById('status-message');
    this.selectManual = document.getElementById('product_id_manual');
    this.sentimentCtx = document.getElementById('sentimentChart')?.getContext('2d');
    this.phraseCtx = document.getElementById('phraseChart')?.getContext('2d');
    this.trendCtx = document.getElementById('trendChart')?.getContext('2d');
    this.sentimentChart = null;
    this.phraseChart = null;
    this.trendChart = null;
  }

  showStatus(msg, error = false) {
    this.statusEl.textContent = msg;
    this.statusEl.classList.toggle('bg-red-100', error);
    this.statusEl.classList.toggle('bg-green-100', !error);
    this.statusEl.classList.remove('hidden');
    setTimeout(() => this.statusEl.classList.add('hidden'), 4000);
  }

  populateProductIds(products) {
    console.log('populateProductIds called with:', products);
    console.log('selectManual element:', this.selectManual);
    
    if (!this.selectManual) {
      console.error('selectManual element not found!');
      return;
    }
    
    this.selectManual.innerHTML = '';
    products.forEach(p => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = `${p.id} - ${p.name}`;
      this.selectManual.appendChild(opt);
      console.log('Added option:', opt.textContent);
    });
    
    console.log('Dropdown populated with', this.selectManual.children.length, 'options');
  }

  renderProductSummary(productId, summary, productData) {
    console.log("Render product summary", productId, summary);
    this.renderSentimentChart(summary);
    this.renderKeyPhrasesChart(summary);
    this.renderTrendChart(summary);
  }

  renderReviews(reviews) {
    console.log("Render reviews", reviews);
    const reviewHistory = document.getElementById('review-history');
    reviewHistory.innerHTML = '';
    
    reviews.slice(0, 5).forEach(review => {
      const reviewCard = document.createElement('div');
      reviewCard.className = 'border rounded-lg p-4 bg-gray-50';
      
      const sentiment = review.analysis?.sentiment_label || 'NEUTRAL';
      const sentimentColor = sentiment === 'POSITIVE' ? 'text-green-600' : 
                           sentiment === 'NEGATIVE' ? 'text-red-600' : 'text-yellow-600';
      
      reviewCard.innerHTML = `
        <div class="flex justify-between items-start mb-2">
          <span class="font-semibold">Product ${review.product_id}</span>
          <span class="text-sm text-gray-500">${new Date(review.timestamp).toLocaleString()}</span>
        </div>
        <p class="text-gray-700 mb-2">${review.review_text}</p>
        <div class="flex items-center gap-2">
          <span class="text-sm font-medium">Sentiment:</span>
          <span class="text-sm ${sentimentColor} font-semibold">${sentiment}</span>
          <span class="text-sm text-gray-500">(${((review.analysis?.sentiment_score || 0.5) * 100).toFixed(1)}%)</span>
        </div>
      `;
      
      reviewHistory.appendChild(reviewCard);
    });
  }

  renderSentimentChart(summary) {
    if (this.sentimentChart) {
      this.sentimentChart.destroy();
    }

    const data = {
      labels: ['Positive', 'Negative', 'Neutral','Mixed'],
      datasets: [{
        data: [summary.positive, summary.negative, summary.neutral,summary.mixed],
        backgroundColor: ['#10B981', '#EF4444', '#F59E0B','#33ffff'],
        borderWidth: 0,
        cutout: '60%'
      }]
    };

    this.sentimentChart = new Chart(this.sentimentCtx, {
      type: 'doughnut',
      data: data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 20,
              usePointStyle: true
            }
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                const label = context.label || '';
                const value = context.parsed;
                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                return `${label}: ${percentage}%`;
              }
            }
          }
        }
      }
    });
  }

  renderKeyPhrasesChart(summary) {
    if (this.phraseChart) {
      this.phraseChart.destroy();
    }

    const phrases = summary.topKeyPhrases || [];
    const labels = phrases.map(p => p[0]);
    const data = phrases.map(p => p[1]);

    this.phraseChart = new Chart(this.phraseCtx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Number of Mentions',
          data: data,
          backgroundColor: '#3B82F6',
          borderColor: '#2563EB',
          borderWidth: 1
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          x: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Number of Mentions'
            }
          },
          y: {
            title: {
              display: true,
              text: 'Key Phrases'
            }
          }
        }
      }
    });
  }

  renderTrendChart(summary) {
    if (this.trendChart) {
      this.trendChart.destroy();
    }

    const trendData = summary.trendData || [];
    const labels = trendData.map(d => d.x);
    const data = trendData.map(d => d.y);

    this.trendChart = new Chart(this.trendCtx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Cumulative Sentiment Score',
          data: data,
          borderColor: '#3B82F6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#3B82F6',
          pointBorderColor: '#FFFFFF',
          pointBorderWidth: 2,
          pointRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          x: {
            title: {
              display: true,
              text: 'Time'
            }
          },
          y: {
            title: {
              display: true,
              text: 'Score (Positive - Negative)'
            },
            min: -5,
            max: 5
          }
        }
      }
    });
  }
}
