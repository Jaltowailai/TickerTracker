document.addEventListener('DOMContentLoaded', () => {

  // --- BILINGUAL SUPPORT (EN/AR) ---
  const translations = {
    en: {
      appName: "Ticker Tracker", navDashboard: "Dashboard", navMarkets: "Markets", navPredictions: "AI Predictions", navNews: "News & Sentiment", navAlerts: "Smart Alerts",
      searchPlaceholder: "Search markets, assets, or news...", marketStatus: "Tadawul: Open",
      tasiIndex: "TASI Index", totalVolume: "Total Volume", marketSentiment: "Market Sentiment", uptrend: "Uptrend", downtrend: "Downtrend",
      tasiPredictionTitle: "TASI Trend Prediction (Next 7 Days)", topAiPicks: "Top AI Picks", macroIndicators: "Macro Indicators", latestNews: "Latest News Sentiment",
      marketAnalysis: "Market Data & Analysis", aiForecasts: "AI Forecasts & Probabilities", globalNews: "Global News & AI Sentiment", smartAlertsTitle: "Smart Alerts Configurator", createAlert: "+ Create Alert",
      loginBtn: "Login / Signup", vol: "Volume", watch: "Watch",
      filterAll: "All", filterStocks: "Stocks", filterCommodities: "Commodities", filterIndices: "Indices", filterCurrencies: "Currencies",
      assetHdr: "Asset", openHdr: "Open", highHdr: "High", lowHdr: "Low", closeHdr: "Close", selectAssetDetails: "Select Asset for detailed prediction",
      filterLatest: "Latest", filterMacro: "Macro", filterEnergy: "Energy", filterTech: "Tech",
      activeAlerts: "Active Alerts", targetAssetHdr: "Target Asset", conditionHdr: "Condition", notificationHdr: "Notification", statusHdr: "Status", actionHdr: "Action", recentHistory: "Recent Triggered History",
      loginModalTitle: "Login / Signup", alertModalTitle: "Create Alert",
      navAssistant: "AI Assistant", aiAssistantTitle: "AI Investment Assistant", aiAssistantSubtitle: "Ask me anything about stocks or market trends.",
      chatPlaceholder: "Ask about a stock (e.g., Why is Aramco rising?)", chatWelcome: "Welcome! I am your AI Investment Assistant. How can I help you today?",
      sendBtn: "Send",
      navPortfolio: "Virtual Portfolio", navLearning: "Learning Center",
      portfolioTitle: "My Virtual Portfolio", learningTitle: "Beginner Learning Center",
      totalValueHdr: "Total Value:", totalPLHdr: "Total P/L:",
      marketCapHdr: "Market Cap", aiInsightHdr: "AI Technical Insights",
      learnIntroTitle: "What is TADAWUL?", learnIntroContent: "The Saudi Stock Exchange (Tadawul) is the largest capital market in the Middle East.",
      learnChooseTitle: "How to Choose Stocks?", learnChooseContent: "Focus on company performance and use our AI tools for trend analysis.",
      learnConceptsTitle: "Key Concepts", conceptTicker: "Ticker:", conceptVolume: "Volume:", conceptMarketCap: "Market Capitalization:",
      conceptTickerDesc: "A unique code representing a stock (e.g., 2222.SR).",
      conceptVolumeDesc: "Number of shares traded during a specific period.",
      conceptMarketCapDesc: "Total value of a company's outstanding shares.",
      navProfile: "My Account", totalTurnover: "Market Turnover",
      myAccountTitle: "My Account & Settings", accountDetails: "Account Details", accName: "Name:", accEmail: "Email:", accTier: "Membership:", btnEditProfile: "Edit Profile",
      myInterests: "My Interests & Sectors", btnChangeInterests: "Change Interests", myInvestments: "My Portfolio", sharesHdr: "Shares", avgPriceHdr: "Avg Price (SAR)", currentPriceHdr: "Current Price (SAR)", profitHdr: "Profit / Loss",
      groupMarket: "Market Overview", groupAnalysis: "AI Analysis",      groupTools: "Personal Tools",
      finishBtn: "Claim Your Badge",
      levelBeginner: "Beginner",
      levelIntermediate: "Intermediate 🔒",
      levelAdvanced: "Advanced 🔒",
      learnWelcomeTitle: "Ready to Start Your Journey?",
      learnWelcomeText: "Select a lesson from the sidebar to begin learning about the Saudi Stock Market.",
      courseCompleteTitle: "Level Complete!",
      courseCompleteText: "You have mastered this level successfully.",
      learnIntroTitle: 'Lesson 1: What is TADAWUL?',
      learnIntroContent: 'The Saudi Stock Exchange (Tadawul) is the largest capital market in the Middle East. It serves as the primary gateway for international investors into the Kingdom, featuring major listings like Aramco and Al Rajhi Bank.',
      learnStocksTitle: 'Lesson 2: Choosing Stocks',
      learnStocksContent: 'Selecting stocks involves analyzing market capitalization (size), dividend yields (income), and growth potential. Focus on sectoral trends such as Vision 2030 transformations in Tech and Energy.',
      learnConceptsTitle: 'Lesson 3: Key Concepts',
      learnConceptsContent: 'Master the Ticker (2222.SR), Volume (liquidity), and Market Cap (valuation). Use our AI Assistant to interpret these metrics in real-time volatility conditions.',
      learnFundTitle: 'Fundamental Analysis',
      learnFundContent: 'Learn how to read balance sheets, income statements, and cash flows of Saudi companies.',
      learnTechTitle: 'Technical Indicators',
      learnTechContent: 'Understand RSI, MACD, and Moving Averages to time your entries in TADAWUL.',
      learnRiskTitle: 'Risk Management',
      learnRiskContent: 'Managing stop losses and position sizing to protect your capital in volatile markets.',
      learnStratTitle: 'Advanced Trading Strategies',
      learnStratContent: 'Exploring breakout trading, momentum strategies, and arbitrage in the Saudi market.',
      learnValTitle: 'Company Valuation',
      learnValContent: 'Master DCF models and P/E ratio comparisons for sector-wide valuation.',
      learnPortTitle: 'Modern Portfolio Theory',
      learnPortContent: 'Diversification across sectors (Petrochemicals, Banking, Tech) for optimal returns.',
    },
    ar: {
      appName: "متتبع الأسهم", navDashboard: "الرئيسية", navMarkets: "الأسواق", navPredictions: "توقعات الذكاء الاصطناعي", navNews: "الأخبار والمشاعر", navAlerts: "تنبيهات ذكية",
      searchPlaceholder: "...ابحث عن الأسواق، الأصول، أو الأخبار", marketStatus: "تداول: مفتوح",
      tasiIndex: "مؤشر تاسي", totalVolume: "الحجم الإجمالي", marketSentiment: "مشاعر السوق", uptrend: "اتجاه صاعد", downtrend: "اتجاه هابط",
      tasiPredictionTitle: "توقع اتجاه تاسي (الـ 7 أيام القادمة)", topAiPicks: "أفضل اختيارات الذكاء", macroIndicators: "المؤشرات الاقتصادية", latestNews: "مشاعر أحدث الأخبار",
      marketAnalysis: "بيانات وتحليل السوق", aiForecasts: "التنبؤات والاحتمالات", globalNews: "الأخبار والمشاعر العالمية", smartAlertsTitle: "إعداد التنبيهات الذكية", createAlert: "إنشاء تنبيه +",
      loginBtn: "تسجيل الدخول / إنشاء حساب", vol: "الحجم", watch: "مراقبة",
      filterAll: "الكل", filterStocks: "الأسهم", filterCommodities: "السلع", filterIndices: "المؤشرات", filterCurrencies: "العملات",
      assetHdr: "الأصل", openHdr: "إفتتاح", highHdr: "أعلى", lowHdr: "أدنى", closeHdr: "إغلاق", selectAssetDetails: "اختر أصلاً لتفاصيل التوقع",
      filterLatest: "الأحدث", filterMacro: "كلي", filterEnergy: "طاقة", filterTech: "تقنية",
      activeAlerts: "التنبيهات النشطة", targetAssetHdr: "الأصل المستهدف", conditionHdr: "الشرط", notificationHdr: "طريقة التنبيه", statusHdr: "الحالة", actionHdr: "إجراء", recentHistory: "أحدث التنبيهات المنفذة",
      loginModalTitle: "تسجيل الدخول / إنشاء حساب", alertModalTitle: "إنشاء تنبيه",
      navAssistant: "مساعد الذكاء الاصطناعي", aiAssistantTitle: "مساعد الاستثمار الذكي", aiAssistantSubtitle: "اسألني أي شيء عن الأسهم أو اتجاهات السوق.",
      chatPlaceholder: "اسأل عن سهم (مثلاً: لماذا يرتفع سهم أرامكو؟)", chatWelcome: "أهلاً بك! أنا مساعد الاستثمار الذكي الخاص بك. كيف يمكنني مساعدتك اليوم؟",
      sendBtn: "إرسال",
      navPortfolio: "المحفظة الافتراضية", navLearning: "مركز التعلم",
      portfolioTitle: "محفظتي الافتراضية", learningTitle: "مركز تعلم المبتدئين",
      totalValueHdr: "إجمالي القيمة:", totalPLHdr: "إجمالي الربح/الخسارة:",
      marketCapHdr: "القيمة السوقية", aiInsightHdr: "رؤى الذكاء الاصطناعي",
      learnIntroTitle: 'الدرس 1: ما هو تداول؟',
      learnIntroContent: 'شركة تداول السعودية هي أكبر سوق مالي في الشرق الأوسط. تعتبر البوابة الرئيسية للمستثمرين الدوليين إلى المملكة، وتضم شركات عملاقة مثل أرامكو ومصرف الراجحي.',
      learnStocksTitle: 'الدرس 2: كيف تختار الأسهم؟',
      learnStocksContent: 'يتضمن اختيار الأسهم تحليل القيمة السوقية (الحجم)، وعوائد الأرباح (الدخل)، وإمكانيات النمو. ركز على قطاعات رؤية 2030 مثل التحول الرقمي والطاقة المتجددة.',
      learnConceptsTitle: 'الدرس 3: مفاهيم أساسية',
      learnConceptsContent: 'أتقن فهم الرمز (2222.SR)، والسيولة (حجم التداول)، والتقييم (القيمة السوقية). استخدم مساعدنا الذكي لتفسير هذه المؤشرات في ظروف السوق المتقلبة.',
      learnFundTitle: 'التحليل الأساسي',
      learnFundContent: 'تعلم كيفية قراءة الميزانيات العمومية وقوائم الدخل والتدفقات النقدية للشركات السعودية.',
      learnTechTitle: 'المؤشرات الفنية',
      learnTechContent: 'فهم مؤشرات RSI و MACD والمتوسطات المتحركة لتحديد توقيت دخولك في تداول.',
      learnRiskTitle: 'إدارة المخاطر',
      learnRiskContent: 'إدارة أوامر وقف الخسارة وحجم المراكز لحماية رأس مالك في الأسواق المتقلبة.',
      learnStratTitle: 'استراتيجيات التداول المتقدمة',
      learnStratContent: 'استكشاف تداول الاختراق، واستراتيجيات الزخم، والمراجحة في السوق السعودي.',
      learnValTitle: 'تقييم الشركات',
      learnValContent: 'إتقان نماذج التدفقات النقدية المخصومة (DCF) ومقارنات مكررات الربحية لتقييم القطاعات.',
      learnPortTitle: 'نظرية المحفظة الحديثة',
      learnPortContent: 'التنويع عبر القطاعات (البتروكيماويات، البنوك، التقنية) لتحقيق عوائد أفضل.',
      navProfile: "حسابي", totalTurnover: "حجم التداول",
      myAccountTitle: "إعدادات حسابي", accountDetails: "تفاصيل الحساب", accName: "الاسم:", accEmail: "البريد الإلكتروني:", accTier: "العضوية:", btnEditProfile: "تعديل الملف الشخصي",
      myInterests: "الاهتمامات والقطاعات", btnChangeInterests: "تغيير الاهتمامات", myInvestments: "محفظتي الاستثمارية", sharesHdr: "الأسهم", avgPriceHdr: "متوسط السعر (ر.س)", currentPriceHdr: "السعر الحالي (ر.س)", profitHdr: "الربح / الخسارة",
      groupMarket: "نظرة عامة على السوق", groupAnalysis: "تحليل الذكاء الاصطناعي", groupTools: "الأدوات الشخصية",
      finishBtn: "احصل على شارتك",
      levelBeginner: "مبتدئ",
      levelIntermediate: "متوسط 🔒",
      levelAdvanced: "متقدم 🔒",
      learnWelcomeTitle: "هل أنت مستعد لبدء رحلتك؟",
      learnWelcomeText: "اختر درساً من القائمة الجانبية لتبدأ تعلم أساسيات السوق السعودي.",
      courseCompleteTitle: "اكتمل المستوى!",
      courseCompleteText: 'لقد أتقنت دروس هذا المستوى بنجاح.',
    }
  };


  let currentLang = 'ar';
  const langToggleBtn = document.getElementById('langToggle');
  let tasiChart;
  let detailedChart;

  function applyLanguage() {
    document.body.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
    langToggleBtn.innerText = currentLang === 'ar' ? 'English' : 'عربي';
    
    // Update texts
    document.querySelectorAll('[data-key]').forEach(elem => {
       const key = elem.getAttribute('data-key');
       if(translations[currentLang][key]) {
          elem.innerText = translations[currentLang][key];
       }
    });

    // Update placeholders
    document.querySelectorAll('[data-placeholder]').forEach(elem => {
       const key = elem.getAttribute('data-placeholder');
       if(translations[currentLang][key]) {
          elem.placeholder = translations[currentLang][key];
       }
    });

    // Re-render dynamic lists with new language context
    if (typeof renderAIPicks === 'function') renderAIPicks();
    if (typeof renderPredictionList === 'function') renderPredictionList();
    if (typeof window.renderFullNews === 'function') window.renderFullNews('Latest');
    if (typeof updateChartsLanguage === 'function') updateChartsLanguage();
  }

  langToggleBtn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    applyLanguage();
  });

  // Navigation handling & View Toggling
  const navLinks = document.querySelectorAll('.nav-links a');
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      // Reset active states
      document.querySelectorAll('.nav-links li').forEach(li => li.classList.remove('active'));
      // Set active state on clicked link
      e.target.closest('li').classList.add('active');
      
      // Hide all views
      document.querySelectorAll('.view-content').forEach(view => view.classList.remove('active-view'));
      
      // Show selected view
      const link = e.target.closest('a');
      const targetView = link ? link.getAttribute('data-view') : null;
      if(targetView) {
          const viewEl = document.getElementById('view-' + targetView);
          if(viewEl) viewEl.classList.add('active-view');

          if(targetView === 'portfolio') {
             renderPortfolio();
          }
          if(targetView === 'markets') {
             if(typeof renderMarkets === 'function') renderMarkets('All');
          }
          if(targetView === 'learning') {
            // Reset success state if needed
            const success = document.getElementById('courseSuccess');
            const display = document.getElementById('lessonDisplay');
            if(success) success.style.display = 'none';
            if(display) display.style.display = 'block';
          }
      }
    });
  });

  // --- MOCK DATABASE (Expanded Saudi Stocks) ---
  const allStocks = [
    { symbol: '2222.SR', nameEn: 'Saudi Aramco', nameAr: 'أرامكو السعودية', sector: 'Energy', price: 31.25, cap: '7.5', vol: '45M' },
    { symbol: '1120.SR', nameEn: 'Al Rajhi Bank', nameAr: 'مصرف الراجحي', sector: 'Financials', price: 86.40, cap: '345', vol: '32M' },
    { symbol: '2010.SR', nameEn: 'SABIC', nameAr: 'سابك', sector: 'Materials', price: 78.90, cap: '236', vol: '18M' },
    { symbol: '7010.SR', nameEn: 'STC', nameAr: 'الاتصالات السعودية', sector: 'Telecomm', price: 42.10, cap: '210', vol: '25M' },
    { symbol: '1180.SR', nameEn: 'SNB', nameAr: 'البنك الأهلي', sector: 'Financials', price: 38.50, cap: '175', vol: '20M' },
    { symbol: '5110.SR', nameEn: 'Saudi Electricity', nameAr: 'الكهرباء السعودية', sector: 'Utilities', price: 18.20, cap: '75', vol: '12M' },
    { symbol: '1010.SR', nameEn: 'Riyad Bank', nameAr: 'بنك الرياض', sector: 'Financials', price: 25.40, cap: '76', vol: '15M' },
    { symbol: '2001.SR', nameEn: 'Chemanol', nameAr: 'كيمانول', sector: 'Materials', price: 12.15, cap: '1.4', vol: '5M' },
    { symbol: '2280.SR', nameEn: 'Almarai', nameAr: 'المراعي', sector: 'Consumer Goods', price: 55.30, cap: '55', vol: '8M' },
    { symbol: '4002.SR', nameEn: 'Mouwasat', nameAr: 'المواساة', sector: 'Health Care', price: 112.50, cap: '22', vol: '3M' },
    { symbol: '7020.SR', nameEn: 'Mobily', nameAr: 'موبايلي', sector: 'Telecomm', price: 48.20, cap: '37', vol: '10M' },
    { symbol: '2020.SR', nameEn: 'SAFCO', nameAr: 'سافكو', sector: 'Materials', price: 135.40, cap: '81', vol: '4M' },
    { symbol: '1020.SR', nameEn: 'Bank AlJazira', nameAr: 'بنك الجزيرة', sector: 'Financials', price: 16.50, cap: '13', vol: '11M' },
    { symbol: '4001.SR', nameEn: 'Othaim Markets', nameAr: 'أسواق العثيم', sector: 'Consumer Staples', price: 14.10, cap: '12', vol: '6M' },
    { symbol: '2250.SR', nameEn: 'SIIG', nameAr: 'المجموعة السعودية', sector: 'Materials', price: 21.05, cap: '9.4', vol: '7M' },
    { symbol: '1140.SR', nameEn: 'Bank Albilad', nameAr: 'بنك البلاد', sector: 'Financials', price: 39.80, cap: '39', vol: '9M' },
    { symbol: '4190.SR', nameEn: 'Jarir Marketing', nameAr: 'جرير للتسويق', sector: 'Consumer Discretionary', price: 13.50, cap: '16', vol: '14M' },
    { symbol: '2350.SR', nameEn: 'Saudi Kayan', nameAr: 'كيان السعودية', sector: 'Materials', price: 8.90, cap: '13', vol: '19M' },
    { symbol: '3030.SR', nameEn: 'Saudi Cement', nameAr: 'أسمنت السعودية', sector: 'Materials', price: 45.10, cap: '6.9', vol: '2M' },
    { symbol: '2060.SR', nameEn: 'Tasnee', nameAr: 'التصنيع الوطني', sector: 'Materials', price: 11.40, cap: '7.6', vol: '11M' },
    { symbol: '4030.SR', nameEn: 'Bahri', nameAr: 'البحري', sector: 'Energy', price: 24.10, cap: '11', vol: '5M' },
    { icon: '🏦', symbol: '1060.SR', nameEn: 'SABB', nameAr: 'ساب', sector: 'Financials', price: 33.20, cap: '68', vol: '8M' },
    { icon: '🔥', symbol: '2080.SR', nameEn: 'Gas & Industrial', nameAr: 'الغاز والتصنيع', sector: 'Utilities', price: 65.40, cap: '4.9', vol: '1M' },
    { icon: '🏗️', symbol: '4220.SR', nameEn: 'Emaar EC', nameAr: 'إعمار المدينة الاقتصادية', sector: 'Real Estate', price: 8.50, cap: '7.5', vol: '15M' },
    { icon: '🥛', symbol: '6010.SR', nameEn: 'Nadec', nameAr: 'نادك', sector: 'Consumer Goods', price: 32.10, cap: '3.3', vol: '4M' },
    { icon: '🛡️', symbol: '8010.SR', nameEn: 'Company for Coop. Insurance', nameAr: 'التعاونية', sector: 'Insurance', price: 124.20, cap: '18.6', vol: '2M' }
  ];

  // --- GAMIFIED LEARNING LOGIC ---
  let completedLessons = JSON.parse(localStorage.getItem('tt_lessons_done') || '[]');
  let unlockedTiers = JSON.parse(localStorage.getItem('tt_unlocked_tiers') || '["beginner"]');
  let currentTier = 'beginner';

  const allTracks = {
    beginner: [
      { id: 'intro', title: 'learnIntroTitle', content: 'learnIntroContent', label: '1' },
      { id: 'stocks', title: 'learnStocksTitle', content: 'learnStocksContent', label: '2' },
      { id: 'concepts', title: 'learnConceptsTitle', content: 'learnConceptsContent', label: '3' }
    ],
    intermediate: [
      { id: 'fundamental', title: 'learnFundTitle', content: 'learnFundContent', label: '1' },
      { id: 'technical', title: 'learnTechTitle', content: 'learnTechContent', label: '2' },
      { id: 'risk', title: 'learnRiskTitle', content: 'learnRiskContent', label: '3' }
    ],
    advanced: [
      { id: 'strategy', title: 'learnStratTitle', content: 'learnStratContent', label: '1' },
      { id: 'valuation', title: 'learnValTitle', content: 'learnValContent', label: '2' },
      { id: 'portfolio_theory', title: 'learnPortTitle', content: 'learnPortContent', label: '3' }
    ]
  };

  // Add more translations for new lessons
  translations.en.learnFundTitle = 'Fundamental Analysis';
  translations.en.learnFundContent = 'Learn how to read balance sheets, income statements, and cash flows of Saudi companies.';
  translations.en.learnTechTitle = 'Technical Indicators';
  translations.en.learnTechContent = 'Understand RSI, MACD, and Moving Averages to time your entries in TADAWUL.';
  translations.en.learnRiskTitle = 'Risk Management';
  translations.en.learnRiskContent = 'Managing stop losses and position sizing to protect your capital in volatile markets.';
  translations.en.learnStratTitle = 'Advanced Trading Strategies';
  translations.en.learnStratContent = 'Exploring breakout trading, momentum strategies, and arbitrage in the Saudi market.';
  translations.en.learnValTitle = 'Company Valuation';
  translations.en.learnValContent = 'Master DCF models and P/E ratio comparisons for sector-wide valuation.';
  translations.en.learnPortTitle = 'Modern Portfolio Theory';
  translations.en.learnPortContent = 'Diversification across sectors (Petrochemicals, Banking, Tech) for optimal returns.';
  
  translations.ar.learnFundTitle = 'التحليل الأساسي';
  translations.ar.learnFundContent = 'تعلم كيفية قراءة الميزانيات العمومية وقوائم الدخل والتدفقات النقدية للشركات السعودية.';
  translations.ar.learnTechTitle = 'المؤشرات الفنية';
  translations.ar.learnTechContent = 'فهم مؤشرات RSI و MACD والمتوسطات المتحركة لتحديد توقيت دخولك في تداول.';
  translations.ar.learnRiskTitle = 'إدارة المخاطر';
  translations.ar.learnRiskContent = 'إدارة أوامر وقف الخسارة وحجم المراكز لحماية رأس مالك في الأسواق المتقلبة.';
  translations.ar.learnStratTitle = 'استراتيجيات التداول المتقدمة';
  translations.ar.learnStratContent = 'استكشاف تداول الاختراق، واستراتيجيات الزخم، والمراجحة في السوق السعودي.';
  translations.ar.learnValTitle = 'تقييم الشركات';
  translations.ar.learnValContent = 'إتقان نماذج التدفقات النقدية المخصومة (DCF) ومقارنات مكررات الربحية لتقييم القطاعات.';
  translations.ar.learnPortTitle = 'نظرية المحفظة الحديثة';
  translations.ar.learnPortContent = 'التنويع عبر القطاعات (البتروكيماويات، البنوك، التقنية) لتحقيق عوائد أفضل.';

  window.loadTrack = function(tier) {
    if (!unlockedTiers.includes(tier)) {
      alert(currentLang === 'ar' ? 'هذا المستوى مقفل. أكمل المستويات السابقة أولاً.' : 'This level is locked. Complete previous levels first.');
      return;
    }
    currentTier = tier;
    
    // Update active UI
    document.querySelectorAll('.level-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-level') === tier);
    });

    renderRoadmap();
    renderLessonSidebar();
    
    // Hide success, show display
    const success = document.getElementById('courseSuccess');
    const display = document.getElementById('lessonDisplay');
    if (success) success.style.display = 'none';
    if (display) display.style.display = 'block';

    // Load first lesson of track
    loadLesson(allTracks[tier][0].id);
  };

  function renderRoadmap() {
    const stepsContainer = document.getElementById('roadmapSteps');
    if (!stepsContainer) return;

    const track = allTracks[currentTier];
    stepsContainer.innerHTML = track.map(lesson => {
      const isDone = completedLessons.includes(lesson.id);
      return `<div class="roadmap-step ${isDone ? 'completed' : ''}" id="step-${lesson.id}" data-label="${lesson.label}"></div>`;
    }).join('');
  }

  function renderLessonSidebar() {
    const sidebar = document.getElementById('lessonSidebar');
    if (!sidebar) return;

    const track = allTracks[currentTier];
    sidebar.innerHTML = track.map((lesson, index) => {
      const isDone = completedLessons.includes(lesson.id);
      return `
        <button class="lesson-link" data-lesson="${lesson.id}" onclick="loadLesson('${lesson.id}')">
          ${index + 1}. ${translations[currentLang][lesson.title]} ${isDone ? '✓' : ''}
        </button>
      `;
    }).join('');
  }

  window.loadLesson = function(id) {
    const lesson = allTracks[currentTier].find(l => l.id === id);
    if (!lesson) return;

    const display = document.getElementById('lessonDisplay');
    const sidebar = document.getElementById('lessonSidebar');

    // Update Sidebar Active
    sidebar.querySelectorAll('.lesson-link').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lesson') === id);
    });

    // Update Roadmap Active
    document.querySelectorAll('.roadmap-step').forEach(step => {
      step.classList.toggle('active', step.id === `step-${id}`);
    });

    const track = allTracks[currentTier];
    const currentIndex = track.findIndex(l => l.id === id);
    const isLast = currentIndex === track.length - 1;
    const nextId = isLast ? 'finish_tier' : track[currentIndex + 1].id;

    display.innerHTML = `
      <div class="widget animate-fade-in" style="background: var(--bg-panel); border: 1px solid var(--border); border-radius: 12px; padding: 2rem;">
        <h3 style="color: var(--accent-primary); margin-bottom: 1.5rem; font-size: 1.4rem;">${translations[currentLang][lesson.title]}</h3>
        <p style="line-height: 1.8; color: var(--text-secondary); margin-bottom: 2rem; font-size: 1.05rem;">${translations[currentLang][lesson.content]}</p>
        <div class="interactive-action">
          <button class="primary-btn" onclick="completeAndNext('${id}', '${nextId}')" style="padding: 10px 25px; font-weight: 600;">
            ${isLast ? (currentLang === 'ar' ? 'إنهاء المستوى' : 'Finish Level') : (currentLang === 'ar' ? 'الدرس التالي' : 'Next Lesson')}
          </button>
        </div>
      </div>
    `;
  };

  window.completeAndNext = function(currentId, nextId) {
    if (!completedLessons.includes(currentId)) {
      completedLessons.push(currentId);
      localStorage.setItem('tt_lessons_done', JSON.stringify(completedLessons));
    }

    if (nextId === 'finish_tier') {
      handleTierCompletion();
    } else {
      renderLessonSidebar();
      renderRoadmap();
      loadLesson(nextId);
    }
  };

  function handleTierCompletion() {
    const success = document.getElementById('courseSuccess');
    const display = document.getElementById('lessonDisplay');
    
    let badgeName = "Market Novice";
    let nextTier = null;

    if (currentTier === 'beginner') {
      badgeName = currentLang === 'ar' ? "شارات: مبتدئ تداول" : "Badge: Market Novice";
      nextTier = 'intermediate';
    } else if (currentTier === 'intermediate') {
      badgeName = currentLang === 'ar' ? "شارات: محلل استراتيجي" : "Badge: Strategy Analyst";
      nextTier = 'advanced';
    } else {
      badgeName = currentLang === 'ar' ? "شارات: محترف تداول" : "Badge: Tadawul Pro";
    }

    if (nextTier && !unlockedTiers.includes(nextTier)) {
      unlockedTiers.push(nextTier);
      localStorage.setItem('tt_unlocked_tiers', JSON.stringify(unlockedTiers));
      
      // Update selector buttons
      const nextBtn = document.querySelector(`.level-btn[data-level="${nextTier}"]`);
      if (nextBtn) {
        nextBtn.classList.remove('locked');
        nextBtn.innerText = translations[currentLang][`level${nextTier.charAt(0).toUpperCase() + nextTier.slice(1)}`].replace(' 🔒', '');
      }
    }

    if (display) display.style.display = 'none';
    if (success) {
      success.style.display = 'block';
      success.querySelector('h2').innerText = currentLang === 'ar' ? 'اكتمل المستوى!' : 'Level Complete!';
      success.querySelector('p').innerText = currentLang === 'ar' ? `لقد أتقنت دروس المستوى ${currentTier}.` : `You have mastered the ${currentTier} track.`;
      success.querySelector('.badge').innerText = badgeName;
      success.querySelector('.badge').className = 'badge badge-card';
    }

    renderLessonSidebar();
    renderRoadmap();
  }

  // Initial markers and state
  document.querySelectorAll('.level-btn').forEach(btn => {
    const level = btn.getAttribute('data-level');
    if (unlockedTiers.includes(level)) {
      btn.classList.remove('locked');
    }
    btn.addEventListener('click', () => loadTrack(level));
  });

  // Initial load
  loadTrack('beginner');


  // Bind lesson links
  document.querySelectorAll('.lesson-link').forEach(btn => {
    btn.addEventListener('click', () => loadLesson(btn.getAttribute('data-lesson')));
  });

  // --- PORTFOLIO "ADD STOCK" BUTTON ---
  const portAddBtn = document.getElementById('portAddStockBtn');
  if (portAddBtn) {
    portAddBtn.addEventListener('click', () => {
      const query = prompt(currentLang === 'ar' ? 'ادخل اسم السهم أو الرمز:' : 'Enter Stock Name or Ticker:', 'Aramco');
      if (!query) return;
      
      const stock = allStocks.find(s => 
        s.symbol.toLowerCase().includes(query.toLowerCase()) || 
        s.nameEn.toLowerCase().includes(query.toLowerCase()) ||
        s.nameAr.includes(query)
      );
      
      if (stock) {
        addToPortfolio(stock);
      } else {
        alert(currentLang === 'ar' ? 'السهم غير موجود.' : 'Stock not found.');
      }
    });
  }


  // --- INTERACTIVE SEARCH BAR ---
  const globalSearch = document.getElementById('globalSearch');
  const searchResults = document.getElementById('searchResults');

  globalSearch.addEventListener('input', (e) => {
     const query = e.target.value.toLowerCase().trim();
     if(query.length < 2) {
        searchResults.style.display = 'none';
        return;
     }

     const matches = allStocks.filter(s => 
        (s.nameEn && s.nameEn.toLowerCase().includes(query)) || 
        (s.nameAr && s.nameAr.includes(query)) || 
        s.symbol.toLowerCase().includes(query)
     );

     if(matches.length > 0) {
        searchResults.innerHTML = matches.map(m => `
          <div class="result-item" onclick="selectSearchItem('${m.symbol}', '${currentLang === 'ar' ? m.nameAr : m.nameEn}')">
             <div><strong>${currentLang === 'ar' ? m.nameAr : m.nameEn}</strong> <span style="color:var(--text-secondary);font-size:0.8rem;">${m.sector}</span></div>
             <div style="color:var(--accent-primary);">${m.symbol}</div>
          </div>
        `).join('');
        searchResults.style.display = 'block';
     } else {
        searchResults.innerHTML = `<div class="result-item">No results found</div>`;
        searchResults.style.display = 'block';
     }
  });

  // Close search on click outside
  document.addEventListener('click', (e) => {
    if(!e.target.closest('.search-bar-container')) {
       searchResults.style.display = 'none';
    }
  });

  window.selectSearchItem = function(symbol, name) {
     const stock = allStocks.find(s => s.symbol === symbol);
     if (!stock) return;

     globalSearch.value = name;
     searchResults.style.display = 'none';

     // Navigate to Asset Details View
     document.querySelectorAll('.view-content').forEach(view => view.classList.remove('active-view'));
     const detailView = document.getElementById('view-asset-details');
     if(detailView) detailView.classList.add('active-view');

     // Populate Details
     document.getElementById('detailAssetName').innerText = `${currentLang === 'ar' ? stock.nameAr : stock.nameEn} (${stock.symbol})`;
     document.getElementById('detailAssetPrice').innerText = `${stock.price} SAR`;
     document.getElementById('detailAssetCap').innerText = `${stock.cap} B SAR`;
     document.getElementById('detailAssetVolume').innerText = stock.vol;

     // Simple Insight
     const insights = {
        '2222.SR': currentLang === 'ar' ? 'سهم دفاعي مستقر ذو توزيعات عالية.' : 'Stable defensive stock with high dividends.',
        '1120.SR': currentLang === 'ar' ? 'نمو قوي مدفوع بالقطاع مصرفي.' : 'Strong growth driven by the banking sector.',
        'DEFAULT': currentLang === 'ar' ? 'تحليل تقني يشير إلى استقرار مع ترقب لنتائج الأرباح.' : 'Technical analysis suggests stability with anticipation of earnings results.'
     };
     document.getElementById('detailAiInsight').innerText = insights[stock.symbol] || insights['DEFAULT'];

     // Add to Portfolio context
     const buyBtn = document.getElementById('addToPortfolioBtn');
     buyBtn.onclick = () => addToPortfolio(stock);

     // Render Detail Chart
     renderDetailChart(stock);
  };

  // Virtual Portfolio State
  let portfolio = [];

  function addToPortfolio(stock) {
      const shares = prompt(currentLang === 'ar' ? 'أدخل عدد الأسهم المراد شراؤها:' : 'Enter number of shares to buy:', '100');
      if (!shares || isNaN(shares)) return;

      const item = {
          symbol: stock.symbol,
          nameEn: stock.nameEn,
          nameAr: stock.nameAr,
          shares: parseInt(shares),
          avgPrice: stock.price,
          currentPrice: stock.price,
          pl: 0
      };

      portfolio.push(item);
      renderPortfolio();
      alert(currentLang === 'ar' ? 'تمت إضافة السهم للمحفظة.' : 'Added to portfolio.');
  }

  function renderPortfolio() {
      const body = document.getElementById('portfolioBody');
      if (!body) return;

      let totalValue = 0;
      let totalPL = 0;

      body.innerHTML = portfolio.map((item, index) => {
          const val = item.shares * item.currentPrice;
          const plVal = (item.currentPrice - item.avgPrice) * item.shares;
          totalValue += val;
          totalPL += plVal;

          return `
            <tr>
              <td><strong>${currentLang === 'ar' ? item.nameAr : item.nameEn}</strong><br><small>${item.symbol}</small></td>
              <td>${item.shares}</td>
              <td>${item.avgPrice.toFixed(2)}</td>
              <td>${item.currentPrice.toFixed(2)}</td>
              <td><span class="${plVal >= 0 ? 'positive' : 'negative'}">${plVal.toFixed(2)} SAR</span></td>
              <td><button class="delete-btn-red" onclick="removeFromPortfolio(${index})">✖</button></td>
            </tr>
          `;
      }).join('');

      document.getElementById('portTotalValue').innerText = `${totalValue.toLocaleString()} SAR`;
      const plEl = document.getElementById('portTotalPL');
      plEl.innerText = `${totalPL.toFixed(2)} SAR`;
      plEl.className = totalPL >= 0 ? 'positive' : 'negative';
  }

  window.removeFromPortfolio = (index) => {
      portfolio.splice(index, 1);
      renderPortfolio();
  };

  let detailChart;
  function renderDetailChart(stock) {
      const dCtx = document.getElementById('assetDetailChart');
      if(!dCtx) return;
      if (detailChart) detailChart.destroy();

      const price = stock.price;
      const data = [price*0.9, price*0.95, price*0.92, price*0.98, price*0.96, price*0.99, price];

      detailChart = new Chart(dCtx, {
          type: 'line',
          data: {
              labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Today'],
              datasets: [{
                  label: 'Price History',
                  data: data,
                  borderColor: primaryColor,
                  tension: 0.4,
                  fill: true,
                  backgroundColor: 'rgba(30, 58, 138, 0.1)'
              }]
          },
          options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { display: false } },
              scales: {
                  x: { grid: { display: false }, ticks: { font: { family: 'Cairo' } } },
                  y: { grid: { color: '#e2e8f0' } }
              }
          }
      });
  }

  // Mock Data for AI Picks
  const aiPicks = [
    { symbol: '2222.SR', nameEn: 'Saudi Aramco', nameAr: 'أرامكو السعودية', price: '31.25', pred: '+2.4%', up: true },
    { symbol: '1120.SR', nameEn: 'Al Rajhi Bank', nameAr: 'مصرف الراجحي', price: '86.40', pred: '+1.8%', up: true },
    { symbol: '2010.SR', nameEn: 'SABIC', nameAr: 'سابك', price: '78.90', pred: '-0.5%', up: false },
    { symbol: '7010.SR', nameEn: 'STC', nameAr: 'الاتصالات السعودية', price: '42.10', pred: '+3.1%', up: true },
    { symbol: '1180.SR', nameEn: 'SNB', nameAr: 'البنك الأهلي', price: '38.50', pred: '+1.2%', up: true }
  ];

  const aiPicksList = document.getElementById('aiPicksList');
  function renderAIPicks() {
    if(aiPicksList) {
        aiPicksList.innerHTML = aiPicks.map(stock => `
          <li>
            <div class="stock-info">
              <span class="symbol">${stock.symbol}</span>
              <span class="name">${currentLang === 'ar' ? stock.nameAr : stock.nameEn}</span>
            </div>
            <div class="stock-stats">
              <span class="price">${stock.price} SAR</span>
              <span class="pred ${stock.up ? 'up' : 'down'}">${stock.pred} AI</span>
            </div>
          </li>
        `).join('');
    }
  }
  renderAIPicks();

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

  // Mock Data for News Sentiment
  const newsItems = [
    { title: 'OPEC+ maintains production cuts, boosting energy sector outlook.', source: 'Reuters', time: `Today, ${dateStr}`, sentiment: 'Uptrend', pos: true },
    { title: 'Foreign investment in Tadawul reaches record high this quarter.', source: 'Bloomberg', time: `Today, ${dateStr}`, sentiment: 'Uptrend', pos: true },
    { title: 'Inflation ticks up slightly, raising concerns for consumer goods.', source: 'Local News', time: `Today, ${dateStr}`, sentiment: 'Downtrend', pos: false },
  ];

  const newsList = document.getElementById('newsList');
  newsList.innerHTML = newsItems.map(news => `
    <div class="news-item">
      <div class="news-title">${news.title}</div>
      <div class="news-meta">
        <span>${news.source} • ${news.time}</span>
        <span class="sentiment ${news.pos ? 'positive' : 'negative'}">${news.sentiment}</span>
      </div>
    </div>
  `).join('');

  // Initialize Chart.js for TASI Prediction
  const ctx = document.getElementById('predictionChart').getContext('2d');
  
  // Custom theme colors for dark mode chart
  const gridColor = '#2d3139';
  const textColor = '#94a3b8';
  const primaryColor = '#3b82f6';

  tasiChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Day -6', 'Day -5', 'Day -4', 'Day -3', 'Day -2', 'Yesterday', 'Today', 'Day +1', 'Day +2', 'Day +3', 'Day +4', 'Day +5', 'Day +6', 'Day +7'],
      datasets: [
        {
          label: 'Historical',
          data: [10800, 10850, 10980, 10910, 10930, 10935, 10942, null, null, null, null, null, null, null],
          borderColor: '#94a3b8',
          backgroundColor: 'transparent',
          borderWidth: 2,
          tension: 0.4,
          pointRadius: 0
        },
        {
          label: 'AI Prediction',
          data: [null, null, null, null, null, null, 10942, 10990, 11030, 11100, 11080, 11150, 11200, 11250],
          borderColor: primaryColor,
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          borderWidth: 2,
          borderDash: [5, 5],
          tension: 0.4,
          fill: true,
          pointBackgroundColor: primaryColor,
          pointRadius: [0,0,0,0,0,0, 4, 0,0,0,0,0,0, 4]
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: true, labels: { color: textColor, usePointStyle: true, boxWidth: 8 } },
        tooltip: { mode: 'index', intersect: false, backgroundColor: '#1a1d24', titleColor: '#e2e8f0', bodyColor: '#e2e8f0', borderColor: gridColor, borderWidth: 1 }
      },
      scales: {
        x: { grid: { color: gridColor, drawBorder: false }, ticks: { color: textColor } },
        y: { grid: { color: gridColor, drawBorder: false }, ticks: { color: textColor } }
      },
      interaction: { mode: 'nearest', axis: 'x', intersect: false }
    }
  });

  const predictionControls = document.querySelectorAll('#predictionControls button');
  predictionControls.forEach(btn => {
    btn.addEventListener('click', (e) => {
      predictionControls.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      const range = e.target.getAttribute('data-range');
      
      if(range === '30') {
        tasiChart.data.labels = ['Week -3', 'Week -2', 'Week -1', 'This Week', 'Week +1', 'Week +2', 'Week +3', 'Week +4'];
        tasiChart.data.datasets[0].data = [11800, 12100, 12300, 12450, null, null, null, null];
        tasiChart.data.datasets[1].data = [null, null, null, 12450, 12600, 12800, 12950, 13100];
        tasiChart.data.datasets[1].pointRadius = [0,0,0,4,0,0,0,4];
      } else if(range === '90') {
        tasiChart.data.labels = ['Month -2', 'Month -1', 'This Month', 'Month +1', 'Month +2', 'Month +3'];
        tasiChart.data.datasets[0].data = [11500, 11900, 12450, null, null, null];
        tasiChart.data.datasets[1].data = [null, null, 12450, 12900, 13400, 13800];
        tasiChart.data.datasets[1].pointRadius = [0,0,4,0,0,4];
      } else {
        // Default 7D
        tasiChart.data.labels = ['Day -6', 'Day -5', 'Day -4', 'Day -3', 'Day -2', 'Yesterday', 'Today', 'Day +1', 'Day +2', 'Day +3', 'Day +4', 'Day +5', 'Day +6', 'Day +7'];
        tasiChart.data.datasets[0].data = [12200, 12250, 12380, 12310, 12400, 12420, 12450, null, null, null, null, null, null, null];
        tasiChart.data.datasets[1].data = [null, null, null, null, null, null, 12450, 12490, 12530, 12600, 12580, 12650, 12700, 12750];
        tasiChart.data.datasets[1].pointRadius = [0,0,0,0,0,0, 4, 0,0,0,0,0,0, 4];
      }
      tasiChart.update();
    });
  });

  // --- POPULATE MARKETS VIEW ---
  const marketsTable = document.querySelector('#marketsTable tbody');
  const marketTabs = document.querySelectorAll('#view-markets .filters button');

  if(marketsTable) {
      const marketData = [
          { asset: 'TASI Index', type: 'Indices', open: '10,935', high: '10,950', low: '10,920', close: '10,942', vol: '120M', action: 'Buy' },
          { asset: 'Saudi Aramco', type: 'Stocks', open: '31.10', high: '31.40', low: '31.05', close: '31.25', vol: '45M', action: 'Hold' },
          { asset: 'Al Rajhi', type: 'Stocks', open: '85.50', high: '86.80', low: '85.20', close: '86.40', vol: '32M', action: 'Buy' },
          { asset: 'SABIC', type: 'Stocks', open: '79.20', high: '79.50', low: '78.50', close: '78.90', vol: '18M', action: 'Sell' },
          { asset: 'Brent Crude', type: 'Commodities', open: '$81.50', high: '$82.80', low: '$81.20', close: '$82.40', vol: '-', action: 'Buy' },
          { asset: 'Gold', type: 'Commodities', open: '$2,300', high: '$2,315', low: '$2,295', close: '$2,310', vol: '-', action: 'Hold' },
          { asset: 'USD/SAR', type: 'Currencies', open: '3.75', high: '3.75', low: '3.75', close: '3.75', vol: '-', action: 'Hold' },
          { asset: 'EUR/SAR', type: 'Currencies', open: '4.10', high: '4.12', low: '4.08', close: '4.11', vol: '-', action: 'Buy' }
      ];

      window.renderMarkets = function(type = 'All') {
          const marketsTable = document.querySelector('#marketsTable tbody');
          if(!marketsTable) return;

          const marketData = [
              { asset: 'TASI Index', type: 'Indices', open: '10,935', high: '10,950', low: '10,920', close: '10,942', vol: '120M' },
              { asset: 'Saudi Aramco', type: 'Stocks', open: '31.10', high: '31.40', low: '31.05', close: '31.25', vol: '45M' },
              { asset: 'Al Rajhi', type: 'Stocks', open: '85.50', high: '86.80', low: '85.20', close: '86.40', vol: '32M' },
              { asset: 'SABIC', type: 'Stocks', open: '79.20', high: '79.50', low: '78.50', close: '78.90', vol: '18M' },
              { asset: 'SEC', type: 'Stocks', open: '18.10', high: '18.40', low: '18.05', close: '18.20', vol: '12M' },
              { asset: 'Brent Crude', type: 'Commodities', open: '$81.50', high: '$82.80', low: '$81.20', close: '$82.40', vol: '-' },
              { asset: 'Gold', type: 'Commodities', open: '$2,300', high: '$2,315', low: '$2,295', close: '$2,310', vol: '-' },
              { asset: 'USD/SAR', type: 'Currencies', open: '3.75', high: '3.75', low: '3.75', close: '3.75', vol: '-' }
          ];

          // Handle loose category matching
          let matchType = type;
          if(type === 'الأسهم') matchType = 'Stocks';
          if(type === 'السلع') matchType = 'Commodities';
          if(type === 'المؤشرات') matchType = 'Indices';
          if(type === 'العملات') matchType = 'Currencies';
          
          const filtered = matchType === 'All' || matchType === 'الكل' ? marketData : marketData.filter(m => m.type === matchType || matchType.includes(m.type));
          marketsTable.innerHTML = filtered.map(row => `
              <tr class="animate-fade-in">
                <td><strong>${row.asset}</strong></td>
                <td class="text-mono">${row.open}</td>
                <td class="text-mono color-up">${row.high}</td>
                <td class="text-mono color-down">${row.low}</td>
                <td class="text-mono highlight"><strong>${row.close}</strong></td>
                <td class="text-mono">${row.vol}</td>
                <td style="cursor:pointer; font-size:1.2rem; color:var(--text-secondary);" onclick="this.style.color=this.style.color==='var(--text-secondary)'?'var(--success)':'var(--text-secondary)'; alert(currentLang === 'ar' ? 'تمت الإضافة إلى المراقبة' : 'Added to Watchlist!');">★</td>
              </tr>
          `).join('');
      };

      // Initial render for markets if visible
      window.renderMarkets('All');

      marketTabs.forEach(btn => {
         btn.addEventListener('click', (e) => {
            marketTabs.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            window.renderMarkets(e.target.innerText);
         });
      });
  }

  // Detailed Prediction Chart and List
  const detailedCtx = document.getElementById('detailedPredictionChart');
  const predictionAssetList = document.getElementById('predictionAssetList');
  const selectedPredictAsset = document.getElementById('selectedPredictAsset');


  function renderPredictionList() {
    if (predictionAssetList) {
        predictionAssetList.innerHTML = aiPicks.map(stock => `
          <li class="prediction-item" style="cursor:pointer;" data-symbol="${stock.symbol}" data-name-en="${stock.nameEn}" data-name-ar="${stock.nameAr}" data-price="${stock.price}" data-up="${stock.up}">
            <div class="stock-info">
              <span class="symbol">${stock.symbol}</span>
              <span class="name">${currentLang === 'ar' ? stock.nameAr : stock.nameEn}</span>
            </div>
            <div class="stock-stats">
              <span class="price">${stock.price} SAR</span>
              <span class="pred ${stock.up ? 'up' : 'down'}">${stock.pred}</span>
            </div>
          </li>
        `).join('');
    }
  }

  function updateChartsLanguage() {
    if(tasiChart) {
      tasiChart.data.datasets[0].label = currentLang === 'ar' ? 'تاريخي' : 'Historical';
      tasiChart.data.datasets[1].label = currentLang === 'ar' ? 'توقع الذكاء' : 'AI Prediction';
      tasiChart.update();
    }
    if(detailedChart) {
      detailedChart.data.datasets[0].label = currentLang === 'ar' ? 'السعر التاريخي' : 'Historical Price';
      detailedChart.data.datasets[1].label = currentLang === 'ar' ? 'توقع الذكاء الاصطناعي' : 'AI Forecast Pathway';
      
      // Update the active item title if any
      const activeItem = document.querySelector('.prediction-item[style*="background"]'); 
      if(activeItem && selectedPredictAsset) {
          const nameAr = activeItem.getAttribute('data-name-ar');
          const nameEn = activeItem.getAttribute('data-name-en');
          const symbol = activeItem.getAttribute('data-symbol');
          selectedPredictAsset.innerText = currentLang === 'ar' ? `${nameAr} (${symbol})` : `${nameEn} (${symbol})`;
      }
      detailedChart.update();
    }
  }

  if (detailedCtx && predictionAssetList) {
      renderPredictionList();

      detailedChart = new Chart(detailedCtx, {
        type: 'line',
        data: {
          labels: ['M1', 'M2', 'M3', 'M4', 'M5', 'Current', 'M+1', 'M+2', 'M+3', 'M+4', 'M+5', 'M+6'],
          datasets: [
            {
              label: currentLang === 'ar' ? 'السعر التاريخي' : 'Historical Price',
              data: [10800, 10850, 10900, 10920, 10935, 10942, null, null, null, null, null, null],
              borderColor: '#94a3b8',
              tension: 0.3
            },
            {
              label: currentLang === 'ar' ? 'توقع الذكاء الاصطناعي' : 'AI Forecast Pathway',
              data: [null, null, null, null, null, 10942, 11050, 11180, 11300, 11450, 11600, 11800],
              borderColor: primaryColor,
              borderDash: [5,5],
              tension: 0.3,
              fill: true,
              backgroundColor: 'rgba(59, 130, 246, 0.1)'
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { 
            legend: { labels: { color: textColor, font: { family: 'Cairo' } } },
            tooltip: { backgroundColor: '#1a1d24', titleFont: { family: 'Cairo' }, bodyFont: { family: 'Cairo' } }
          },
          scales: {
             x: { ticks: { color: textColor, font: { family: 'Cairo' } }, grid: { color: gridColor } },
             y: { ticks: { color: textColor }, grid: { color: gridColor } }
          }
        }
      });

      // Selection Listener for dynamic updates
      predictionAssetList.addEventListener('click', (e) => {
        const item = e.target.closest('.prediction-item');
        if (!item) return;

        // Visual feedback
        document.querySelectorAll('.prediction-item').forEach(el => el.style.background = 'transparent');
        item.style.background = 'var(--bg-panel-hover)';

        const symbol = item.getAttribute('data-symbol');
        const nameEn = item.getAttribute('data-name-en');
        const nameAr = item.getAttribute('data-name-ar');
        const price = parseFloat(item.getAttribute('data-price'));
        const isUp = item.getAttribute('data-up') === 'true';

        // Update Title
        if (selectedPredictAsset) {
          selectedPredictAsset.innerText = currentLang === 'ar' ? `${nameAr} (${symbol})` : `${nameEn} (${symbol})`;
        }

        // Generate dynamic mock data based on selected stock price
        const hist = [price * 0.95, price * 0.94, price * 0.97, price * 0.96, price * 0.99, price];
        const pred = isUp ? 
          [null, null, null, null, null, price, price * 1.02, price * 1.05, price * 1.07, price * 1.10, price * 1.12, price * 1.15] :
          [null, null, null, null, null, price, price * 0.98, price * 0.96, price * 0.94, price * 0.92, price * 0.90, price * 0.88];

        detailedChart.data.datasets[0].data = hist.concat(new Array(6).fill(null));
        detailedChart.data.datasets[1].data = pred;
        
        const trendColor = isUp ? primaryColor : '#dc2626';
        detailedChart.data.datasets[1].borderColor = trendColor;
        detailedChart.data.datasets[1].backgroundColor = isUp ? 'rgba(59, 130, 246, 0.1)' : 'rgba(220, 38, 38, 0.1)';
        
        detailedChart.update();
      });
  }

  // --- POPULATE FULL NEWS LIST & FILTERS ---
  const fullNewsList = document.getElementById('fullNewsList');
  if(fullNewsList) {
      const moreNewsItems = [
          { titleEn: 'OPEC+ maintains production cuts, boosting energy sector outlook.', titleAr: 'أوبك+ تحافظ على تخفيضات الإنتاج، مما يعزز توقعات قطاع الطاقة.', source: 'Reuters', time: `Today, ${dateStr}`, sentiment: 'Uptrend', pos: true, category: 'Energy' },
          { titleEn: 'Foreign investment in Tadawul reaches record high this quarter.', titleAr: 'الاستثمار الأجنبي في تداول يصل إلى مستوى قياسي هذا الربع.', source: 'Bloomberg', time: `Today, ${dateStr}`, sentiment: 'Uptrend', pos: true, category: 'Macro' },
          { titleEn: 'Inflation ticks up slightly, raising concerns for consumer goods.', titleAr: 'التضخم يرتفع بشكل طفيف، مما يثير مخاوف بشأن السلع الاستهلاكية.', source: 'Local News', time: `Today, ${dateStr}`, sentiment: 'Downtrend', pos: false, category: 'Macro' },
          { titleEn: 'Tech sector expects a surge in Q3 earnings following new digital initiatives.', titleAr: 'قطاع التكنولوجيا يتوقع طفرة في أرباح الربع الثالث.', source: 'Tech Daily', time: '8h ago', sentiment: 'Uptrend', pos: true, category: 'Tech' },
          { titleEn: 'Global supply chain issues slightly impacting local manufacturing outputs.', titleAr: 'مشاكل سلسلة التوريد تؤثر على مخرجات التصنيع.', source: 'Economy Now', time: '1d ago', sentiment: 'Neutral', pos: false, category: 'Macro' },
          { titleEn: 'Banking index rises as interest rates stabilize.', titleAr: 'مؤشر البنوك يرتفع مع استقرار أسعار الفائدة.', source: 'Financial Times', time: '1d ago', sentiment: 'Uptrend', pos: true, category: 'Macro' },
          { titleEn: 'Saudi AI data center investments double in 2026, driving tech stock momentum.', titleAr: 'استثمارات مراكز الذكاء الاصطناعي السعودية تتضاعف في 2026.', source: 'Tech Review', time: '2h ago', sentiment: 'Uptrend', pos: true, category: 'Tech' },
          { titleEn: 'Renewable energy mega-project announced globally, impacts oil demand forecasts.', titleAr: 'الإعلان عن مشروع ضخم للطاقة المتجددة يؤثر على الطلب على النفط.', source: 'Energy Wire', time: '12h ago', sentiment: 'Downtrend', pos: false, category: 'Energy' }
      ];

      window.renderFullNews = function(category = 'Latest') {
         // Fallback if category relies on HTML values (Latest, Macro, Energy, Tech) or Arabic versions. Handle internally easily:
         let filterCat = category === 'Latest' || category === 'الأحدث' ? 'Latest' : category;
         if(category === 'كلي' || category === 'ماكرو') filterCat = 'Macro';
         if(category === 'طاقة' || category === 'الطاقة') filterCat = 'Energy';
         if(category === 'تقنية' || category === 'التكنولوجيا') filterCat = 'Tech';

         const filtered = filterCat === 'Latest' ? moreNewsItems : moreNewsItems.filter(n => n.category === filterCat || filterCat.includes(n.category));
         fullNewsList.innerHTML = filtered.map(news => `
           <div class="news-item">
             <div class="news-title" style="font-size: 1.1rem; font-weight: 500;">${currentLang === 'ar' ? news.titleAr : news.titleEn}</div>
             <p style="color: var(--text-secondary); margin-bottom: 0.8rem; font-size: 0.9rem;">
                ${currentLang === 'ar' ? `تحليل الذكاء الاصطناعي: سيؤثر بشكل أساسي على احتمالية ${news.sentiment === 'Uptrend' ? 'الاتجاه الصاعد' : 'الاتجاه الهابط'} خلال 48 ساعة القادمة.` : `Detailed AI analysis suggests this relates to ${news.sentiment === 'Uptrend' ? 'uptrend' : 'downtrend'} probability.`}
             </p>
             <div class="news-meta">
               <span>${news.source} • ${news.time} • <a href="#" style="color:var(--accent-primary); text-decoration:none;">${currentLang === 'ar' ? 'اقرأ المزيد' : 'Read Article'}</a></span>
               <span class="sentiment ${news.pos ? 'positive' : 'negative'}">${currentLang === 'ar' ? (news.sentiment === 'Uptrend' ? 'صاعد' : 'هابط') : news.sentiment}</span>
             </div>
           </div>
         `).join('') || '<p>No news found for this category.</p>';
      };

      // Initial render
      window.renderFullNews('Latest');

      // Setup Listeners
      const newsFilters = document.querySelectorAll('#view-news .filters button');
      newsFilters.forEach(btn => {
         btn.addEventListener('click', (e) => {
            newsFilters.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            window.renderFullNews(e.target.innerText);
         });
      });
  }

  // --- AUTHENTICATION LOGIC ---
  let authMode = 'login'; // 'login' or 'signup'
  const authModal = document.getElementById('loginModal');
  const authToggleBtn = document.getElementById('authToggleBtn');
  const authToggleText = document.getElementById('authToggleText');
  const authNameInput = document.getElementById('authName');
  const authEmailInput = document.getElementById('authEmail');
  const authPassInput = document.getElementById('authPass');
  const submitAuthBtn = document.getElementById('submitAuth');
  const loginModalTitle = document.getElementById('loginModalTitle');

  function updateAuthUI() {
    const user = JSON.parse(localStorage.getItem('tt_current_user'));
    const headerAuth = document.getElementById('headerAuth');
    const navProfileItem = document.getElementById('navProfileItem');

    if (user && headerAuth) {
      const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
      headerAuth.innerHTML = `
        <div class="user-profile-header" style="display: flex; align-items: center; gap: 10px; cursor: pointer;" id="headerUserTrigger">
          <div class="avatar" style="width:36px; height:36px; border-radius:50%; background:var(--accent-primary); display:flex; align-items:center; justify-content:center; font-weight:bold; color:#fff; border: 2px solid rgba(255,255,255,0.1);">${initials}</div>
          <div class="user-summary" style="display: flex; flex-direction: column;">
             <span class="name" style="font-size: 0.85rem; font-weight: 600; color: #fff;">${user.name}</span>
             <span class="role" style="font-size: 0.7rem; color: var(--success);">${user.tier} Member</span>
          </div>
        </div>
      `;
      if (navProfileItem) navProfileItem.style.display = 'block';

      // Update Profile View data
      const profileName = document.getElementById('profileName');
      const profileEmail = document.getElementById('profileEmail');
      if (profileName) profileName.innerText = user.name;
      if (profileEmail) profileEmail.innerText = user.email;

      // Logout logic
      document.getElementById('headerUserTrigger').addEventListener('click', () => {
        if (confirm(currentLang === 'ar' ? 'هل تريد تسجيل الخروج؟' : 'Logout of your account?')) {
          localStorage.removeItem('tt_current_user');
          location.reload();
        }
      });
    }
  }

  // Initial Auth UI check
  updateAuthUI();

  if (authToggleBtn) {
    authToggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      authMode = authMode === 'login' ? 'signup' : 'login';
      
      if (authMode === 'signup') {
        loginModalTitle.innerText = currentLang === 'ar' ? 'إنشاء حساب جديد' : 'Create New Account';
        authNameInput.style.display = 'block';
        submitAuthBtn.innerText = currentLang === 'ar' ? 'إنشاء حساب' : 'Sign Up';
        authToggleText.innerText = currentLang === 'ar' ? 'لديك حساب بالفعل؟' : 'Already have an account?';
        authToggleBtn.innerText = currentLang === 'ar' ? 'تسجيل دخول' : 'Login';
      } else {
        loginModalTitle.innerText = currentLang === 'ar' ? 'تسجيل دخول' : 'Login';
        authNameInput.style.display = 'none';
        submitAuthBtn.innerText = currentLang === 'ar' ? 'دخول' : 'Login';
        authToggleText.innerText = currentLang === 'ar' ? 'ليس لديك حساب؟' : "Don't have an account?";
        authToggleBtn.innerText = currentLang === 'ar' ? 'إنشاء حساب' : 'Sign Up';
      }
    });
  }

  if (submitAuthBtn) {
    submitAuthBtn.addEventListener('click', () => {
      const email = authEmailInput.value.trim();
      const pass = authPassInput.value.trim();
      const name = authNameInput.value.trim();

      if (!email || !pass || (authMode === 'signup' && !name)) {
        alert(currentLang === 'ar' ? 'يرجى ملء جميع الحقول.' : 'Please fill in all fields.');
        return;
      }

      const users = JSON.parse(localStorage.getItem('tt_users') || '[]');

      if (authMode === 'signup') {
        if (users.find(u => u.email === email)) {
          alert(currentLang === 'ar' ? 'هذا البريد الإلكتروني مسجل بالفعل.' : 'Email already registered.');
          return;
        }
        const newUser = { name, email, pass, tier: 'Standard', joinDate: new Date().toLocaleDateString() };
        users.push(newUser);
        localStorage.setItem('tt_users', JSON.stringify(users));
        localStorage.setItem('tt_current_user', JSON.stringify(newUser));
        alert(currentLang === 'ar' ? 'تم إنشاء الحساب بنجاح!' : 'Account created successfully!');
      } else {
        const user = users.find(u => u.email === email && u.pass === pass);
        if (!user) {
          alert(currentLang === 'ar' ? 'بيانات الدخول غير صحيحة.' : 'Invalid login credentials.');
          return;
        }
        localStorage.setItem('tt_current_user', JSON.stringify(user));
      }

      updateAuthUI();
      if (authModal) authModal.style.display = 'none';
    });
  }

  // --- GLOBAL MODAL EVENT DELEGATION ---
  document.addEventListener('click', (e) => {
    // Open Modal
    if (e.target.closest('#loginBtn')) {
      if (authModal) authModal.style.display = 'flex';
    }
    // Cancel Auth
    if (e.target.closest('#cancelAuth')) {
      if (authModal) authModal.style.display = 'none';
    }

    // Create Alert Modal
    if (e.target.closest('#view-alerts .primary-btn') || e.target.getAttribute('data-key') === 'createAlert') {
      const alertModal = document.getElementById('alertModal');
      if (alertModal) alertModal.style.display = 'flex';
    }
    if (e.target.closest('#cancelAlert')) {
      const alertModal = document.getElementById('alertModal');
      if (alertModal) alertModal.style.display = 'none';
    }
    if (e.target.closest('#submitAlert')) {
      const alertModal = document.getElementById('alertModal');
      const table = document.querySelector('#alertsTable tbody');
      const assetElem = document.getElementById('alertAsset');
      const conditionElem = document.getElementById('alertCondition');
      const asset = assetElem ? assetElem.value || 'TASI' : 'TASI';
      const condition = conditionElem ? conditionElem.value : 'Condition';
      const tr = document.createElement('tr');
      tr.innerHTML = `<td><strong>${asset}</strong></td><td>${condition}</td><td>App Notification</td><td><span class="status active-badge" style="color:var(--success); background:rgba(5, 150, 105, 0.1); padding: 4px 8px; border-radius: 4px;">Active</span></td><td><button class="delete-btn" title="Delete Alert">✖</button></td>`;
      if(table) table.prepend(tr);
      if (alertModal) alertModal.style.display = 'none';
    }

    // Delete Alert List Logic
    if (e.target.closest('.delete-btn')) {
      const row = e.target.closest('tr');
      if (row) {
        row.remove();
        alert(currentLang === 'ar' ? 'تم حذف التنبيه.' : 'Alert deleted.');
      }
    }
  });

  // --- AI INVESTMENT ASSISTANT LOGIC ---
  const chatInput = document.getElementById('chatInput');
  const sendChat = document.getElementById('sendChat');
  const chatMessages = document.getElementById('chatMessages');

  function addMessage(text, isAi = true) {
    if (!chatMessages) return;
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${isAi ? 'ai-message' : 'user-message'}`;
    msgDiv.innerText = text;
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function handleAssistantChat() {
    if (!chatInput) return;
    const query = chatInput.value.trim();
    if (!query) return;

    // Add user message
    addMessage(query, false);
    chatInput.value = '';

    // Simulate AI thinking
    setTimeout(() => {
      let response = "";
      const lowerQuery = query.toLowerCase();

      // Mock Reasoning Engine
      if (lowerQuery.includes('aramco') || lowerQuery.includes('أرامكو')) {
        response = currentLang === 'ar' 
          ? "سهم أرامكو يظهر استقراراً قوياً حالياً. الارتفاع الأخير يرجع إلى استقرار أسعار النفط العالمية وتوقعات بتوزيعات أرباح مجزية. يعتبر استثماراً دفاعياً ممتازاً للمبتدئين."
          : "Saudi Aramco is showing strong stability currently. The recent rise is due to stabilized global oil prices and expectations of rewarding dividends. It is considered an excellent defensive investment for beginners.";
      } else if (lowerQuery.includes('rajhi') || lowerQuery.includes('الراجحي')) {
        response = currentLang === 'ar'
          ? "مصرف الراجحي يتأثر بشكل إيجابي بنمو القطاع المصرفي في المملكة وزيادة القروض العقارية. التحليل الفني يشير إلى اتجاه صاعد نتيجة الثقة القوية في أداء البنك المالي."
          : "Al Rajhi Bank is positively impacted by the growth of the banking sector in the Kingdom and increased mortgage lending. Technical analysis suggests an uptrend due to strong confidence in the bank's financial performance.";
      } else if (lowerQuery.includes('tasi') || lowerQuery.includes('تاسي') || lowerQuery.includes('market') || lowerQuery.includes('سوق')) {
        response = currentLang === 'ar'
          ? "مؤشر تاسي عند 10,942 نقطة يمر بمرحلة تجميع. المحللون يتوقعون نمواً تدريجياً مع زيادة تدفق الاستثمارات الأجنبية وتحسن المؤشرات الاقتصادية الكلية للمملكة."
          : "The TASI index at 10,942 points is undergoing a consolidation phase. Analysts expect gradual growth with increased foreign investment inflows and improved macro indicators for the Kingdom.";
      } else if (lowerQuery.includes('why') || lowerQuery.includes('لماذا') || lowerQuery.includes('falling') || lowerQuery.includes('نزول') || lowerQuery.includes('rising') || lowerQuery.includes('صعود')) {
          response = currentLang === 'ar'
            ? "تحركات الأسهم تعتمد عادة على مزيج من النتائج المالية للشركة، أخبار القطاع، والأوضاع الاقتصادية العالمية. هل ترغب في تحليل سهم محدد؟"
            : "Stock movements usually depend on a mix of company financial results, sector news, and global economic conditions. Would you like an analysis of a specific stock?";
      } else {
        response = currentLang === 'ar'
          ? "سؤال مثير للاهتمام! بصفتي مساعدك الذكي، يمكنني القول أن المعطيات الحالية تشير إلى تفاؤل في السوق السعودي. أنصحك بمتابعة تقارير الأرباح الربعية لهذا القطاع."
          : "That's an interesting question! As your AI assistant, I can say that current data suggests optimism in the Saudi market. I recommend following the quarterly earnings reports for this sector.";
      }

      addMessage(response, true);
    }, 800);
  }

  if (sendChat) {
    sendChat.addEventListener('click', handleAssistantChat);
  }
  if (chatInput) {
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleAssistantChat();
    });
  }

  // Final initial load after all functions and chart objects are ready
  applyLanguage();
});
