// ma_tracker.js - M&A & Industry Lender Consolidation Core

let currentRateForMA = 6.51;
let currentFedForMA = 5.25;

// Mock database for M&A alerts based on economic cycles
const maScenarioAlerts = {
  baseline: [
    { title: "Sovereign Federal Bank acquires Apex Conforming Group in a $420M merger deal to expand retail branches footprint.", time: "1 hour ago", category: "Depository Merger" },
    { title: "Independent Mortgage Bank (IMB) 'Apex Lending' shuts wholesale division, selling $2.4B servicing portfolio to Horizon Credit Union.", time: "3 hours ago", category: "Asset Acquisition" },
    { title: "Mid-tier retail originators Union Home and Starlight Finance announce merger to mitigate secondary market operating costs.", time: "1 day ago", category: "Horizontal Merger" }
  ],
  hike: [
    { title: "IMB Liquidity Stress: Three independent brokers suspend operations, entering immediate acquisition talks with depository lenders.", time: "10 mins ago", category: "Distressed Acquisition" },
    { title: "National Union Bank acquires Paramount Mortgage branch networks in distressed capital restructuring transaction.", time: "2 hours ago", category: "Asset Acquisition" },
    { title: "Consolidation Surge: Wholesale mortgage pipeline margins drop to 45 bps, forcing smaller servicing portfolios sales.", time: "4 hours ago", category: "Market Alert" }
  ],
  cut: [
    { title: "Sovereign Federal Bank proceeds with Apex Conforming transaction, leveraging lower rates to accelerate integration.", time: "1 hour ago", category: "Corporate Merger" },
    { title: "Venture Capital injection: FinTech mortgage platform 'Lendly' acquires regional broker servicing licenses.", time: "5 hours ago", category: "Technology Acquisition" },
    { title: "Horizon Credit Union expands wholesale warehouse lines of credit following Fed easing rate decision.", time: "1 day ago", category: "Credit Expansion" }
  ],
  inflation: [
    { title: "Warehouse Credit Crunch: Non-depository lenders face pricing shocks, leading to urgent consolidation inquiries.", time: "20 mins ago", category: "Distressed Merger" },
    { title: "Mega Depository Merger: Metro Savings Bancorp acquires regional broker network 'Pioneer Loans' in cash transaction.", time: "3 hours ago", category: "Asset Acquisition" },
    { title: "Wholesale Margin Compression: Margin drops to record low 35 bps, accelerating consolidation of non-bank brokers.", time: "6 hours ago", category: "Market Stress" }
  ]
};

function initMATracker() {
  updateMAEngine(currentRateForMA, currentFedForMA);
  refreshMALog();
}

// Calculate shifting market shares and deal counts based on rates
function updateMAEngine(coreRate, fedRate) {
  currentRateForMA = coreRate;
  currentFedForMA = fedRate;

  // Under high interest rates, Depository Banks (with low cost depositories) capture more market share.
  // Independent Mortgage Banks (IMBs) struggle to finance warehouse lines, losing share.
  const rateOffset = (coreRate - 6.51) * 6; // Shift factor
  const baseDepository = 42;
  const baseIMB = 58;

  const calculatedDepository = Math.round(Math.min(65, Math.max(25, baseDepository + rateOffset)));
  const calculatedIMB = 100 - calculatedDepository;

  // Deal volumes calculations
  const rateFactor = coreRate / 6.51;
  const totalMergers = Math.round(24 * Math.pow(rateFactor, 1.2));
  
  let consolidationLevel = "Moderate";
  if (coreRate < 6.0) {
    consolidationLevel = "Stable/Normal";
  } else if (coreRate >= 6.0 && coreRate <= 6.8) {
    consolidationLevel = "Accelerating";
  } else {
    consolidationLevel = "Critical Stresses";
  }

  // Update elements
  const elImbShare = document.getElementById("val-imb-share");
  const elDepositoryShare = document.getElementById("val-depository-share");
  const barImb = document.getElementById("bar-imb-share");
  const barDepository = document.getElementById("bar-depository-share");

  if (elImbShare) elImbShare.textContent = calculatedIMB + '%';
  if (elDepositoryShare) elDepositoryShare.textContent = calculatedDepository + '%';
  
  if (barImb) barImb.style.width = calculatedIMB + '%';
  if (barDepository) barDepository.style.width = calculatedDepository + '%';

  const elTotalDeals = document.getElementById("ma-total-count");
  const elLevel = document.getElementById("ma-consolidation-level");

  if (elTotalDeals) elTotalDeals.textContent = `${totalMergers} Transactions`;
  if (elLevel) {
    elLevel.textContent = consolidationLevel;
    if (consolidationLevel === "Critical Stresses") {
      elLevel.className = "text-rose-600 font-extrabold text-sm animate-pulse";
    } else if (consolidationLevel === "Accelerating") {
      elLevel.className = "text-amber-600 font-extrabold text-sm";
    } else {
      elLevel.className = "text-emerald-600 font-extrabold text-sm";
    }
  }
}

// Refresh alerts log
function refreshMALog() {
  const icon = document.getElementById("ma-refresh-icon");
  if (icon) {
    icon.classList.add("animate-spin");
    setTimeout(() => {
      icon.classList.remove("animate-spin");
    }, 850);
  }

  // Choose the scenario list based on dashboard.js current scenario
  // Access global currentScenario from window or fallback to baseline
  const activeScenario = (typeof currentScenario !== "undefined") ? currentScenario : 'baseline';
  const alerts = maScenarioAlerts[activeScenario] || maScenarioAlerts.baseline;

  const container = document.getElementById("ma-alerts-container");
  if (container) {
    container.innerHTML = alerts.map(alert => `
      <div class="p-3.5 rounded-2xl bg-slate-50/60 border border-slate-200/60 hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 flex justify-between items-start gap-4 chat-bubble">
        <div class="space-y-1">
          <span class="text-[9px] font-bold text-brand-600 uppercase tracking-wider block">${alert.category}</span>
          <h4 class="text-xs font-semibold text-slate-800 leading-relaxed">${alert.title}</h4>
          <span class="text-3xs text-slate-500 block">${alert.time}</span>
        </div>
        <div class="p-1.5 rounded bg-brand-50 text-brand-600 border border-brand-100 flex-shrink-0">
          <i data-lucide="building" class="w-3.5 h-3.5"></i>
        </div>
      </div>
    `).join('');
    
    lucide.createIcons();
  }
}

// Hook M&A refresh into news scenario changes in dashboard.js
// Override refreshNews to also trigger refreshMALog
const originalRefreshNews = refreshNews;
refreshNews = function() {
  originalRefreshNews();
  refreshMALog();
};
