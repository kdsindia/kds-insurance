// layout.js - KDS Insurance Services Master Header, Callback Modal, Floating Button & Footer
document.addEventListener("DOMContentLoaded", function () {
  const headerHTML = `
  <div class="bg-brand-dark text-white text-xs py-2 px-3 sm:px-4 border-b border-brand-lightBlue no-print">
    <div class="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
      <div class="flex items-center gap-2">
        <span class="bg-brand-gold text-brand-dark font-black px-2 py-0.5 rounded text-[10px] tracking-wider uppercase">Authorized Insurance Agent</span>
        <span class="text-slate-200"><i class="fa-solid fa-user-tie text-brand-gold mr-1"></i> <strong>MANOHER SINGH</strong> | Insurance Advisory Point</span>
      </div>
      <div class="flex items-center gap-2 sm:gap-3 text-slate-200 flex-wrap justify-center">
        <a href="tel:8440096343" class="hover:text-brand-gold font-bold transition flex items-center gap-1.5">
          <i class="fa-solid fa-phone text-brand-gold"></i> 8440096343
        </a>
        <span class="text-slate-600">|</span>
        <a href="https://wa.me/918440096343?text=Namaste%20Manoher%20Singh%20ji%2C%20mujhe%20Insurance%20ki%20jaankari%20chahiye" target="_blank" class="hover:text-emerald-300 text-emerald-400 font-bold flex items-center gap-1">
          <i class="fa-brands fa-whatsapp text-sm"></i> WhatsApp
        </a>
        <span class="text-slate-600 hidden md:inline">|</span>
        <span class="text-slate-400 text-[11px] hidden md:inline"><i class="fa-solid fa-location-dot text-rose-400"></i> Malwara, Raniwara (Raj.)</span>
      </div>
    </div>
  </div>

  <header class="bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200 sticky top-0 z-40 no-print">
    <div class="max-w-7xl mx-auto px-3 sm:px-4 py-2.5 flex flex-wrap justify-between items-center gap-2">
      <!-- Logo -->
      <a href="index.html" class="flex items-center gap-1.5 shrink-0">
        <img src="logo.png" onerror="this.style.display='none'; document.getElementById('kdsLogoFallback').style.display='flex';" class="h-8 sm:h-10 w-auto max-w-[140px] object-contain rounded-lg" alt="KDS INSURANCE" />
        <div id="kdsLogoFallback" class="hidden items-center gap-1.5">
          <div class="w-8 h-8 rounded-xl bg-brand-navy flex items-center justify-center text-brand-gold font-black text-sm">KDS</div>
          <div>
            <span class="text-xs sm:text-sm font-black text-brand-navy leading-none block">KDS <span class="text-brand-gold">INSURANCE</span></span>
            <span class="text-[8px] text-slate-500 font-bold">Manoher Singh</span>
          </div>
        </div>
      </a>

      <!-- Center Navigation: Plans (Products) + Guides Dropdowns -->
      <nav class="flex flex-wrap items-center gap-1.5 text-xs font-bold">
        <a href="index.html" class="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-brand-navy transition">Home</a>

        <!-- PLANS / PRODUCTS MULTI-LEVEL DROPDOWN -->
        <div class="relative group">
          <a href="plans.html" class="px-3 py-1.5 rounded-xl bg-brand-navy text-white font-black flex items-center gap-1.5 shadow-xs hover:bg-brand-lightBlue transition">
            <i class="fa-solid fa-layer-group text-brand-gold"></i> <span>Plans / Products</span> <i class="fa-solid fa-chevron-down text-[10px]"></i>
          </a>
          <div class="absolute left-0 top-full pt-2 w-64 hidden group-hover:block z-50">
            <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 p-2 space-y-1 text-left">
              <a href="plans.html" class="block px-3 py-2 rounded-xl bg-slate-50 hover:bg-blue-50 text-brand-navy font-black">🌟 सभी उत्पाद / All Products</a>
              
              <!-- LIFE SUB-MENU -->
              <div class="relative group/life">
                <a href="plans-life.html" class="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-blue-50 text-brand-navy font-black">
                  <span>🛡️ Life Insurance (जीवन बीमा)</span>
                  <i class="fa-solid fa-chevron-right text-[10px] text-slate-400"></i>
                </a>
                <div class="absolute left-full top-0 pl-1.5 w-64 hidden group-hover/life:block">
                  <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 p-2 space-y-1">
                    <a href="plans-lic.html" class="block px-3 py-1.5 rounded-xl bg-blue-50 text-brand-navy font-black">🌟 LIC - सभी / All Plans</a>
                    <a href="plans-lic-endowment.html" class="block px-3 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700">💰 बचत व एंडोमेंट / Endowment</a>
                    <a href="plans-lic-money-back.html" class="block px-3 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700">🔄 मनी बैक / Money Back</a>
                    <a href="plans-lic-whole-life.html" class="block px-3 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700">♾️ आजीवन आय / Whole Life</a>
                    <a href="plans-lic-term.html" class="block px-3 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700">🛡️ टर्म प्लान / Pure Term</a>
                    <a href="plans-lic-pension.html" class="block px-3 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700">👴 पेंशन प्लान / Pension</a>
                    <a href="plans-lic-ulip.html" class="block px-3 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700">📈 शेयर मार्केट / ULIP</a>
                    <a href="plans-lic-health.html" class="block px-3 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700">🎗️ कैंसर व हेल्थ / Health</a>
                    <div class="border-t border-slate-100 my-1"></div>
                    <a href="plans-csc.html" class="block px-3 py-1.5 rounded-xl bg-amber-50 text-amber-900 font-black">🏛️ CSC / Other Life Plans</a>
                  </div>
                </div>
              </div>

              <a href="plans-motor.html" class="block px-3 py-2 rounded-xl hover:bg-emerald-50 text-emerald-900 font-black">🚗 Motor Insurance (वाहन)</a>
              <a href="plans-health.html" class="block px-3 py-2 rounded-xl hover:bg-rose-50 text-rose-900 font-black">❤️ Health Insurance (स्वास्थ्य)</a>
              <a href="plans-misc.html" class="block px-3 py-2 rounded-xl hover:bg-amber-50 text-amber-900 font-black">🐄 Misc. (पशु / दुकान / किसान)</a>
            </div>
          </div>
        </div>

        <!-- GUIDES DROPDOWN -->
        <div class="relative group">
          <a href="guides.html" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-brand-navy font-bold flex items-center gap-1.5 transition">
            <i class="fa-solid fa-book-open text-brand-lightBlue"></i> <span>Guides (गाइड)</span> <i class="fa-solid fa-chevron-down text-[10px]"></i>
          </a>
          <div class="absolute left-0 top-full pt-2 w-64 hidden group-hover:block z-50">
            <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 p-2 space-y-1 text-left">
              <a href="guides.html" class="block px-3 py-2 rounded-xl bg-blue-50 text-brand-navy font-black">📚 सभी बीमा गाइड (Main Hub)</a>
              <a href="lic-jeevan-labh-vs-jeevan-anand.html" class="block px-3 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700">• जीवन लाभ vs जीवन आनंद</a>
              <a href="term-vs-endowment.html" class="block px-3 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700">• टर्म प्लान vs बचत प्लान</a>
              <a href="child-education-plan.html" class="block px-3 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700">• बच्चों की शिक्षा (अमृतबाल)</a>
              <a href="lic-policy-loan-surrender.html" class="block px-3 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700">• पॉलिसी लोन व सरेंडर नियम</a>
              <a href="motor-insurance.html" class="block px-3 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700">• मोटर बीमा गाइड</a>
              <a href="car-zero-dep-guide.html" class="block px-3 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700">• कार जीरो डेप (0-Dep) गाइड</a>
              <a href="health-insurance.html" class="block px-3 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700">• हेल्थ व कैशलेस गाइड</a>
              <a href="cattle-shop-insurance.html" class="block px-3 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700">• पशु व दुकान बीमा गाइड</a>
              <div class="border-t border-slate-100 my-1"></div>
              <a href="tax-calculator.html" class="block px-3 py-1.5 rounded-xl hover:bg-emerald-50 text-emerald-900 font-bold">💸 टैक्स बचत कैलकुलेटर (80C/D)</a>
              <a href="claim-checklist.html" class="block px-3 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700 font-bold">📋 क्लेम डॉक्यूमेंट चेकलिस्ट</a>
              <a href="faq.html" class="block px-3 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700 font-bold">❓ सवाल-जवाब (FAQ)</a>
              <a href="contact.html" class="block px-3 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700 font-bold">📍 संपर्क करें (Contact)</a>
            </div>
          </div>
        </div>
      </nav>

      <!-- Right Action Buttons: Claim, Due Check, About, Callback, Login -->
      <div class="flex items-center gap-1.5 shrink-0 text-xs font-black">
        <a href="claim.html" class="bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-1.5 rounded-xl transition flex items-center gap-1 shadow-xs">
          <i class="fa-solid fa-shield-halved text-amber-300"></i> <span>Claim</span>
        </a>
        <a href="premium-check.html" class="bg-amber-100 hover:bg-amber-200 text-amber-950 px-2.5 py-1.5 rounded-xl border border-amber-300 transition flex items-center gap-1 shadow-xs">
          <i class="fa-solid fa-receipt text-amber-600"></i> <span class="hidden sm:inline">Due Check</span><span class="sm:hidden">Due</span>
        </a>
        <a href="about.html" class="hidden lg:inline-flex bg-white hover:bg-slate-100 text-brand-navy border border-slate-200 font-bold px-2.5 py-1.5 rounded-xl transition items-center gap-1">
          <i class="fa-solid fa-user-tie text-brand-gold"></i> <span>About</span>
        </a>
        <button type="button" onclick="openSharedLeadModal()" class="hidden md:inline-flex bg-brand-navy hover:bg-brand-lightBlue text-white font-bold px-2.5 py-1.5 rounded-xl transition items-center gap-1">
          <i class="fa-solid fa-headset text-brand-gold"></i> <span>Callback</span>
        </button>
        <a href="index.html" class="bg-brand-gold hover:bg-amber-400 text-brand-dark px-2.5 py-1.5 rounded-xl transition flex items-center gap-1 shadow-xs">
          <i class="fa-solid fa-user-circle"></i> <span>Login</span>
        </a>
      </div>
    </div>
  </header>`;

  const footerHTML = `
  <footer class="bg-brand-dark text-slate-400 text-xs border-t border-brand-lightBlue/40 py-8 px-4 sm:px-6 lg:px-8 mt-12 no-print">
    <div class="max-w-7xl mx-auto space-y-4">
      <div class="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
        <div>
          <span class="text-lg font-black text-white">KDS <span class="text-brand-gold">INSURANCE</span> SERVICES</span>
          <p class="text-slate-300 text-xs mt-0.5">Authorized Insurance Agent: <strong>MANOHER SINGH</strong> (Malwara, Raniwara)</p>
          <p class="text-slate-400 text-[11px] mt-0.5">BASEMENT HALL MR COMPLEX, near POLICE CHOWKI, Malwara, Rajasthan 343039 | Mo: 8440096343</p>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-xs text-slate-300 font-bold">
          <a href="plans-lic.html" class="hover:text-brand-gold transition">LIC Plans</a>
          <a href="plans-csc.html" class="hover:text-brand-gold transition">CSC Life</a>
          <a href="plans-motor.html" class="hover:text-brand-gold transition">Motor</a>
          <a href="plans-health.html" class="hover:text-brand-gold transition">Health</a>
          <a href="plans-misc.html" class="hover:text-brand-gold transition">पशु/दुकान</a>
          <a href="premium-calculator.html" class="text-brand-gold hover:underline">Return Calc</a>
          <a href="premium-check.html" class="text-cyan-400 hover:text-brand-gold">Due Check</a>
          <a href="claim.html" class="text-emerald-400 hover:text-emerald-300 font-black">Claim Portal</a>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-[11px] text-slate-400 border-t border-b border-slate-800/80 py-2.5">
        <a href="guides.html" class="hover:text-white transition">बीमा गाइड (Guides)</a>
        <span>•</span>
        <a href="tax-calculator.html" class="hover:text-white transition">टैक्स कैलकुलेटर</a>
        <span>•</span>
        <a href="claim-checklist.html" class="hover:text-white transition">क्लेम चेकलिस्ट</a>
        <span>•</span>
        <a href="faq.html" class="hover:text-white transition">FAQ</a>
        <span>•</span>
        <a href="contact.html" class="hover:text-white transition">Contact Us</a>
        <span>•</span>
        <a href="about.html" class="hover:text-white transition">About Us</a>
        <span>•</span>
        <a href="privacy.html" class="hover:text-white transition">Privacy Policy</a>
        <span>•</span>
        <a href="terms.html" class="hover:text-white transition">Terms & Conditions</a>
        <span>•</span>
        <a href="disclaimer.html" class="hover:text-white transition">Disclaimer</a>
      </div>

      <div class="bg-slate-900/90 p-4 rounded-xl border border-slate-700/80 text-[11px] text-slate-300 leading-relaxed">
        <p class="font-bold text-amber-400 mb-1">REGULATORY & STATUTORY DISCLAIMER (GOVT / IRDAI GUIDELINES):</p>
        <p>
          This is an informational facilitation portal operated by <strong>MANOHER SINGH</strong>, an authorized insurance advisor (E-mail: admin@kdsinsurance.in). Life insurance illustrations shown at 4% & 8% conform to standard IRDAI projection guidelines and are not guaranteed. Health insurance premiums, waiting periods, and motor third-party rates are governed by respective insurers and MoRTH/IRDAI notifications. Tax benefits are subject to Section 80C, 80D, and 10(10D) of the Income Tax Act.
        </p>
      </div>

      <div class="text-center text-slate-500 text-[11px] pt-1">
        &copy; 2026 Manoher Singh (Authorized Insurance Agent) • All Rights Reserved.
      </div>
    </div>
  </footer>

  <!-- Shared Callback Modal -->
  <div id="sharedLeadModal" class="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm hidden flex items-center justify-center p-4 no-print">
    <div class="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 p-6">
      <div class="flex justify-between items-center pb-3 border-b border-slate-100">
        <div>
          <h3 class="font-black text-lg text-brand-navy">बीमा सहायता अनुरोध / Callback Request</h3>
          <p class="text-xs text-slate-500">Manoher Singh (Authorized Agent) संपर्क करेंगे</p>
        </div>
        <button type="button" onclick="closeSharedLeadModal()" class="text-slate-400 hover:text-slate-600"><i class="fa-solid fa-xmark text-lg"></i></button>
      </div>
      <form onsubmit="submitSharedLead(event)" class="mt-4 space-y-3 text-xs">
        <div>
          <label class="block font-bold text-slate-700 mb-1">आपका नाम / Your Name *</label>
          <input type="text" id="sLeadName" required placeholder="उदा. रमेश कुमार" class="w-full border border-slate-300 rounded-xl p-2.5 font-bold" />
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">मोबाइल नंबर / Mobile Number *</label>
          <input type="tel" id="sLeadPhone" required maxlength="10" placeholder="10-digit Mobile" class="w-full border border-slate-300 rounded-xl p-2.5 font-bold" />
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">बीमा श्रेणी / Insurance Category</label>
          <select id="sLeadCat" class="w-full border border-slate-300 rounded-xl p-2.5 font-bold">
            <option value="LIC Life Savings Policy">एलआईसी जीवन बीमा / LIC Life</option>
            <option value="CSC IndiaFirst / SBI / Shriram Life">सीएससी जीवन बीमा / CSC Life</option>
            <option value="Car / Bike Insurance">गाड़ी बीमा / Car / Bike</option>
            <option value="Health Insurance (Mediclaim)">स्वास्थ्य बीमा / Health Mediclaim</option>
            <option value="Cattle / Shop Insurance">पशु / दुकान बीमा (Misc.)</option>
          </select>
        </div>
        <button type="submit" id="sLeadBtn" class="w-full mt-2 bg-brand-gold hover:bg-amber-400 text-brand-dark font-black py-3 rounded-xl text-sm shadow transition">अनुरोध भेजें / Send Request</button>
      </form>
    </div>
  </div>

  <!-- Right-Center Floating Premium Calculator Button -->
  <a href="premium-calculator.html" title="अनुमानित लाभ से प्रीमियम जानें"
     style="position: fixed; right: 0; top: 50%; transform: translateY(-50%); z-index: 9999;"
     class="bg-gradient-to-b from-brand-gold via-amber-400 to-brand-deepGold hover:from-brand-navy hover:to-brand-lightBlue text-brand-dark hover:text-white border-l-2 border-y-2 border-white/90 hover:border-brand-gold rounded-l-2xl py-3 px-2 shadow-xl transition-colors duration-300 flex flex-col items-center gap-2 group no-print">
    <span class="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-navy group-hover:bg-brand-gold text-brand-gold group-hover:text-brand-dark text-sm font-black shadow">
      <i class="fa-solid fa-calculator"></i>
    </span>
    <span style="writing-mode: vertical-rl; transform: rotate(180deg);" class="text-[10.5px] font-black tracking-widest uppercase whitespace-nowrap leading-none">
      Premium Calc
    </span>
  </a>`;

  const hBox = document.getElementById("kds-header");
  const fBox = document.getElementById("kds-footer");
  if (hBox) hBox.outerHTML = headerHTML;
  if (fBox) fBox.innerHTML = footerHTML;
});

function openSharedLeadModal() { document.getElementById("sharedLeadModal")?.classList.remove("hidden"); }
function closeSharedLeadModal() { document.getElementById("sharedLeadModal")?.classList.add("hidden"); }
function submitSharedLead(e) {
  e.preventDefault();
  const btn = document.getElementById("sLeadBtn");
  btn.disabled = true; btn.innerText = "भेजा जा रहा है...";
  fetch("https://script.google.com/macros/s/AKfycbwnZ5mB_Sj292E5-0gBONxXd_DIcdj6WW1dZNd9Z6Mt2bnZYXAjMqYxghqq7kg__l6Z/exec", {
    method: "POST", mode: "no-cors", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: document.getElementById("sLeadName").value,
      phone: document.getElementById("sLeadPhone").value,
      category: document.getElementById("sLeadCat").value
    })
  }).then(() => {
    closeSharedLeadModal();
    e.target.reset();
    alert("अनुरोध भेज दिया गया है! मनोहर सिंह जी शीघ्र संपर्क करेंगे।");
  }).finally(() => {
    btn.disabled = false; btn.innerText = "अनुरोध भेजें / Send Request";
  });
}

// Helper: Live Extractor from index.html so plans always stay in sync!
function extractBalancedBlock(source, markerRegex, openChar, closeChar) {
  const match = markerRegex.exec(source);
  if (!match) return null;
  const startIdx = source.indexOf(openChar, match.index);
  if (startIdx === -1) return null;
  let depth = 0, inString = false, quoteChar = '', escaped = false;
  let inLineComment = false, inBlockComment = false;
  for (let i = startIdx; i < source.length; i++) {
    const ch = source[i];
    const next = source[i + 1];
    if (inLineComment) {
      if (ch === '\n' || ch === '\r') inLineComment = false;
      continue;
    }
    if (inBlockComment) {
      if (ch === '*' && next === '/') { inBlockComment = false; i++; }
      continue;
    }
    if (inString) {
      if (escaped) { escaped = false; continue; }
      if (ch === '\\') { escaped = true; continue; }
      if (ch === quoteChar) inString = false;
      continue;
    }
    if (ch === '/' && next === '/') { inLineComment = true; i++; continue; }
    if (ch === '/' && next === '*') { inBlockComment = true; i++; continue; }
    if (ch === '"' || ch === "'" || ch === '`') { inString = true; quoteChar = ch; continue; }
    if (ch === openChar) depth++;
    else if (ch === closeChar) {
      depth--;
      if (depth === 0) return source.slice(startIdx, i + 1);
    }
  }
  return null;
}

async function fetchIndexPlansData() {
  const urls = ['./index.html?v=' + Date.now(), '/?v=' + Date.now(), '/index.html?v=' + Date.now()];
  for (const url of urls) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (res.ok) {
        const txt = await res.text();
        if (txt.includes('officialLifeSchemes')) {
          const lifeStr = extractBalancedBlock(txt, /const\s+officialLifeSchemes\s*=/, '[', ']');
          const motorStr = extractBalancedBlock(txt, /const\s+generalInsurers\s*=/, '[', ']');
          const healthStr = extractBalancedBlock(txt, /const\s+healthInsurers\s*=/, '[', ']');
          return {
            life: lifeStr ? (new Function('return ' + lifeStr))() : [],
            motor: motorStr ? (new Function('return ' + motorStr))() : [],
            health: healthStr ? (new Function('return ' + healthStr))() : []
          };
        }
      }
    } catch (e) {}
  }
  return { life: [], motor: [], health: [] };
}
