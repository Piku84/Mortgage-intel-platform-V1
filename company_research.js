// company_research.js - Company Research & Financial Dossier module

let companyChartInstance = null;

const lendersDatabase = {
  rocket: {
    code: "RM",
    name: "Rocket Mortgage",
    hq: "Detroit, MI",
    ceo: "Varun Krishna",
    founded: "1985",
    ownership: "Public (NYSE: RKT)",
    volume: "$120.4B",
    profit: "$1.2B",
    servicing: "$450.0B",
    employees: "14,500 staff",
    licenses: "50 States",
    branches: "120 Locations",
    nmls: "NMLS ID: #3030",
    outsourcing: "Domestic Focused",
    outsourcingDesc: "Retains primary underwriting, technology, and customer support within US hubs.",
    focus: [
      "Direct-to-consumer digital originations model dominance.",
      "Technology-driven underwriting speeds via automated portal.",
      "Proprietary customer retention algorithms targeting refi opportunities."
    ],
    strengths: [
      "Unrivaled brand marketing and consumer awareness channels.",
      "Highly scalable proprietary cloud-underwriting tech stack.",
      "Strong servicing cashflow backing loan retention campaigns."
    ],
    rating: "Stable liquidity rating supported by robust servicing portfolios asset cushions.",
    history: {
      years: ['2023', '2024', '2025'],
      purchase: [48.1, 57.8, 66.2], // In Billions
      refi: [72.3, 62.6, 54.2]
    }
  },
  uwm: {
    code: "UWM",
    name: "United Wholesale Mortgage",
    hq: "Pontiac, MI",
    ceo: "Mat Ishbia",
    founded: "1986",
    ownership: "Public (NYSE: UWMC)",
    volume: "$108.5B",
    profit: "$980M",
    servicing: "$385.0B",
    employees: "7,800 staff",
    licenses: "50 States",
    branches: "1 Campus (HQ)",
    nmls: "NMLS ID: #3038",
    outsourcing: "Zero Outsourcing",
    outsourcingDesc: "Strict local campus policy; 100% of staff, underwriting, and tech are Pontiac-based.",
    focus: [
      "Wholesale broker channel dominance with exclusive agreements.",
      "Fastest 15-day average closing turn times in wholesale space.",
      "Aggressive pricing credits for independent mortgage brokers."
    ],
    strengths: [
      "Exclusive long-term loyalty commitments from independent brokers.",
      "EASE automated portal enabling industry-leading processing speed.",
      "Substantial capital reserves supporting low margin broker credits."
    ],
    rating: "Strong wholesale capitalization. Margin volatility balanced by extreme volume capacity.",
    history: {
      years: ['2023', '2024', '2025'],
      purchase: [88.9, 92.2, 95.5],
      refi: [19.6, 16.3, 13.0]
    }
  },
  loandepot: {
    code: "LD",
    name: "loanDepot",
    hq: "Irvine, CA",
    ceo: "Frank Martell",
    founded: "2010",
    ownership: "Public (NYSE: LDI)",
    volume: "$42.6B",
    profit: "$140M",
    servicing: "$145.0B",
    employees: "4,900 staff",
    licenses: "50 States",
    branches: "85 Locations",
    nmls: "NMLS ID: #174457",
    outsourcing: "IT & Admin Support",
    outsourcingDesc: "Offshores select administrative IT services and call-support workflows.",
    focus: [
      "Diversified retail and joint venture builder originations.",
      "Digital loan processing via proprietary 'mello' ecosystem.",
      "Non-conforming and jumbo portfolio lending focus."
    ],
    strengths: [
      "Strategic alliances and exclusive joint-ventures with homebuilders.",
      "Highly integrated mello smart loan-origination platform.",
      "Strong retail presence in high-density purchase-money locations."
    ],
    rating: "Adequate cash reserves. Restructuring program active to expand purchase-money capture.",
    history: {
      years: ['2023', '2024', '2025'],
      purchase: [25.5, 29.0, 30.7],
      refi: [17.1, 13.6, 11.9]
    }
  },
  pennymac: {
    code: "PF",
    name: "Pennymac Financial Services",
    hq: "Westlake Village, CA",
    ceo: "David Spector",
    founded: "2008",
    ownership: "Public (NYSE: PFSI)",
    volume: "$98.1B",
    profit: "$810M",
    servicing: "$600.0B",
    employees: "3,800 staff",
    licenses: "50 States",
    branches: "15 Hub Locations",
    nmls: "NMLS ID: #37282",
    outsourcing: "Partial Offshore",
    outsourcingDesc: "Uses offshore hubs for certain bulk data entry, IT coding, and subservicing admin.",
    focus: [
      "Correspondent lending aggregation leader in volume share.",
      "Highly scalable subservicing business models.",
      "Government-backed (FHA/VA) agency overlays expert."
    ],
    strengths: [
      "Dominant market share in correspondent channel aggregation.",
      "Lowest operating cost structures per loan in subservicing.",
      "Deep relationships with Ginnie Mae, Fannie Mae, and Freddie Mac."
    ],
    rating: "Excellent liquidity position anchored by one of the largest servicing books in the U.S.",
    history: {
      years: ['2023', '2024', '2025'],
      purchase: [44.1, 51.0, 58.9],
      refi: [54.0, 47.1, 39.2]
    }
  },
  guild: {
    code: "GM",
    name: "Guild Mortgage Company",
    hq: "San Diego, CA",
    ceo: "Terry Schmidt",
    founded: "1960",
    ownership: "Public (NYSE: GHLD)",
    volume: "$19.4B",
    profit: "$88M",
    servicing: "$85.0B",
    employees: "3,600 staff",
    licenses: "49 States",
    branches: "310 Locations",
    nmls: "NMLS ID: #3274",
    outsourcing: "Zero Outsourcing",
    outsourcingDesc: "Maintains decentralized regional loan processors and local underwriting teams.",
    focus: [
      "First-time homebuyer focus with down payment assistance overlays.",
      "Community-centric physical branch origination models.",
      "Sustained regional servicing relationships retention."
    ],
    strengths: [
      "Deep local expertise in state down payment assistance programs (DPA).",
      "High-touch customer relationships driving repeat purchase volume.",
      "Ultra-low default ratios across regional servicing books."
    ],
    rating: "Robust retail branch margins. Exceptionally stable conforming portfolios default metrics.",
    history: {
      years: ['2023', '2024', '2025'],
      purchase: [17.1, 17.6, 18.0],
      refi: [2.3, 1.8, 1.4]
    }
  },
  mrcooper: {
    code: "MC",
    name: "Mr. Cooper Group",
    hq: "Dallas, TX",
    ceo: "Jay Bray",
    founded: "1994",
    ownership: "Public (NASDAQ: COOP)",
    volume: "$35.2B",
    profit: "$520M",
    servicing: "$1.1T",
    employees: "8,200 staff",
    licenses: "50 States",
    branches: "15 Regional Offices",
    nmls: "NMLS ID: #2119",
    outsourcing: "Offshore Servicing",
    outsourcingDesc: "Leverages large-scale business operations centers in India for call support and IT.",
    focus: [
      "Largest non-bank servicer in the United States by active accounts portfolio.",
      "Proprietary servicing platform optimization reducing operating costs per loan.",
      "Reciprocal originations channel targeting existing servicing customer refinance wave."
    ],
    strengths: [
      "Massive operational scale advantages driving lower servicing fees.",
      "Highly optimized AI-driven refinance recapture algorithms.",
      "Strong fee-income resilience during high interest rate cycles."
    ],
    rating: "Highly resilient servicing cashflow cushions. Low volatility risk profile.",
    history: {
      years: ['2023', '2024', '2025'],
      purchase: [14.2, 16.5, 18.2],
      refi: [21.0, 18.7, 17.0]
    }
  },
  chase: {
    code: "CH",
    name: "Chase Mortgage",
    hq: "New York, NY",
    ceo: "Mark O'Donovan",
    founded: "1799",
    ownership: "Subsidiary (NYSE: JPM)",
    volume: "$78.4B",
    profit: "$1.4B",
    servicing: "$580.0B",
    employees: "12,000 staff",
    licenses: "50 States",
    branches: "4,700 Bank Branches",
    nmls: "NMLS ID: #399798",
    outsourcing: "Global Sourcing",
    outsourcingDesc: "Integrates JPM's global business tech and operations centers (India, Philippines).",
    focus: [
      "Extensive depository branch originations capture from bank customers base.",
      "High-net-worth client relationship pricing and jumbo portfolio lending focus.",
      "Low cost of capital backing via consumer deposits treasury access."
    ],
    strengths: [
      "Fortress balance sheet providing cheap, deposit-funded capital.",
      "Ready-made client cross-selling opportunities across banking channels.",
      "Strong brand trust and extensive physical bank branch network."
    ],
    rating: "Exceptional fortress capitalization. Low cost of funds advantage.",
    history: {
      years: ['2023', '2024', '2025'],
      purchase: [58.2, 62.4, 68.0],
      refi: [20.2, 16.0, 10.4]
    }
  },
  fairway: {
    code: "FW",
    name: "Fairway Independent Mortgage",
    hq: "Madison, WI",
    ceo: "Steve Jacobson",
    founded: "1996",
    ownership: "Private",
    volume: "$28.6B",
    profit: "$110M",
    servicing: "$65.0B",
    employees: "5,400 staff",
    licenses: "50 States",
    branches: "650 Retail Branches",
    nmls: "NMLS ID: #2289",
    outsourcing: "Zero Outsourcing",
    outsourcingDesc: "Adheres to a 100% domestic retail branch processing and underwriting framework.",
    focus: [
      "Highly decentralized regional retail branches origination structure.",
      "Strong purchase-money business relationships with local real estate agents.",
      "Diverse lending suite (Conventional, FHA, USDA, and Jumbo overlays)."
    ],
    strengths: [
      "Deeply established local real-estate agent referral pipelines.",
      "Decentralized branch autonomy boosting local speed and flexibility.",
      "Renowned customer satisfaction scores and client referral rates."
    ],
    rating: "Stable purchase origination margins. Moderate servicing asset vulnerability.",
    history: {
      years: ['2023', '2024', '2025'],
      purchase: [24.8, 25.5, 26.2],
      refi: [3.8, 3.1, 2.4]
    }
  }
};

function initCompanyResearch() {
  const selector = document.getElementById("company-selector");
  if (!selector) return;

  // Populate company select options
  selector.innerHTML = Object.keys(lendersDatabase).map(key => `
    <option value="${key}">${lendersDatabase[key].name}</option>
  `).join('');

  // Initial render of first entry
  renderCompanyDossier("rocket");
}

function onCompanySelect() {
  const selector = document.getElementById("company-selector");
  renderCompanyDossier(selector.value);
}

function renderCompanyDossier(companyKey) {
  const data = lendersDatabase[companyKey];
  if (!data) return;

  // Text fields mappings
  document.getElementById("company-name").textContent = data.name;
  document.getElementById("company-hq").textContent = data.hq;
  document.getElementById("company-ceo").textContent = data.ceo;
  document.getElementById("company-founded").textContent = data.founded;
  document.getElementById("company-ownership").textContent = data.ownership;
  
  document.getElementById("company-volume").textContent = data.volume;
  document.getElementById("company-profit").textContent = data.profit;
  document.getElementById("company-servicing").textContent = data.servicing;
  
  document.getElementById("company-employees").textContent = data.employees;
  document.getElementById("company-licenses").textContent = data.licenses;
  document.getElementById("company-branches").textContent = data.branches;
  document.getElementById("company-outsourcing").textContent = data.outsourcing;
  document.getElementById("company-outsourcing-desc").textContent = data.outsourcingDesc;
  
  document.getElementById("company-nmls").textContent = data.nmls;
  document.getElementById("company-market-rating").textContent = data.rating;

  // Logo Badge customization
  const logo = document.getElementById("company-logo-badge");
  logo.textContent = data.code;

  // Primary Focus Bullet points
  const focusList = document.getElementById("company-focus-list");
  focusList.innerHTML = data.focus.map(item => `
    <li class="flex items-start gap-2">
      <span class="w-1.5 h-1.5 rounded-full bg-brand-500 mt-1.5 flex-shrink-0"></span>
      <span>${item}</span>
    </li>
  `).join('');

  // Core Strengths Bullet points
  const strengthsList = document.getElementById("company-strengths-list");
  if (strengthsList && data.strengths) {
    strengthsList.innerHTML = data.strengths.map(item => `
      <li class="flex items-start gap-2">
        <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0"></span>
        <span>${item}</span>
      </li>
    `).join('');
  }

  // Draw or update Chart.js bar chart
  updateTrendChart(data);
  
  lucide.createIcons();
}

function updateTrendChart(companyData) {
  const ctx = document.getElementById("companyTrendChart").getContext("2d");
  
  const years = companyData.history.years;
  const purchaseData = companyData.history.purchase;
  const refiData = companyData.history.refi;

  if (companyChartInstance) {
    // Update existing chart datasets
    companyChartInstance.data.datasets[0].data = purchaseData;
    companyChartInstance.data.datasets[1].data = refiData;
    companyChartInstance.update();
  } else {
    // Build new bar chart
    companyChartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: years,
        datasets: [
          {
            label: 'Purchase Loan Volume ($B)',
            data: purchaseData,
            backgroundColor: '#2563eb', // Fintech Blue
            borderRadius: 6,
            borderWidth: 0,
            barPercentage: 0.6,
          },
          {
            label: 'Refinance Loan Volume ($B)',
            data: refiData,
            backgroundColor: '#10b981', // Emerald Green
            borderRadius: 6,
            borderWidth: 0,
            barPercentage: 0.6,
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            stacked: true,
            grid: { display: false },
            ticks: {
              color: '#475569',
              font: { family: 'Inter', size: 10, weight: 'bold' }
            }
          },
          y: {
            stacked: true,
            grid: { color: 'rgba(0, 0, 0, 0.04)' },
            ticks: {
              color: '#475569',
              font: { family: 'Inter', size: 10 },
              callback: function(value) { return '$' + value + 'B'; }
            }
          }
        },
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: {
              color: '#475569',
              font: { family: 'Inter', size: 10, weight: '600' },
              boxWidth: 10,
              boxHeight: 10,
            }
          },
          tooltip: {
            backgroundColor: '#ffffff',
            titleColor: '#0f172a',
            bodyColor: '#475569',
            borderColor: 'rgba(0, 0, 0, 0.08)',
            borderWidth: 1,
            callbacks: {
              label: function(context) {
                return ` ${context.dataset.label.split(' ')[0]}: $${context.parsed.y} Billion`;
              }
            }
          }
        }
      }
    });
  }
}
