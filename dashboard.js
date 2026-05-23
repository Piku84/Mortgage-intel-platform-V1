// Dashboard.js - Mortgage Intelligence Dashboard Core

let forecastChartInstance = null;
let currentScenario = 'baseline';

// Preloaded news database for late May 2026 U.S. mortgage news
const newsScenarios = {
  baseline: [
    { source: "FREDDIE MAC", title: "30-Year Fixed mortgage conforming average rises to 6.51% in late May 2026, marking a 9-month peak driven by stubborn core service inflation.", time: "5 mins ago", priority: "High Priority", priorityColor: "text-rose-600" },
    { source: "FANNIE MAE", title: "Fannie Mae updates housing forecasts, anticipating interest rates will hover near the 6.30% level through much of 2026, dampening volume projections.", time: "2 hours ago", priority: "Policy Guideline", priorityColor: "text-emerald-600" },
    { source: "BOND MARKETS", title: "10-Year U.S. Treasury note yields hold tight around 4.28% amidst geopolitical Middle East risk concerns and persistent yield volatility.", time: "4 hours ago", priority: "Macro Policy", priorityColor: "text-amber-600" },
    { source: "CFPB", title: "CFPB finalizes algorithmic safeguards on automated valuation models (AVMs) to prevent credit underwriting machine-learning biases.", time: "6 hours ago", priority: "Normal Priority", priorityColor: "text-slate-500" }
  ],
  hike: [
    { source: "FEDERAL RESERVE", title: "Fed hikes federal funds rate by 25 basis points in surprise move to combat sticky Q2 service inflation.", time: "Just now", priority: "Critical Alert", priorityColor: "text-rose-600 animate-pulse" },
    { source: "MORTGAGE NEWS DAILY", title: "Mortgage rates surge immediately following Fed announcement, crossing 6.85% average for conforming borrowers.", time: "45 mins ago", priority: "High Priority", priorityColor: "text-rose-600" },
    { source: "MBA ALERT", title: "Mortgage Bankers Association warns high rates will drive further industry mergers as retail margins contract.", time: "2 hours ago", priority: "M&A Alert", priorityColor: "text-amber-600" }
  ],
  cut: [
    { source: "FEDERAL RESERVE", title: "Federal Reserve cuts primary lending rate by 50 basis points to stimulate softening credit and labor markets.", time: "5 mins ago", priority: "Critical Alert", priorityColor: "text-emerald-600 animate-pulse" },
    { source: "MBA", title: "Refinancing application submissions surge 48% within hours of Fed rate cut announcement.", time: "1 hour ago", priority: "High Priority", priorityColor: "text-emerald-600" },
    { source: "IMB CONSOLIDATION", title: "Refinance volume spike provides buffer, but analysts expect depository M&A acquisitions to proceed as planned.", time: "3 hours ago", priority: "Industry Update", priorityColor: "text-slate-500" }
  ],
  inflation: [
    { source: "BLS REPORT", title: "Core CPI inflation prints at shocking 4.5% annualized, smashing economic targets and locking bond markets.", time: "15 mins ago", priority: "Critical Alert", priorityColor: "text-rose-600 animate-pulse" },
    { source: "BOND MARKETS", title: "10-Year US Treasury yield climbs to 4.85% as investors sell bonds expecting prolonged Fed rate levels.", time: "1 hour ago", priority: "High Priority", priorityColor: "text-rose-600" },
    { source: "DEFAULT ENGINE", title: "Default and foreclosure starts risk metrics rise as high borrowing cost stress indexes mortgage portfolios.", time: "3 hours ago", priority: "Risk Alert", priorityColor: "text-rose-600" }
  ]
};

// Preloaded briefing texts for late May 2026
const briefingTexts = {
  baseline: `
    <p class="font-semibold text-brand-700">Markets & Macro Summary (Late May 2026):</p>
    <p>U.S. mortgage rates have hit their highest level in 9 months, with the 30-year conforming fixed rate averaging 6.51% and 15-year terms hovering around 5.85%. Yield curves remain volatile, anchoring the 10-year U.S. Treasury note at 4.28% due to sticky service sector inflation prints.</p>
    <p class="font-semibold text-brand-700 mt-3">Default & M&A Warnings:</p>
    <p>Fannie Mae has lowered overall volume expectations, assuming 6.30% average rates for Q3. Higher borrowing costs continue to strain homebuyer budgets. Concurrently, independent mortgage banks (IMBs) are facing severe cost pressures, driving accelerated M&A activity.</p>
  `,
  hike: `
    <p class="font-semibold text-rose-700">Fed Rate Hike Warning:</p>
    <p>Following the surprise Fed rate hike, yields have surged across the curve. The 30-year conforming rate is expected to peak near 6.85% this week. Default risk indexes for variable-rate products have entered elevated bands.</p>
    <p class="font-semibold text-rose-700 mt-3">Action Plan:</p>
    <p>Prepare portfolios for heightened delinquency transitions in early-stage buckets. Commercial construction developer stress levels will climb. IMB consolidation will accelerate as capitalization costs spike by 35 bps.</p>
  `,
  cut: `
    <p class="font-semibold text-emerald-700">Refinance Wave & Consolidation Relief:</p>
    <p>A massive 50 bps cut triggers immediate relief. Average conforming rates drop to 5.95%. Portfolio retention must be prioritized as existing loans become prime candidates for refinancing.</p>
    <p class="font-semibold text-emerald-700 mt-3">Action Plan:</p>
    <p>While the rate cut eases near-term distress, the industry consolidation wave will proceed. Large depository institutions are positioned to acquire originators struggling with structural overhangs from Q1.</p>
  `,
  inflation: `
    <p class="font-semibold text-rose-700">Stagflation Risk & Pricing Shocks:</p>
    <p>Core CPI at 4.5% has frozen bond markets. Inflation expectations will push the 30-year fixed rate up to 7.30% as lenders add severe pricing overlays to protect secondary market margins.</p>
    <p class="font-semibold text-rose-700 mt-3">Action Plan:</p>
    <p>Review high-risk pricing adjustments. Underwriters must increase verification on variable incomes. Foreclosure starts forecast will increase by 12% over baseline models. M&A pipeline deals will see margin renegotiations.</p>
  `
};

// Initialize Dashboard
function initDashboard() {
  const ctx = document.getElementById('rateForecastChart').getContext('2d');
  
  // 6-Month Historical Data (Dec 25 to May 26) + Projections (Jun 26 to Aug 26)
  const months = ['Dec 25', 'Jan 26', 'Feb 26', 'Mar 26', 'Apr 26', 'May 26', 'Jun 26 (P)', 'Jul 26 (P)', 'Aug 26 (P)'];
  const fixedRates = [5.95, 6.12, 6.20, 6.35, 6.42, 6.51, null, null, null];
  const treasuryYields = [3.78, 3.92, 4.02, 4.14, 4.20, 4.28, null, null, null];
  
  // Future projection forecast lines
  const forecastRates = [null, null, null, null, null, 6.51, 6.45, 6.38, 6.30];

  forecastChartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: months,
      datasets: [
        {
          label: '30-Yr Fixed Rate Conforming (Historical)',
          data: fixedRates,
          borderColor: '#2563eb', // Fintech Blue
          backgroundColor: 'rgba(37, 99, 235, 0.05)',
          borderWidth: 3,
          tension: 0.3,
          fill: true,
          pointBackgroundColor: '#2563eb',
          pointRadius: 3,
        },
        {
          label: '10-Yr US Treasury Yield (Historical)',
          data: treasuryYields,
          borderColor: '#06b6d4', // Cyan
          backgroundColor: 'transparent',
          borderWidth: 2,
          tension: 0.3,
          borderDash: [2, 2],
          pointBackgroundColor: '#06b6d4',
          pointRadius: 2,
        },
        {
          label: 'Rate Forecast Projection',
          data: forecastRates,
          borderColor: '#a855f7', // Violet
          backgroundColor: 'transparent',
          borderWidth: 3,
          tension: 0.3,
          borderDash: [5, 5],
          pointBackgroundColor: '#a855f7',
          pointRadius: 4,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'top',
          labels: {
            color: '#475569',
            font: {
              family: 'Inter',
              size: 10,
              weight: '600'
            },
            boxWidth: 10,
            boxHeight: 10,
            padding: 12
          }
        },
        tooltip: {
          backgroundColor: '#ffffff',
          titleColor: '#0f172a',
          bodyColor: '#475569',
          borderColor: 'rgba(0, 0, 0, 0.08)',
          borderWidth: 1,
          padding: 8,
          bodyFont: {
            family: 'Inter',
            size: 11
          }
        }
      },
      scales: {
        x: {
          grid: {
            color: 'rgba(0, 0, 0, 0.04)',
          },
          ticks: {
            color: '#475569',
            font: {
              family: 'Inter',
              size: 9
            }
          }
        },
        y: {
          min: 3.0,
          max: 8.5,
          grid: {
            color: 'rgba(0, 0, 0, 0.04)',
          },
          ticks: {
            color: '#475569',
            font: {
              family: 'Inter',
              size: 9
            },
            stepSize: 0.5,
            callback: function(value) {
              return value.toFixed(1) + '%';
            }
          }
        }
      }
    }
  });

  // Run initial state load
  updateEconomicModel();
}

// Trigger macro-economic scenarios
function triggerScenario(scenario) {
  currentScenario = scenario;
  
  // Deactivate other buttons
  const buttons = ['baseline', 'hike', 'cut', 'inflation'];
  buttons.forEach(b => {
    const btn = document.getElementById(`btn-scenario-${b}`);
    if (!btn) return;
    if (b === scenario) {
      btn.className = "px-3 py-1.5 rounded-lg text-xs font-bold transition-all bg-white text-slate-900 shadow-xs border border-slate-200/50";
    } else if (b === 'inflation') {
      btn.className = "px-3 py-1.5 rounded-lg text-xs font-bold text-rose-500 hover:text-rose-600 transition-all";
    } else {
      btn.className = "px-3 py-1.5 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-900 transition-all";
    }
  });

  let cpi = 3.1, fed = 5.25, spread = 2.38;
  
  if (scenario === 'hike') {
    cpi = 3.4;
    fed = 5.75;
    spread = 2.65;
  } else if (scenario === 'cut') {
    cpi = 2.4;
    fed = 4.25;
    spread = 2.15;
  } else if (scenario === 'inflation') {
    cpi = 4.5;
    fed = 6.00;
    spread = 2.95;
  }

  // Update slider inputs
  document.getElementById("slider-cpi").value = cpi;
  document.getElementById("slider-fed").value = fed;
  document.getElementById("slider-spread").value = spread;

  // Run updates
  updateEconomicModel();
  refreshNews();
}

// Slider and Model updates
function updateEconomicModel() {
  const cpi = parseFloat(document.getElementById("slider-cpi").value);
  const fed = parseFloat(document.getElementById("slider-fed").value);
  const spread = parseFloat(document.getElementById("slider-spread").value);

  // Update text value labels
  document.getElementById("slider-val-cpi").textContent = cpi.toFixed(1) + '%';
  document.getElementById("slider-val-fed").textContent = fed.toFixed(2) + '%';
  document.getElementById("slider-val-spread").textContent = spread.toFixed(2) + '%';

  // Math equations for interest rates predictions
  const treasuryBase = fed * 0.7 + (cpi - 2.0) * 0.25 + 0.3;
  const core30YrRate = treasuryBase + spread * 0.95;

  // Update primary KPI card metrics
  document.getElementById("kpi-rate").textContent = core30YrRate.toFixed(2) + '%';
  document.getElementById("kpi-treasury").textContent = treasuryBase.toFixed(2) + '%';
  
  // Calculate Market Sentiment, Delinquencies, and Refinance probability
  let sentiment = "Stable";
  let delinquency = "1.84%";
  let refiProb = 50;
  let sentimentGaugeAngle = 0; // Rotate angle (30 to 150)
  
  if (core30YrRate < 6.2) {
    sentiment = "Bullish";
    refiProb = Math.min(95, Math.round(50 + (6.2 - core30YrRate) * 45));
    delinquency = "1.52% (Low)";
    sentimentGaugeAngle = 135;
  } else if (core30YrRate >= 6.2 && core30YrRate <= 6.8) {
    sentiment = "Moderate";
    refiProb = Math.max(25, Math.round(50 - (core30YrRate - 6.2) * 35));
    delinquency = "1.84% (Stable)";
    sentimentGaugeAngle = 80;
  } else {
    sentiment = "Bearish";
    refiProb = Math.max(5, Math.round(25 - (core30YrRate - 6.8) * 15));
    delinquency = "2.25% (Elevated)";
    sentimentGaugeAngle = 25;
  }

  document.getElementById("kpi-sentiment").textContent = sentiment === "Bullish" ? "Strong Bullish" : sentiment === "Moderate" ? "Moderate Bullish" : "High Risk Overlay";
  document.getElementById("kpi-delinquency").textContent = delinquency;
  
  // Update Refi Probability components
  document.getElementById("refi-prob-pct").textContent = `${refiProb}% (${refiProb > 70 ? 'High' : refiProb > 30 ? 'Moderate' : 'Low'})`;
  document.getElementById("refi-prob-pct").className = refiProb > 70 ? 'text-emerald-400 font-bold' : refiProb > 30 ? 'text-amber-400 font-bold' : 'text-rose-400 font-bold';
  document.getElementById("refi-prob-bar").style.width = `${refiProb}%`;
  document.getElementById("refi-prob-bar").className = `h-full rounded-full transition-all duration-700 ${refiProb > 70 ? 'bg-emerald-500' : refiProb > 30 ? 'bg-amber-500' : 'bg-rose-500'}`;

  // Rotate Sentiment Gauge elements
  document.getElementById("sentiment-gauge-lbl").textContent = sentiment === "Bullish" ? "High Bullish" : sentiment === "Moderate" ? "Moderate Bullish" : "High Risk Overlay";
  document.getElementById("sentiment-needle").style.transform = `rotate(${sentimentGaugeAngle - 90}deg)`;

  const greenGauge = "absolute inset-0 rounded-t-full border-[12px] border-t-emerald-500 border-r-emerald-500 border-l-transparent border-b-transparent transform rotate-[45deg] origin-bottom transition-all duration-700";
  const yellowGauge = "absolute inset-0 rounded-t-full border-[12px] border-t-amber-500 border-r-amber-500 border-l-transparent border-b-transparent transform rotate-[45deg] origin-bottom transition-all duration-700";
  const redGauge = "absolute inset-0 rounded-t-full border-[12px] border-t-rose-500 border-r-rose-500 border-l-transparent border-b-transparent transform rotate-[45deg] origin-bottom transition-all duration-700";

  document.getElementById("sentiment-gauge-fill").className = sentiment === "Bullish" ? greenGauge : sentiment === "Moderate" ? yellowGauge : redGauge;

  // Re-calculate the future chart trajectory
  if (forecastChartInstance) {
    const dataForecast = forecastChartInstance.data.datasets[2].data;
    
    // Future projections start on June 26 (index 6)
    dataForecast[5] = 6.51; // Pivot point
    for (let i = 6; i < 9; i++) {
      const step = i - 6;
      // Convergence towards core30YrRate
      const startingBase = 6.51;
      const projectedVal = startingBase + (core30YrRate - startingBase) * (step + 1) / 3;
      dataForecast[i] = projectedVal;
    }

    forecastChartInstance.update();
  }

  // Fire triggers to external panels (Default risk and M&A indicators)
  if (typeof updateCreditRiskEngine === "function") {
    updateCreditRiskEngine(core30YrRate, fed);
  }
  if (typeof updateMAEngine === "function") {
    updateMAEngine(core30YrRate, fed);
  }
}

// Refresh headlines & briefings
function refreshNews() {
  const icon = document.getElementById("news-refresh-icon");
  if (icon) {
    icon.classList.add("animate-spin");
    setTimeout(() => {
      icon.classList.remove("animate-spin");
    }, 850);
  }

  const container = document.getElementById("news-feed-container");
  const feed = newsScenarios[currentScenario] || newsScenarios.baseline;
  
  container.innerHTML = feed.map(news => `
    <div class="p-3.5 rounded-2xl bg-slate-50/60 border border-slate-200/60 hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 flex items-start gap-3 chat-bubble">
      <span class="px-2 py-1 rounded bg-brand-50 text-brand-700 border border-brand-100 text-[9px] font-bold mt-0.5 flex-shrink-0">${news.source}</span>
      <div>
        <h4 class="text-xs font-semibold text-slate-800 leading-relaxed">${news.title}</h4>
        <div class="flex gap-3 text-3xs text-slate-500 mt-2">
          <span>${news.time}</span>
          <span>•</span>
          <span class="flex items-center gap-0.5 ${news.priorityColor} font-semibold">
            <span class="w-1.5 h-1.5 rounded-full bg-current"></span> ${news.priority}
          </span>
        </div>
      </div>
    </div>
  `).join('');

  const briefingBox = document.getElementById("briefing-box");
  briefingBox.innerHTML = briefingTexts[currentScenario] || briefingTexts.baseline;
}
