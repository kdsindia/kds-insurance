// layout.js - KDS Insurance Services Advance Unified Header, Mobile Drawer, Callback Modal & 4-Column Corporate Footer
// Updated: Fixed dashboard.html & download.html links, fixed duplicate click listener leak, clean auth sync

document.addEventListener("DOMContentLoaded", function () {
  const path = window.location.pathname.toLowerCase();
  const isHome = path === "/" || path.endsWith("/index.html") || path.endsWith("index.html");
  const isDashboard = path.endsWith("/dashboard.html") || path.endsWith("dashboard.html");
  const isDownload = path.endsWith("/download.html") || path.endsWith("download.html");

  const headerHTML = `
  <!-- 1. TOP UTILITY BAR -->
  <div class="bg-brand-dark text-white text-[11px] sm:text-xs py-1.5 px-3 sm:px-4 border-b border-brand-lightBlue/60 no-print">
    <div class="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
      <div class="flex items-center gap-2">
        <span class="bg-brand-gold text-brand-dark font-black px-2 py-0.5 rounded text-[9.5px] tracking-wider uppercase">Authorized Advisor</span>
        <span class="text-slate-200 truncate"><i class="fa-solid fa-user-tie text-brand-gold mr-1"></i><strong>MANOHER SINGH</strong> <span class="hidden sm:inline">| KDS Insurance Seva Kendra</span></span>
      </div>
      <div class="flex items-center gap-2.5 sm:gap-3.5 text-slate-200">
        <a href="tel:8440096343" class="hover:text-brand-gold font-bold transition flex items-center gap-1">
          <i class="fa-solid fa-phone text-brand-gold text-[11px]"></i> <span>8440096343</span>
        </a>
        <span class="text-slate-600">|</span>
        <a href="https://wa.me/918440096343?text=Namaste%20Manoher%20Singh%20ji%2C%20mujhe%20Insurance%20ki%20jaankari%20chahiye" target="_blank" rel="noopener" class="hover:text-emerald-300 text-emerald-400 font-bold flex items-center gap-1">
          <i class="fa-brands fa-whatsapp text-sm"></i> <span>WhatsApp</span>
        </a>
        <span class="text-slate-600 hidden md:inline">|</span>
        <span class="text-slate-400 text-[11px] hidden md:inline"><i class="fa-solid fa-location-dot text-rose-400 mr-1"></i>Malwara, Raniwara (Raj.)</span>
      </div>
    </div>
  </div>

  <!-- 2. ADVANCE STICKY HEADER -->
  <header class="bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200 sticky top-0 z-40 no-print">
    <div class="max-w-7xl mx-auto px-3 sm:px-4">
      <div class="flex justify-between items-center h-16 gap-2">
        
        <!-- Left: Clean Brand Logo -->
        <a href="index.html" class="flex items-center gap-1.5 shrink-0">
          <img src="logo.png" onerror="this.style.display='none'; document.getElementById('kdsLogoFallback').style.display='flex';" class="h-9 sm:h-11 w-auto max-w-[155px] object-contain rounded-lg" alt="KDS INSURANCE" />
          <div id="kdsLogoFallback" class="hidden items-center gap-1.5">
            <div class="w-9 h-9 rounded-xl bg-brand-navy flex items-center justify-center text-brand-gold font-black text-sm">KDS</div>
            <div>
              <span class="text-sm font-black text-brand-navy leading-none block">KDS <span class="text-brand-gold">INSURANCE</span></span>
              <span class="text-[8.5px] text-slate-500 font-bold">Manoher Singh</span>
            </div>
          </div>
        </a>

        <!-- Center: Desktop Mega Navigation -->
        <nav class="hidden lg:flex items-center gap-1.5 text-xs font-bold">
          <a href="index.html" class="px-3 py-2 rounded-xl ${isHome ? 'bg-blue-50 text-brand-navy font-black border border-blue-200' : 'text-slate-700 hover:bg-slate-100 hover:text-brand-navy'} transition">
            <i class="fa-solid fa-house text-[11px] mr-1 text-brand-lightBlue"></i> Home
          </a>

          <!-- MEGA MENU 1: PLANS / PRODUCTS -->
          <div class="relative group">
            <a href="plans.html" class="px-3.5 py-2 rounded-xl bg-brand-navy text-white font-black flex items-center gap-1.5 shadow-xs hover:bg-brand-lightBlue transition">
              <i class="fa-solid fa-layer-group text-brand-gold"></i>
              <span>Plans / Products</span>
              <i class="fa-solid fa-chevron-down text-[10px] text-brand-gold group-hover:rotate-180 transition-transform"></i>
            </a>

            <div class="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-[560px] hidden group-hover:block z-50">
              <div class="bg-white rounded-3xl shadow-2xl border border-slate-200 p-4 grid grid-cols-12 gap-4 text-left">
                
                <!-- Left Col: LIC Categories -->
                <div class="col-span-7 border-r border-slate-100 pr-3 space-y-1">
                  <div class="flex items-center justify-between px-2 pb-1.5 border-b border-slate-100 mb-1">
                    <span class="text-[10px] font-black uppercase tracking-wider text-brand-lightBlue">🛡️ LIC Life Insurance</span>
                    <a href="plans-lic.html" class="text-[10px] font-black text-brand-navy hover:underline">सभी देखें &rarr;</a>
                  </div>
                  <div class="grid grid-cols-2 gap-1 text-[11.5px]">
                    <a href="plans-lic.html" class="px-2.5 py-1.5 rounded-xl bg-blue-50/80 hover:bg-blue-100 text-brand-navy font-black">🌟 सभी LIC प्लान</a>
                    <a href="plans-lic-endowment.html" class="px-2.5 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700 font-semibold">💰 बचत / Endowment</a>
                    <a href="plans-lic-money-back.html" class="px-2.5 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700 font-semibold">🔄 मनी बैक प्लान</a>
                    <a href="plans-lic-whole-life.html" class="px-2.5 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700 font-semibold">♾️ आजीवन आय</a>
                    <a href="plans-lic-term.html" class="px-2.5 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700 font-semibold">🛡️ टर्म प्लान</a>
                    <a href="plans-lic-pension.html" class="px-2.5 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700 font-semibold">👴 पेंशन प्लान</a>
                    <a href="plans-lic-ulip.html" class="px-2.5 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700 font-semibold">📈 शेयर / ULIP</a>
                    <a href="plans-lic-health.html" class="px-2.5 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700 font-semibold">🎗️ कैंसर व हेल्थ</a>
                  </div>
                </div>

                <!-- Right Col: Other Insurance Categories -->
                <div class="col-span-5 space-y-1.5">
                  <div class="px-2 pb-1.5 border-b border-slate-100 mb-1">
                    <span class="text-[10px] font-black uppercase tracking-wider text-slate-500">अन्य बीमा सेवाएं</span>
                  </div>
                  <a href="plans-csc.html" class="flex items-center gap-2 px-2.5 py-2 rounded-xl hover:bg-amber-50 text-amber-900 font-black transition">
                    <i class="fa-solid fa-building-columns text-amber-600 w-4"></i> <span>CSC / Other Life</span>
                  </a>
                  <a href="plans-motor.html" class="flex items-center gap-2 px-2.5 py-2 rounded-xl hover:bg-emerald-50 text-emerald-900 font-black transition">
                    <i class="fa-solid fa-car-burst text-emerald-600 w-4"></i> <span>Motor (कार/बाइक)</span>
                  </a>
                  <a href="plans-health.html" class="flex items-center gap-2 px-2.5 py-2 rounded-xl hover:bg-rose-50 text-rose-900 font-black transition">
                    <i class="fa-solid fa-heart-pulse text-rose-600 w-4"></i> <span>Health (मेडिक्लेम)</span>
                  </a>
                  <a href="plans-misc.html" class="flex items-center gap-2 px-2.5 py-2 rounded-xl hover:bg-amber-50 text-amber-900 font-black transition">
                    <i class="fa-solid fa-cow text-amber-700 w-4"></i> <span>Misc. (पशु/दुकान)</span>
                  </a>
                </div>

              </div>
            </div>
          </div>

          <!-- MEGA MENU 2: GUIDES & TOOLS -->
          <div class="relative group">
            <a href="guides.html" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-brand-navy font-bold flex items-center gap-1.5 transition">
              <i class="fa-solid fa-book-open text-brand-lightBlue"></i>
              <span>Guides & Tools</span>
              <i class="fa-solid fa-chevron-down text-[10px] text-slate-500 group-hover:rotate-180 transition-transform"></i>
            </a>

            <div class="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-[540px] hidden group-hover:block z-50">
              <div class="bg-white rounded-3xl shadow-2xl border border-slate-200 p-4 grid grid-cols-12 gap-4 text-left">
                
                <!-- Left Col: Knowledge Guides -->
                <div class="col-span-7 border-r border-slate-100 pr-3 space-y-1">
                  <div class="flex items-center justify-between px-2 pb-1.5 border-b border-slate-100 mb-1">
                    <span class="text-[10px] font-black uppercase tracking-wider text-brand-lightBlue">📚 बीमा गाइड (Hindi)</span>
                    <a href="guides.html" class="text-[10px] font-black text-brand-navy hover:underline">सभी गाइड &rarr;</a>
                  </div>
                  <a href="lic-jeevan-labh-vs-jeevan-anand.html" class="block px-2.5 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700 font-semibold">• जीवन लाभ vs जीवन आनंद</a>
                  <a href="term-vs-endowment.html" class="block px-2.5 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700 font-semibold">• टर्म प्लान vs बचत प्लान</a>
                  <a href="child-education-plan.html" class="block px-2.5 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700 font-semibold">• बच्चों की शिक्षा (अमृतबाल)</a>
                  <a href="lic-policy-loan-surrender.html" class="block px-2.5 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700 font-semibold">• पॉलिसी लोन व सरेंडर नियम</a>
                  <a href="motor-insurance.html" class="block px-2.5 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700 font-semibold">• मोटर बीमा व कार जीरो डेप</a>
                  <a href="health-insurance.html" class="block px-2.5 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700 font-semibold">• हेल्थ व कैशलेस गाइड</a>
                  <a href="cattle-shop-insurance.html" class="block px-2.5 py-1.5 rounded-xl hover:bg-slate-50 text-slate-700 font-semibold">• पशु व दुकान बीमा गाइड</a>
                </div>

                <!-- Right Col: Smart Tools -->
                <div class="col-span-5 space-y-1.5">
                  <div class="px-2 pb-1.5 border-b border-slate-100 mb-1">
                    <span class="text-[10px] font-black uppercase tracking-wider text-slate-500">🧮 स्मार्ट टूल्स</span>
                  </div>
                  <a href="premium-calculator.html" class="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-950 font-black transition">
                    <i class="fa-solid fa-calculator text-amber-600 w-4"></i> <span>Return Calculator</span>
                  </a>
                  <a href="tax-calculator.html" class="flex items-center gap-2 px-2.5 py-2 rounded-xl hover:bg-emerald-50 text-emerald-900 font-bold transition">
                    <i class="fa-solid fa-percent text-emerald-600 w-4"></i> <span>Tax Calc (80C/D)</span>
                  </a>
                  <a href="download.html" class="flex items-center gap-2 px-2.5 py-2 rounded-xl hover:bg-emerald-50 text-emerald-800 font-bold transition">
                    <i class="fa-solid fa-file-arrow-down text-emerald-600 w-4"></i> <span>Policy Download</span>
                  </a>
                  <a href="claim-checklist.html" class="flex items-center gap-2 px-2.5 py-2 rounded-xl hover:bg-blue-50 text-brand-navy font-bold transition">
                    <i class="fa-solid fa-clipboard-check text-brand-lightBlue w-4"></i> <span>Claim Checklist</span>
                  </a>
                  <a href="faq.html" class="flex items-center gap-2 px-2.5 py-2 rounded-xl hover:bg-slate-50 text-slate-700 font-bold transition">
                    <i class="fa-solid fa-circle-question text-purple-600 w-4"></i> <span>सवाल-जवाब (FAQ)</span>
                  </a>
                </div>

              </div>
            </div>
          </div>
        </nav>

        <!-- Right: High-Intent Action Buttons + Mobile Menu Toggle -->
        <div class="flex items-center gap-1.5 shrink-0 text-xs font-black">
          <a href="claim.html" class="bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-2 rounded-xl transition flex items-center gap-1 shadow-xs">
            <i class="fa-solid fa-shield-halved text-amber-300"></i>
            <span>Claim</span>
          </a>

          <a href="download.html" class="bg-sky-600 hover:bg-sky-700 text-white px-2.5 py-2 rounded-xl transition flex items-center gap-1 shadow-xs" title="Policy PDF Download (Login Required)">
            <i class="fa-solid fa-file-arrow-down text-amber-300"></i>
            <span class="hidden sm:inline">Download</span>
            <span class="sm:hidden">PDF</span>
          </a>

          <a href="premium-check.html" class="bg-amber-100 hover:bg-amber-200 text-amber-950 px-2.5 py-2 rounded-xl border border-amber-300 transition flex items-center gap-1 shadow-xs">
            <i class="fa-solid fa-receipt text-amber-600"></i>
            <span class="hidden sm:inline">Due Check</span>
            <span class="sm:hidden">Due</span>
          </a>

          <button type="button" onclick="triggerHeaderCallback()" class="hidden xl:inline-flex bg-brand-navy hover:bg-brand-lightBlue text-white font-bold px-2.5 py-2 rounded-xl transition items-center gap-1 shadow-xs">
            <i class="fa-solid fa-headset text-brand-gold"></i>
            <span>Callback</span>
          </button>

          <!-- Synced Login / My Account Dropdown -->
          <div id="sharedAuthContainer" class="relative">
            <a id="sharedAuthBtn" href="dashboard.html" class="bg-brand-gold hover:bg-amber-400 text-brand-dark px-3 py-2 rounded-xl transition flex items-center gap-1.5 shadow-xs cursor-pointer">
              <i class="fa-solid fa-user-circle"></i> <span>Login</span>
            </a>
            <div id="sharedAccountMenu" class="hidden absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-slate-200 p-2 z-50 text-left">
              <div class="px-3 py-2 border-b border-slate-100">
                <div id="sharedAccName" class="text-xs font-black text-brand-navy truncate">User</div>
                <div id="sharedAccEmail" class="text-[10px] text-slate-500 truncate"></div>
              </div>
              <a href="dashboard.html" class="mt-1 flex items-center gap-2 px-3 py-2 rounded-xl ${isDashboard ? 'bg-blue-50 text-brand-navy' : 'hover:bg-blue-50 text-brand-navy'} text-xs font-bold transition">
                <i class="fa-solid fa-folder-open text-brand-gold w-4"></i> <span>My Dashboard</span>
              </a>
              <a href="download.html" class="flex items-center gap-2 px-3 py-2 rounded-xl ${isDownload ? 'bg-emerald-50 text-emerald-800' : 'hover:bg-emerald-50 text-emerald-800'} text-xs font-bold transition">
                <i class="fa-solid fa-file-arrow-down text-emerald-600 w-4"></i> <span>Policy Download</span>
              </a>
              <div class="border-t border-slate-100 my-1"></div>
              <button type="button" onclick="sharedHandleLogout()" class="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-rose-50 text-rose-600 text-xs font-bold transition text-left">
                <i class="fa-solid fa-arrow-right-from-bracket w-4"></i> <span>Logout</span>
              </button>
            </div>
          </div>

          <!-- Mobile Hamburger Menu Button -->
          <button type="button" onclick="toggleMobileNavDrawer()" class="lg:hidden w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-brand-navy flex items-center justify-center border border-slate-200" aria-label="Menu">
            <i id="mobileMenuIcon" class="fa-solid fa-bars text-base"></i>
          </button>
        </div>

      </div>
    </div>

    <!-- Mobile Slide-Down Drawer Menu -->
    <div id="kdsMobileDrawer" class="hidden lg:hidden bg-white border-t border-slate-200 shadow-xl max-h-[80vh] overflow-y-auto px-4 py-4 space-y-4 text-xs">
      <div class="grid grid-cols-2 gap-2 font-black">
        <a href="index.html" class="p-2.5 rounded-xl bg-slate-100 text-brand-navy text-center"><i class="fa-solid fa-house mr-1"></i> Home</a>
        <a href="plans.html" class="p-2.5 rounded-xl bg-brand-navy text-brand-gold text-center"><i class="fa-solid fa-layer-group mr-1"></i> All Plans</a>
        <a href="dashboard.html" class="p-2.5 rounded-xl bg-blue-50 text-brand-navy border border-blue-200 text-center"><i class="fa-solid fa-folder-open text-brand-gold mr-1"></i> My Dashboard</a>
        <a href="download.html" class="p-2.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-center"><i class="fa-solid fa-file-arrow-down mr-1"></i> Download PDF</a>
      </div>

      <div class="space-y-1.5">
        <div class="text-[10px] font-black uppercase text-slate-400 tracking-wider">Insurance Categories</div>
        <div class="grid grid-cols-2 gap-1.5 font-bold">
          <a href="plans-lic.html" class="p-2 rounded-xl bg-blue-50 text-brand-navy">🛡️ LIC All Plans</a>
          <a href="plans-csc.html" class="p-2 rounded-xl bg-amber-50 text-amber-900">🏛️ CSC Life</a>
          <a href="plans-motor.html" class="p-2 rounded-xl bg-emerald-50 text-emerald-900">🚗 Motor बीमा</a>
          <a href="plans-health.html" class="p-2 rounded-xl bg-rose-50 text-rose-900">❤️ Health बीमा</a>
          <a href="plans-misc.html" class="p-2 rounded-xl bg-amber-50 text-amber-900 col-span-2">🐄 Misc. (पशु / दुकान / किसान)</a>
        </div>
      </div>

      <div class="space-y-1.5">
        <div class="text-[10px] font-black uppercase text-slate-400 tracking-wider">Guides & Calculators</div>
        <div class="grid grid-cols-2 gap-1.5 font-bold">
          <a href="guides.html" class="p-2 rounded-xl bg-slate-50 text-brand-navy border border-slate-200">📚 सभी गाइड</a>
          <a href="premium-calculator.html" class="p-2 rounded-xl bg-amber-50 text-amber-950 border border-amber-200">🧮 Return Calc</a>
          <a href="tax-calculator.html" class="p-2 rounded-xl bg-slate-50 text-slate-700 border border-slate-200">💸 Tax Calc</a>
          <a href="claim-checklist.html" class="p-2 rounded-xl bg-slate-50 text-slate-700 border border-slate-200">📋 Claim List</a>
          <a href="faq.html" class="p-2 rounded-xl bg-slate-50 text-slate-700 border border-slate-200">❓ FAQ</a>
          <a href="contact.html" class="p-2 rounded-xl bg-slate-50 text-slate-700 border border-slate-200">📍 Contact</a>
        </div>
      </div>

      <button type="button" onclick="toggleMobileNavDrawer(); triggerHeaderCallback();" class="w-full bg-brand-navy text-white font-black py-3 rounded-xl text-xs shadow">
        <i class="fa-solid fa-headset text-brand-gold mr-1.5"></i> Request Free Callback
      </button>
    </div>
  </header>`;

  const footerHTML = `
  <!-- 3. ADVANCE 4-COLUMN CORPORATE FOOTER -->
  <footer class="bg-brand-dark text-slate-300 text-xs border-t-4 border-brand-gold pt-12 pb-8 px-4 sm:px-6 lg:px-8 mt-14 no-print">
    <div class="max-w-7xl mx-auto space-y-8">
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
        
        <!-- Col 1: Brand & Office Info (4 cols) -->
        <div class="lg:col-span-4 space-y-3">
          <div>
            <span class="text-xl font-black text-white tracking-tight">KDS <span class="text-brand-gold">INSURANCE</span> SERVICES</span>
            <p class="text-[11px] text-brand-gold font-bold mt-0.5">Authorized Insurance Advisor: MANOHER SINGH</p>
          </div>
          <p class="text-slate-400 text-xs leading-relaxed">
            मालवाड़ा, रानीवाड़ा एवं जालोर क्षेत्र का विश्वसनीय डिजिटल बीमा सेवा केंद्र — जीवन (LIC व CSC), वाहन (मोटर), स्वास्थ्य (मेडिक्लेम), पशु व दुकान बीमा की पारदर्शी सलाह एवं क्लेम सहायता।
          </p>
          <div class="space-y-1.5 text-[11.5px] text-slate-300 pt-1">
            <p><i class="fa-solid fa-location-dot text-rose-400 w-4"></i> BASEMENT HALL MR COMPLEX, near POLICE CHOWKI, Malwara, Raniwara, Rajasthan 343039</p>
            <p><i class="fa-solid fa-phone text-brand-gold w-4"></i> <a href="tel:8440096343" class="hover:text-brand-gold font-bold">+91 8440096343</a></p>
            <p><i class="fa-solid fa-envelope text-sky-400 w-4"></i> <a href="mailto:admin@kdsinsurance.in" class="hover:text-white">admin@kdsinsurance.in</a></p>
          </div>
        </div>

        <!-- Col 2: Insurance Plans (3 cols) -->
        <div class="lg:col-span-3 space-y-2.5">
          <h4 class="text-white font-black text-xs uppercase tracking-wider border-b border-slate-700 pb-1.5">Insurance Plans</h4>
          <ul class="space-y-1.5 text-slate-400 font-semibold">
            <li><a href="plans-lic.html" class="hover:text-brand-gold transition">LIC All Plans (सभी योजनाएं)</a></li>
            <li><a href="plans-lic-endowment.html" class="hover:text-brand-gold transition">LIC बचत व एंडोमेंट प्लान</a></li>
            <li><a href="plans-lic-money-back.html" class="hover:text-brand-gold transition">LIC मनी बैक व आजीवन आय</a></li>
            <li><a href="plans-lic-term.html" class="hover:text-brand-gold transition">LIC टर्म व पेंशन प्लान</a></li>
            <li><a href="plans-csc.html" class="hover:text-brand-gold transition">CSC / SBI / IndiaFirst Life</a></li>
            <li><a href="plans-motor.html" class="hover:text-brand-gold transition">Motor (कार / बाइक / कमर्शियल)</a></li>
            <li><a href="plans-health.html" class="hover:text-brand-gold transition">Health Insurance (मेडिक्लेम)</a></li>
            <li><a href="plans-misc.html" class="hover:text-brand-gold transition">पशु, दुकान व किसान बीमा</a></li>
          </ul>
        </div>

        <!-- Col 3: Guides & Customer Tools (3 cols) -->
        <div class="lg:col-span-3 space-y-2.5">
          <h4 class="text-white font-black text-xs uppercase tracking-wider border-b border-slate-700 pb-1.5">Guides & Tools</h4>
          <ul class="space-y-1.5 text-slate-400 font-semibold">
            <li><a href="guides.html" class="hover:text-brand-gold transition text-brand-gold">बीमा ज्ञान केंद्र (All Guides)</a></li>
            <li><a href="dashboard.html" class="hover:text-brand-gold transition">My Policy Dashboard</a></li>
            <li><a href="download.html" class="hover:text-brand-gold transition text-emerald-400">Policy PDF Download</a></li>
            <li><a href="premium-calculator.html" class="hover:text-brand-gold transition">लक्ष्य लाभ प्रीमियम कैलकुलेटर</a></li>
            <li><a href="tax-calculator.html" class="hover:text-brand-gold transition">टैक्स बचत कैलकुलेटर (80C/80D)</a></li>
            <li><a href="premium-check.html" class="hover:text-brand-gold transition">प्रीमियम ड्यू चेक (Due Check)</a></li>
            <li><a href="claim.html" class="hover:text-brand-gold transition">ऑनलाइन क्लेम पोर्टल (Claim)</a></li>
            <li><a href="claim-checklist.html" class="hover:text-brand-gold transition">क्लेम डॉक्यूमेंट चेकलिस्ट</a></li>
            <li><a href="faq.html" class="hover:text-brand-gold transition">अक्सर पूछे जाने वाले सवाल (FAQ)</a></li>
          </ul>
        </div>

        <!-- Col 4: Company & Legal (2 cols) -->
        <div class="lg:col-span-2 space-y-2.5">
          <h4 class="text-white font-black text-xs uppercase tracking-wider border-b border-slate-700 pb-1.5">Company & Legal</h4>
          <ul class="space-y-1.5 text-slate-400 font-semibold">
            <li><a href="about.html" class="hover:text-white transition">About Us (हमारे बारे में)</a></li>
            <li><a href="contact.html" class="hover:text-white transition">Contact Us (संपर्क करें)</a></li>
            <li><a href="privacy.html" class="hover:text-white transition">Privacy Policy</a></li>
            <li><a href="terms.html" class="hover:text-white transition">Terms & Conditions</a></li>
            <li><a href="disclaimer.html" class="hover:text-white transition">Disclaimer</a></li>
            <li><a href="sitemap.html" class="hover:text-brand-gold transition">Visual Sitemap</a></li>
          </ul>
        </div>

      </div>

      <!-- Statutory Disclaimer Box -->
      <div class="bg-slate-900/90 p-4 rounded-2xl border border-slate-700/80 text-[11px] text-slate-400 leading-relaxed">
        <p class="font-bold text-amber-400 mb-1">REGULATORY & STATUTORY DISCLAIMER (GOVT / IRDAI GUIDELINES):</p>
        <p>
          This is an informational facilitation portal operated by <strong>MANOHER SINGH</strong>, an authorized insurance advisor (E-mail: admin@kdsinsurance.in). Life insurance illustrations shown at 4% & 8% conform to standard IRDAI projection guidelines and are not guaranteed. Health insurance premiums, waiting periods, and motor third-party rates are governed by respective insurers and MoRTH/IRDAI notifications. Tax benefits are subject to Section 80C, 80D, and 10(10D) of the Income Tax Act.
        </p>
      </div>

      <!-- Bottom Copyright -->
      <div class="border-t border-slate-800 pt-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-[11px] text-slate-500">
        <p>&copy; 2026 KDS Insurance Services (Manoher Singh) • All Rights Reserved.</p>
        <p>Malwara, Raniwara, District Jalore (Rajasthan) - 343039</p>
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
  if (fBox) fBox.outerHTML = footerHTML;

  updateSharedAuthUI();
});

function toggleMobileNavDrawer() {
  const drawer = document.getElementById("kdsMobileDrawer");
  const icon = document.getElementById("mobileMenuIcon");
  if (!drawer) return;
  drawer.classList.toggle("hidden");
  if (icon) {
    icon.className = drawer.classList.contains("hidden") ? "fa-solid fa-bars text-base" : "fa-solid fa-xmark text-base";
  }
}

function triggerHeaderCallback() {
  if (typeof openLeadModal === "function") {
    openLeadModal();
  } else {
    openSharedLeadModal();
  }
}

function getSharedLoggedUser() {
  try {
    const raw = sessionStorage.getItem('kds_logged_user') || localStorage.getItem('kds_logged_user');
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function updateSharedAuthUI() {
  const user = getSharedLoggedUser();
  const btn = document.getElementById('sharedAuthBtn');
  if (!btn) return;

  if (!window._kdsAuthClickBound) {
    window._kdsAuthClickBound = true;
    document.addEventListener('click', function (ev) {
      const wrap = document.getElementById('sharedAuthContainer');
      const menu = document.getElementById('sharedAccountMenu');
      if (wrap && menu && !wrap.contains(ev.target)) {
        menu.classList.add('hidden');
      }
    });
  }

  if (user) {
    const photo = user.photo || user.picture || '';
    btn.removeAttribute('href');
    btn.onclick = function (e) {
      e.preventDefault();
      e.stopPropagation();
      document.getElementById('sharedAccountMenu')?.classList.toggle('hidden');
    };
    btn.innerHTML = `${photo ? `<img src="${photo}" class="w-4 h-4 rounded-full object-cover" alt="">` : `<i class="fa-solid fa-circle-user text-sm"></i>`}<span>My Account</span><i class="fa-solid fa-chevron-down text-[9px] opacity-75"></i>`;
    const nEl = document.getElementById('sharedAccName');
    const eEl = document.getElementById('sharedAccEmail');
    if (nEl) nEl.innerText = user.name || 'My Account';
    if (eEl) eEl.innerText = user.email || '';
  } else {
    document.getElementById('sharedAccountMenu')?.classList.add('hidden');
    if (typeof openAuthModal === "function") {
      btn.removeAttribute('href');
      btn.onclick = function (e) { e.preventDefault(); openAuthModal(); };
    } else {
      btn.setAttribute('href', 'dashboard.html');
      btn.onclick = null;
    }
    btn.innerHTML = `<i class="fa-solid fa-user-circle"></i> <span>Login</span>`;
  }
}

function sharedHandleLogout() {
  sessionStorage.removeItem('kds_logged_user');
  localStorage.removeItem('kds_logged_user');
  function sharedHandleLogout() {
  sessionStorage.removeItem('kds_logged_user');
  localStorage.removeItem('kds_logged_user');
  if (typeof firebase !== 'undefined' && firebase.auth) {
    firebase.auth().signOut().catch(() => {});
  }
  if (typeof handleLogout === "function") {
    try { handleLogout(); } catch (e) {}
  }
  window.location.href = "index.html";
}
  if (typeof handleLogout === "function") {
    try { handleLogout(); } catch (e) {}
  }
  window.location.href = "index.html";
}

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
