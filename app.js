// App.js - Application Router and Global Shell Driver

document.addEventListener("DOMContentLoaded", () => {
  // Initialize icons
  lucide.createIcons();
  
  // Set current date
  updateDate();
  
  // Initialize modules
  initDashboard();
  initCreditRisk();
  initMATracker();
  initCompanyResearch();
});

// Switch active screen tabs
function switchTab(tabId) {
  const tabs = ['dashboard', 'defaults', 'ma', 'research'];
  
  tabs.forEach(t => {
    const screen = document.getElementById(`screen-${t}`);
    const navBtn = document.getElementById(`nav-${t}`);
    
    if (t === tabId) {
      screen.classList.remove('hidden');
      if (navBtn) {
        navBtn.className = "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 bg-brand-50 text-brand-700 border border-brand-100 shadow-sm shadow-brand-100/50";
      }
    } else {
      screen.classList.add('hidden');
      if (navBtn) {
        navBtn.className = "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-transparent";
      }
    }
  });

  // Highlight mobile nav button active styles if dropdown menu is up
  const mobileButtons = document.querySelectorAll(".mobile-nav-btn");
  const tabNames = ['dashboard', 'defaults', 'ma', 'research'];
  
  mobileButtons.forEach((btn, index) => {
    const active = tabNames[index] === tabId;
    btn.className = `mobile-nav-btn w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold ${
      active ? 'bg-brand-50 text-brand-700 border border-brand-100' : 'text-slate-600 border border-transparent'
    }`;
  });
}

// Toggle mobile menu visibility
function toggleMobileMenu() {
  const mobileMenu = document.getElementById("mobile-menu");
  const menuIcon = document.getElementById("mobile-menu-icon");
  const isHidden = mobileMenu.classList.contains("hidden");
  
  if (isHidden) {
    mobileMenu.classList.remove("hidden");
    menuIcon.setAttribute("data-lucide", "x");
  } else {
    mobileMenu.classList.add("hidden");
    menuIcon.setAttribute("data-lucide", "menu");
  }
  lucide.createIcons();
}

// Set human readable system date
function updateDate() {
  const dateElement = document.getElementById("current-date-time");
  if (!dateElement) return;
  
  const now = new Date("2026-05-23T11:36:00+05:30"); // Align with user's system time context
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  dateElement.textContent = now.toLocaleDateString('en-US', options);
}
