// credit_risk.js - Credit & Default Risk Analytics (Foreclosures, Bankruptcies & State Metrics)

let currentRateForRisk = 6.51;
let currentFedForRisk = 5.25;

// State database for delinquency metrics
const stateBaseData = [
  { code: "CA", name: "California", activeLoans: 285000, base30D: 3820, base90D: 940, leverageStresMultiplier: 1.15 },
  { code: "FL", name: "Florida", activeLoans: 210000, base30D: 3250, base90D: 810, leverageStresMultiplier: 1.08 },
  { code: "TX", name: "Texas", activeLoans: 245000, base30D: 3680, base90D: 920, leverageStresMultiplier: 1.05 },
  { code: "NY", name: "New York", activeLoans: 180000, base30D: 2610, base90D: 680, leverageStresMultiplier: 1.12 },
  { code: "IL", name: "Illinois", activeLoans: 125000, base30D: 1980, base90D: 490, leverageStresMultiplier: 1.02 },
  { code: "GA", name: "Georgia", activeLoans: 115000, base30D: 1720, base90D: 410, leverageStresMultiplier: 1.00 },
  { code: "OH", name: "Ohio", activeLoans: 95000,  base30D: 1480, base90D: 350, leverageStresMultiplier: 0.98 },
  { code: "PA", name: "Pennsylvania", activeLoans: 110000, base30D: 1650, base90D: 390, leverageStresMultiplier: 0.99 },
  { code: "NC", name: "North Carolina", activeLoans: 105000, base30D: 1510, base90D: 340, leverageStresMultiplier: 1.02 }
];

let activeStateMetrics = []; // Caches calculated state metrics for real-time searching

function initCreditRisk() {
  // Initial draw of metrics
  updateCreditRiskEngine(currentRateForRisk, currentFedForRisk);
}

// Calculate expected delinquency, foreclosure, and bankruptcy trends based on rates
function updateCreditRiskEngine(coreRate, fedRate) {
  currentRateForRisk = coreRate;
  currentFedForRisk = fedRate;

  // Delinquency ratios math modeling
  const rateFactor = coreRate / 6.51;
  const dq30 = Math.max(0.8, 1.45 * rateFactor * 0.95);
  const dq60 = Math.max(0.3, 0.58 * rateFactor * 1.02);
  const dq90 = Math.max(0.15, 0.39 * rateFactor * 1.1);

  // Absolute volume conversions (simulated monthly numbers)
  const foreclosureStarts = Math.round(24500 * Math.pow(rateFactor, 1.3));
  
  const bkCh7 = Math.round(22400 * Math.pow(rateFactor, 1.15));
  const bkCh13 = Math.round(15800 * Math.pow(rateFactor, 1.05));
  const bkCh11 = Math.round(700 * Math.pow(rateFactor, 1.4)); // Commercial stresses increase faster
  const bankruptciesTotal = bkCh7 + bkCh13 + bkCh11;

  // Render main Default Risk KPIs
  const kpiDq30 = document.getElementById("kpi-dq-30");
  const kpiDq90 = document.getElementById("kpi-dq-90");
  const kpiForeclosures = document.getElementById("kpi-foreclosures");
  const kpiBankruptcies = document.getElementById("kpi-bankruptcies");

  if (kpiDq30) kpiDq30.textContent = dq30.toFixed(2) + '%';
  if (kpiDq90) kpiDq90.textContent = dq90.toFixed(2) + '%';
  if (kpiForeclosures) kpiForeclosures.textContent = foreclosureStarts.toLocaleString('en-US');
  if (kpiBankruptcies) kpiBankruptcies.textContent = bankruptciesTotal.toLocaleString('en-US');

  // Update Delinquency Progress Bars
  const barDq30 = document.getElementById("bar-fill-dq30");
  const barDq60 = document.getElementById("bar-fill-dq60");
  const barDq90 = document.getElementById("bar-fill-dq90");

  const valDq30 = document.getElementById("bar-val-dq30");
  const valDq60 = document.getElementById("bar-val-dq60");
  const valDq90 = document.getElementById("bar-val-dq90");

  if (valDq30) valDq30.textContent = dq30.toFixed(2) + '%';
  if (valDq60) valDq60.textContent = dq60.toFixed(2) + '%';
  if (valDq90) valDq90.textContent = dq90.toFixed(2) + '%';

  // Map progress bars (maximum ranges: 30D = 3%, 60D = 1.5%, 90D = 1.0%)
  if (barDq30) barDq30.style.width = Math.min(100, (dq30 / 3) * 100) + '%';
  if (barDq60) barDq60.style.width = Math.min(100, (dq60 / 1.5) * 100) + '%';
  if (barDq90) barDq90.style.width = Math.min(100, (dq90 / 1.0) * 100) + '%';

  // Update bankruptcy breakdown cards
  const elCh7 = document.getElementById("val-bk-ch7");
  const elCh13 = document.getElementById("val-bk-ch13");
  const elCh11 = document.getElementById("val-bk-ch11");

  if (elCh7) elCh7.textContent = bkCh7.toLocaleString('en-US');
  if (elCh13) elCh13.textContent = bkCh13.toLocaleString('en-US');
  if (elCh11) elCh11.textContent = bkCh11.toLocaleString('en-US');

  // Dynamic Risk Alert Level
  const warningBadge = document.getElementById("foreclosure-warning-level");
  const riskRec = document.getElementById("defaults-risk-rec");

  if (warningBadge && riskRec) {
    if (coreRate < 6.0) {
      warningBadge.textContent = "Low Risk Profile";
      warningBadge.className = "text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full font-semibold";
      riskRec.textContent = `Borrowing costs at ${coreRate.toFixed(2)}% have stabilized loan servicing stresses. ARM reset portfolios show low fallout levels. Maintain standard default monitoring pipelines.`;
    } else if (coreRate >= 6.0 && coreRate <= 6.8) {
      warningBadge.textContent = "Moderate Risk Overlay";
      warningBadge.className = "text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-1 rounded-full font-semibold";
      riskRec.textContent = `Borrowing costs at ${coreRate.toFixed(2)}% are starting to strain adjustable-rate mortgages (ARMs) reset intervals. Advise portfolio managers to accelerate Loss Mitigation outreach templates for accounts transitioning past 45 days delinquent.`;
    } else {
      warningBadge.textContent = "High Default Alert";
      warningBadge.className = "text-xs bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2.5 py-1 rounded-full font-semibold animate-pulse";
      riskRec.textContent = `CRITICAL ALERT: Rates at ${coreRate.toFixed(2)}% are triggering accelerated foreclosure transitions. Consumer credit limits are stressed, with Chapter 11 builder filings up by 25%. Restructure loss mitigation units for immediate loan workout reviews.`;
    }
  }

  // Calculate and cache state wise metrics
  calculateStateMetrics(rateFactor);
  renderStateMetrics();
}

// Math calculation for state-wise delinquency counts
function calculateStateMetrics(rateFactor) {
  activeStateMetrics = stateBaseData.map(state => {
    // Highly leveraged states react faster to interest rate shifts (leverageStresMultiplier)
    const factor = Math.pow(rateFactor, 1.25 * state.leverageStresMultiplier);
    const count30D = Math.round(state.base30D * factor);
    const count90D = Math.round(state.base90D * factor);
    const totalCount = count30D + count90D;
    const delinquencyRate = (totalCount / state.activeLoans) * 100;
    
    let riskLevel = "Low";
    let riskClass = "text-emerald-700 bg-emerald-50 border-emerald-100";
    if (delinquencyRate > 2.0) {
      riskLevel = "High";
      riskClass = "text-rose-700 bg-rose-50 border-rose-100 animate-pulse";
    } else if (delinquencyRate >= 1.6 && delinquencyRate <= 2.0) {
      riskLevel = "Elevated";
      riskClass = "text-amber-700 bg-amber-50 border-amber-100";
    }

    return {
      ...state,
      count30D,
      count90D,
      totalCount,
      delinquencyRate,
      riskLevel,
      riskClass
    };
  });
}

// Render filtered state cards inside viewport grid
function renderStateMetrics(filterQuery = "") {
  const container = document.getElementById("state-delinquencies-container");
  const statusLabel = document.getElementById("state-list-status");
  if (!container) return;

  const query = filterQuery.toLowerCase().trim();
  let filtered = [];

  if (query === "") {
    // Show only top 5 states by active loan volume when search is empty
    filtered = [...activeStateMetrics]
      .sort((a, b) => b.activeLoans - a.activeLoans)
      .slice(0, 5);
    
    if (statusLabel) {
      statusLabel.textContent = "Showing top 5 states by servicing volume. Search to find others.";
    }
  } else {
    // Search the entire list of states when there is a search query
    filtered = activeStateMetrics.filter(state => 
      state.name.toLowerCase().includes(query) || state.code.toLowerCase().includes(query)
    );
    
    if (statusLabel) {
      statusLabel.textContent = `Showing search results matching: "${filterQuery}"`;
    }
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-10 text-center text-slate-500 text-xs font-medium">
        No states matching "${filterQuery}" were found in this servicing database.
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(state => `
    <div class="bg-slate-50/60 border border-slate-200/60 rounded-2xl p-4 flex flex-col justify-between hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 chat-bubble">
      <div>
        <div class="flex justify-between items-start border-b border-slate-100 pb-2 mb-3">
          <div>
            <h4 class="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <span class="px-1.5 py-0.5 rounded bg-brand-50 text-brand-600 text-[9px] font-extrabold">${state.code}</span>
              ${state.name}
            </h4>
            <span class="text-[9px] text-slate-500 font-semibold block mt-0.5">${state.activeLoans.toLocaleString()} active loans</span>
          </div>
          <span class="text-[9px] px-2 py-0.5 rounded-full font-bold border ${state.riskClass}">${state.riskLevel} Risk</span>
        </div>

        <div class="grid grid-cols-2 gap-2 text-slate-650 mb-3">
          <div class="p-2 rounded bg-white border border-slate-200/60">
            <span class="text-slate-500 text-[8px] font-bold uppercase tracking-wider block">30-Day Count</span>
            <span class="text-xs font-extrabold text-slate-850 block mt-0.5">${state.count30D.toLocaleString()}</span>
          </div>
          <div class="p-2 rounded bg-white border border-slate-200/60">
            <span class="text-slate-500 text-[8px] font-bold uppercase tracking-wider block">90-Day Count</span>
            <span class="text-xs font-extrabold text-slate-850 block mt-0.5">${state.count90D.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div class="flex justify-between items-center pt-2 border-t border-slate-100 text-2xs font-semibold">
        <span class="text-slate-500">Delinquency Rate</span>
        <span class="text-brand-600 font-bold">${state.delinquencyRate.toFixed(2)}%</span>
      </div>
    </div>
  `).join('');
}

// Search filter callback
function filterStates() {
  const query = document.getElementById("state-search-input").value;
  renderStateMetrics(query);
}
