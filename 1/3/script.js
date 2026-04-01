/* ==========================================
   GAMES DATA MAP - Centralized Configuration
   ========================================== */
const gamesMap = {
  'om-nom-run': {
    name: 'Om Nom Run',
    url: 'https://play.famobi.com/om-nom-run/',
    icon: 'https://img.cdn.famobi.com/portal/html5games/images/tmp/180/OmNomRunTeaser.jpg',
    category: 'action'
  },
  'garden-bloom': {
    name: 'Garden Bloom',
    url: 'https://play.famobi.com/garden-bloom/',
    icon: 'https://img.cdn.famobi.com/portal/html5games/images/tmp/180/GardenBloomTeaser.jpg',
    category: 'puzzle'
  },
  'element-blocks': {
    name: 'Element Blocks',
    url: 'https://play.famobi.com/element-blocks/',
    icon: 'https://img.cdn.famobi.com/portal/html5games/images/tmp/180/ElementBlocksTeaser.jpg',
    category: 'puzzle'
  },
  'zoo-boom': {
    name: 'Zoo Boom',
    url: 'https://play.famobi.com/zoo-boom/',
    icon: 'https://img.cdn.famobi.com/portal/html5games/images/tmp/180/ZooBoomTeaser.jpg',
    category: 'action'
  },
  'bubble-woods': {
    name: 'Bubble Woods',
    url: 'https://play.famobi.com/bubble-woods/',
    icon: 'https://img.cdn.famobi.com/portal/html5games/images/tmp/180/BubbleWoodsTeaser.jpg',
    category: 'puzzle'
  },
  '8-ball-billiards-classic': {
    name: '8 Ball Billiards Classic',
    url: 'https://play.famobi.com/8-ball-billiards-classic/',
    icon: 'https://img.cdn.famobi.com/portal/html5games/images/tmp/180/8BallBilliardsClassicTeaser.jpg',
    category: 'sports'
  },
  'archery-world-tour': {
    name: 'Archery World Tour',
    url: 'https://play.famobi.com/archery-world-tour/',
    icon: 'https://img.cdn.famobi.com/portal/html5games/images/tmp/180/ArcheryWorldTourTeaser.jpg',
    category: 'sports'
  },
  'totemia-cursed-marbles': {
    name: 'Totemia: Cursed Marbles',
    url: 'https://play.famobi.com/totemia-cursed-marbles/',
    icon: 'https://img.cdn.famobi.com/portal/html5games/images/tmp/180/TotemiaCursedMarblesTeaser.jpg',
    category: 'puzzle'
  },
  'table-tennis-world-tour': {
    name: 'Table Tennis World Tour',
    url: 'https://play.famobi.com/table-tennis-world-tour/',
    icon: 'https://img.cdn.famobi.com/portal/html5games/images/tmp/180/TableTennisWorldTourTeaser.jpg',
    category: 'sports'
  },
  'solitaire-klondike': {
    name: 'Solitaire Klondike',
    url: 'https://play.famobi.com/solitaire-klondike/',
    icon: 'https://img.cdn.famobi.com/portal/html5games/images/tmp/180/SolitaireKlondikeTeaser.jpg',
    category: 'card'
  },
  'onet-connect-classic': {
    name: 'Onet Connect Classic',
    url: 'https://play.famobi.com/onet-connect-classic/',
    icon: 'https://img.cdn.famobi.com/portal/html5games/images/tmp/180/OnetConnectClassicTeaser.jpg',
    category: 'puzzle'
  },
  'diamond-rush': {
    name: 'Diamond Rush',
    url: 'https://play.famobi.com/diamond-rush/',
    icon: 'https://img.cdn.famobi.com/portal/html5games/images/tmp/180/DiamondRushTeaser.jpg',
    category: 'action'
  },
  'truck-trials': {
    name: 'Truck Trials',
    url: 'https://play.famobi.com/truck-trials/',
    icon: 'https://img.cdn.famobi.com/portal/html5games/images/tmp/180/TruckTrialsTeaser.jpg',
    category: 'racing'
  },
  'endless-truck': {
    name: 'Endless Truck',
    url: 'https://play.famobi.com/endless-truck/',
    icon: 'https://img.cdn.famobi.com/portal/html5games/images/tmp/180/EndlessTruckTeaser.jpg',
    category: 'racing'
  },
  'candy-bubble': {
    name: 'Candy Bubble',
    url: 'https://play.famobi.com/candy-bubble/',
    icon: 'https://img.cdn.famobi.com/portal/html5games/images/tmp/180/CandyBubbleTeaser.jpg',
    category: 'puzzle'
  },
  'gold-mine': {
    name: 'Gold Mine',
    url: 'https://play.famobi.com/gold-mine/',
    icon: 'https://img.cdn.famobi.com/portal/html5games/images/tmp/180/GoldMineTeaser.jpg',
    category: 'action'
  }
};

/* ==========================================
   TRANSLATIONS
   ========================================== */
const translations = {
  en: {
    brand: "AbedallaSK", nav_tools: "Smart Tools", nav_forms: "Forms",
    nav_games: "Arcade", nav_settings: "Settings", settings_title: "Settings",
    settings_desc: "Customize your experience: theme, language, accessibility & more.",
    settings_theme: "Theme", settings_theme_mode: "Theme Mode",
    theme_light: "Light", theme_dark: "Dark", theme_auto: "Auto",
    settings_contrast: "High Contrast", settings_language: "Language",
    settings_select_lang: "Select Language", settings_rtl: "Right-to-Left Layout",
    settings_accessibility: "Accessibility", settings_font_size: "Font Size",
    settings_animations: "Enable Animations", settings_reduce_motion: "Reduce Motion",
    settings_reset: "Reset", settings_reset_desc: "Restore all settings to default values.",
    btn_reset_settings: "Reset All Settings", tools_title: "Smart Tools",
    tools_desc: "API Fetchers, Calculators, and Unit Converters.",
    tab_api: "API Fetchers", tab_calc: "Calculators", tab_convert: "Converters",
    tab_time: "Time Tools", api_user: "Random User", api_weather: "Weather",
    api_crypto: "Crypto", api_quote: "Quote", btn_fetch: "Fetch",
    btn_refresh: "Refresh", btn_new: "New", btn_calculate: "Calculate",
    btn_convert: "Convert", btn_start: "Start", btn_reset: "Reset",
    btn_submit: "Submit", btn_close: "Close", btn_fullscreen: "Fullscreen",
    btn_back: "Back", btn_stop: "Stop Game", btn_play: "Play",
    lbl_loading: "Loading game...", calc_bmi: "BMI Calculator", calc_tip: "Tip Calculator",
    calc_loan: "Loan Calculator", calc_age: "Age Calculator",
    lbl_years: "years", lbl_months: "months", lbl_days: "days",
    lbl_hours: "hours", lbl_minutes: "minutes", lbl_seconds: "seconds",
    lbl_weeks: "weeks", conv_weight: "Weight", conv_length: "Length",
    conv_temp: "Temperature", conv_data: "Data", time_convert: "Time Converter",
    time_diff: "Date Difference", time_countdown: "Countdown",
    time_world: "World Clock", form_title: "Registration Form",
    form_desc: "Complete validation with real-time feedback.",
    lbl_username: "Username", lbl_email: "Email Address", lbl_password: "Password",
    lbl_terms: "I agree to terms", game_title: "Arcade",
    game_desc: "Play HTML5 games directly in your browser.",
    game_reaction: "Reaction Test", game_memory: "Memory Match",
    game_click: "Click Start", lbl_time: "Time", external_games: "HTML5 Games",
  },
  ar: {
    brand: "AbedallaSK", nav_tools: "الأدوات", nav_forms: "النماذج",
    nav_games: "الألعاب", nav_settings: "الإعدادات", settings_title: "الإعدادات",
    settings_desc: "خصص تجربتك: المظهر، اللغة، إمكانية الوصول والمزيد.",
    settings_theme: "المظهر", settings_theme_mode: "وضع المظهر",
    theme_light: "فاتح", theme_dark: "داكن", theme_auto: "تلقائي",
    settings_contrast: "تباين عالي", settings_language: "اللغة",
    settings_select_lang: "اختر اللغة", settings_rtl: "تخطيط من اليمين لليسار",
    settings_accessibility: "إمكانية الوصول", settings_font_size: "حجم الخط",
    settings_animations: "تفعيل الحركات", settings_reduce_motion: "تقليل الحركة",
    settings_reset: "إعادة الضبط", settings_reset_desc: "استعادة جميع الإعدادات إلى القيم الافتراضية.",
    btn_reset_settings: "إعادة ضبط الكل", tools_title: "الأدوات الذكية",
    tools_desc: "جلب البيانات، الحاسبات، ومحولات الوحدات.",
    tab_api: "جلب البيانات", tab_calc: "الحاسبات", tab_convert: "المحولات",
    tab_time: "أدوات الوقت", api_user: "مستخدم عشوائي", api_weather: "الطقس",
    api_crypto: "العملات", api_quote: "اقتباس", btn_fetch: "جلب",
    btn_refresh: "تحديث", btn_new: "جديد", btn_calculate: "احسب",
    btn_convert: "تحويل", btn_start: "ابدأ", btn_reset: "إعادة",
    btn_submit: "إرسال", btn_close: "إغلاق", btn_fullscreen: "شاشة كاملة",
    btn_back: "رجوع", btn_stop: "إيقاف اللعبة", btn_play: "لعب",
    lbl_loading: "جاري تحميل اللعبة...", calc_bmi: "حاسبة كتلة الجسم", calc_tip: "حاسبة البقشيش",
    calc_loan: "حاسبة القروض", calc_age: "حاسبة العمر",
    lbl_years: "سنوات", lbl_months: "أشهر", lbl_days: "أيام",
    lbl_hours: "ساعات", lbl_minutes: "دقائق", lbl_seconds: "ثواني",
    lbl_weeks: "أسابيع", conv_weight: "الوزن", conv_length: "الطول",
    conv_temp: "درجة الحرارة", conv_data: "البيانات", time_convert: "تحويل الوقت",
    time_diff: "فرق التاريخ", time_countdown: "العد التنازلي",
    time_world: "ساعة العالم", form_title: "نموذج التسجيل",
    form_desc: "تحقق كامل مع ملاحظات في الوقت الفعلي.",
    lbl_username: "اسم المستخدم", lbl_email: "البريد الإلكتروني", lbl_password: "كلمة المرور",
    lbl_terms: "أوافق على الشروط", game_title: "الألعاب",
    game_desc: "العب ألعاب HTML5 مباشرة في متصفحك.",
    game_reaction: "اختبار رد الفعل", game_memory: "تطابق الذاكرة",
    game_click: "اضغط ابدأ", lbl_time: "الوقت", external_games: "ألعاب HTML5",
  },
  he: {
    brand: "AbedallaSK", nav_tools: "כלים חכמים", nav_forms: "טפסים",
    nav_games: "משחקים", nav_settings: "הגדרות", settings_title: "הגדרות",
    settings_desc: "התאם אישית את החוויה שלך: ערכת נושא, שפה, נגישות ועוד.",
    settings_theme: "ערכת נושא", settings_theme_mode: "מצב ערכת נושא",
    theme_light: "בהיר", theme_dark: "כהה", theme_auto: "אוטומטי",
    settings_contrast: "ניגודיות גבוהה", settings_language: "שפה",
    settings_select_lang: "בחר שפה", settings_rtl: "פריסה מימין לשמאל",
    settings_accessibility: "נגישות", settings_font_size: "גודל גופן",
    settings_animations: "אפשר אנימציות", settings_reduce_motion: "הפחת תנועה",
    settings_reset: "איפוס", settings_reset_desc: "שחזר את כל ההגדרות לערכי ברירת המחדל.",
    btn_reset_settings: "אפס הכל", tools_title: "כלים חכמים",
    tools_desc: "שליפת נתונים, מחשבונים, וממירים.",
    tab_api: "שליפת נתונים", tab_calc: "מחשבונים", tab_convert: "ממירים",
    tab_time: "כלי זמן", api_user: "משתמש אקראי", api_weather: "מזג אוויר",
    api_crypto: "מטבעות", api_quote: "ציטוט", btn_fetch: "שלוף",
    btn_refresh: "רענן", btn_new: "חדש", btn_calculate: "חשב",
    btn_convert: "המר", btn_start: "התחל", btn_reset: "אפס",
    btn_submit: "שלח", btn_close: "סגור", btn_fullscreen: "מסך מלא",
    btn_back: "חזור", btn_stop: "עצור משחק", btn_play: "שחק",
    lbl_loading: "טוען משחק...", calc_bmi: "מחשבון BMI", calc_tip: "מחשבון טיפ",
    calc_loan: "מחשבון הלוואה", calc_age: "מחשבון גיל",
    lbl_years: "שנים", lbl_months: "חודשים", lbl_days: "ימים",
    lbl_hours: "שעות", lbl_minutes: "דקות", lbl_seconds: "שניות",
    lbl_weeks: "שבועות", conv_weight: "משקל", conv_length: "אורך",
    conv_temp: "טמפרטורה", conv_data: "נתונים", time_convert: "ממיר זמן",
    time_diff: "הפרש תאריכים", time_countdown: "ספירה לאחור",
    time_world: "שעון עולמי", form_title: "טופס הרשמה",
    form_desc: "אימות מלא עם משוב בזמן אמת.",
    lbl_username: "שם משתמש", lbl_email: "כתובת אימייל", lbl_password: "סיסמה",
    lbl_terms: "אני מסכים לתנאים", game_title: "משחקים",
    game_desc: "שחק משחקי HTML5 ישירות בדפדפן שלך.",
    game_reaction: "מבחן תגובה", game_memory: "התאמת זיכרון",
    game_click: "לחץ התחל", lbl_time: "זמן", external_games: "משחקי HTML5",
  },
};

/* ==========================================
   STATE & INIT
   ========================================== */
let currentLang = localStorage.getItem("preferredLang") || "en";
let currentTheme = localStorage.getItem("preferredTheme") || "dark";
let settings = JSON.parse(localStorage.getItem("appSettings")) || {
  contrast: false, fontSize: 16, animations: true, reduceMotion: false,
  rtl: currentLang === "ar" || currentLang === "he",
};

document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(currentLang);
  applyTheme(currentTheme);
  applySettings();
  initMemory();
  showWorldTime();
  renderGames();
  
  // Welcome back toast if returning from a game
  const lastGame = localStorage.getItem("lastGameId");
  if (lastGame && gamesMap[lastGame]) {
    setTimeout(() => {
      showToast(`Welcome back! Last played: ${gamesMap[lastGame].name}`);
      localStorage.removeItem("lastGameId");
    }, 1500);
  }
});

/* ==========================================
   NAVIGATION
   ========================================== */
function switchView(viewId, element) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(viewId)?.classList.add("active");
  document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
  if (element) element.classList.add("active");
  history.replaceState(null, null, `#${viewId}`);
  
  if (viewId === 'games') {
    renderGames();
  }
}

function switchTool(toolId) {
  document.querySelectorAll(".tool-content").forEach(c => c.classList.remove("active"));
  document.getElementById(toolId)?.classList.add("active");
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  if (event?.currentTarget) event.currentTarget.classList.add("active");
}

/* ==========================================
   THEME MANAGEMENT
   ========================================== */
function setTheme(theme) {
  currentTheme = theme;
  localStorage.setItem("preferredTheme", theme);
  const isDark = theme === "auto" 
    ? window.matchMedia("(prefers-color-scheme: dark)").matches 
    : theme === "dark";
  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  document.querySelectorAll(".theme-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.theme === theme);
  });
  showToast(`Theme: ${theme}`);
}

function applyTheme(theme) {
  const isDark = theme === "auto" 
    ? window.matchMedia("(prefers-color-scheme: dark)").matches 
    : theme === "dark";
  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  document.querySelectorAll(".theme-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.theme === theme);
  });
}

function toggleContrast() {
  const toggle = document.getElementById("contrast-toggle");
  if (!toggle) return;
  settings.contrast = toggle.checked;
  document.documentElement.setAttribute("data-contrast", settings.contrast ? "high" : "");
  saveSettings();
}

/* ==========================================
   LANGUAGE MANAGEMENT
   ========================================== */
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("preferredLang", lang);
  const html = document.documentElement;
  html.setAttribute("lang", lang);
  html.setAttribute("dir", lang === "en" ? "ltr" : "rtl");
  const rtlToggle = document.getElementById("rtl-toggle");
  if (rtlToggle) rtlToggle.checked = (lang === "ar" || lang === "he");
  settings.rtl = (lang === "ar" || lang === "he");
  applyLanguage(lang);
  showToast(`Language: ${lang.toUpperCase()}`);
}

function applyLanguage(lang) {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang]?.[key]) el.innerText = translations[lang][key];
  });
  updatePlaceholders();
  const langSelect = document.getElementById("lang-select");
  if (langSelect) langSelect.value = lang;
}

function updatePlaceholders() {
  const placeholders = {
    "city-input": { en: "Enter city", ar: "أدخل المدينة", he: "הזן עיר" },
    "bmi-height": { en: "Height (cm)", ar: "الطول (سم)", he: "גובה (ס״מ)" },
    "bmi-weight": { en: "Weight (kg)", ar: "الوزن (كغ)", he: "משקל (ק״ג)" },
    "f-user": { en: "Enter username", ar: "أدخل اسم المستخدم", he: "הזן שם משתמש" },
    "f-email": { en: "Enter email", ar: "أدخل البريد الإلكتروني", he: "הזן אימייל" },
    "f-pass": { en: "Min 6 chars", ar: "6 أحرف على الأقل", he: "לפחות 6 תווים" },
    "time-seconds": { en: "Seconds", ar: "ثواني", he: "שניות" },
  };
  for (const [id, texts] of Object.entries(placeholders)) {
    const el = document.getElementById(id);
    if (el) el.placeholder = texts[currentLang] || texts.en;
  }
}

function toggleRTL() {
  const toggle = document.getElementById("rtl-toggle");
  if (!toggle) return;
  const rtl = toggle.checked;
  document.documentElement.setAttribute("dir", rtl ? "rtl" : "ltr");
  settings.rtl = rtl;
  saveSettings();
}

/* ==========================================
   ACCESSIBILITY SETTINGS
   ========================================== */
function setFontSize(size) {
  settings.fontSize = parseInt(size);
  document.documentElement.style.setProperty("--font-size-base", `${size}px`);
  const val = document.getElementById("font-size-value");
  if (val) val.innerText = size;
  saveSettings();
}

function toggleAnimations() {
  const toggle = document.getElementById("animation-toggle");
  if (!toggle) return;
  settings.animations = toggle.checked;
  document.documentElement.style.setProperty("--animation-speed", settings.animations ? "0.3s" : "0s");
  saveSettings();
}

function toggleMotion() {
  const toggle = document.getElementById("motion-toggle");
  if (!toggle) return;
  settings.reduceMotion = toggle.checked;
  document.documentElement.setAttribute("data-reduce-motion", settings.reduceMotion);
  saveSettings();
}

function applySettings() {
  const contrast = document.getElementById("contrast-toggle");
  if (contrast) {
    contrast.checked = settings.contrast;
    if (settings.contrast) document.documentElement.setAttribute("data-contrast", "high");
  }
  const fontSlider = document.getElementById("font-size-slider");
  const fontVal = document.getElementById("font-size-value");
  if (fontSlider) {
    fontSlider.value = settings.fontSize;
    if (fontVal) fontVal.innerText = settings.fontSize;
    document.documentElement.style.setProperty("--font-size-base", `${settings.fontSize}px`);
  }
  const anim = document.getElementById("animation-toggle");
  if (anim) {
    anim.checked = settings.animations;
    document.documentElement.style.setProperty("--animation-speed", settings.animations ? "0.3s" : "0s");
  }
  const motion = document.getElementById("motion-toggle");
  if (motion) {
    motion.checked = settings.reduceMotion;
    if (settings.reduceMotion) document.documentElement.setAttribute("data-reduce-motion", "true");
  }
  const rtl = document.getElementById("rtl-toggle");
  if (rtl) rtl.checked = settings.rtl;
}

function saveSettings() {
  localStorage.setItem("appSettings", JSON.stringify(settings));
}

function resetSettings() {
  const msg = translations[currentLang]?.btn_reset_settings || "Reset All Settings";
  if (!confirm(msg + "?")) return;
  settings = {
    contrast: false, fontSize: 16, animations: true, reduceMotion: false,
    rtl: currentLang === "ar" || currentLang === "he",
  };
  localStorage.removeItem("appSettings");
  applySettings();
  applyTheme("dark");
  showToast("Settings reset!");
}

/* ==========================================
   GAMES - DIRECT NAVIGATION FLOW
   ========================================== */
function renderGames(filter = 'all') {
  const container = document.getElementById('games-grid-container');
  if (!container) return;
  
  container.innerHTML = '';
  
  Object.entries(gamesMap).forEach(([id, game]) => {
    if (filter !== 'all' && game.category !== filter) return;
    
    const gameCard = document.createElement('div');
    gameCard.className = 'game-card';
    gameCard.innerHTML = `
      <div class="game-image-wrapper" onclick="playGame('${id}')">
        <img src="${game.icon}" alt="${game.name}" class="game-icon" 
             onerror="this.src='https://via.placeholder.com/180x180/3b82f6/ffffff?text=${encodeURIComponent(game.name.substring(0,10))}'">
        <div class="game-overlay">
          <i class="fas fa-play"></i>
        </div>
      </div>
      <h4>${game.name}</h4>
      <span class="game-category-badge">${game.category}</span>
      <button class="play-btn" onclick="playGame('${id}')">
        <i class="fas fa-external-link-alt"></i> <span data-i18n="btn_play">Play</span>
      </button>
    `;
    container.appendChild(gameCard);
  });
}

function filterGames(category) {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.filter === category) {
      btn.classList.add('active');
    }
  });
  renderGames(category);
}

function playGame(gameId) {
  const game = gamesMap[gameId];
  if (!game) return;
  
  // Save last played game for welcome-back message
  localStorage.setItem("lastGameId", gameId);
  
  // Open game in SAME tab (direct navigation)
  window.location.href = game.url;
  
  showToast(`Opening ${game.name}...`);
}

/* ==========================================
   GAME FUNCTIONS - REACTION & MEMORY
   ========================================== */
function startReaction() {
  const box = document.getElementById("reaction-box");
  if (!box) return;
  box.className = "reaction-area wait";
  box.innerText = "Wait...";
  setTimeout(() => {
    box.className = "reaction-area go";
    box.innerText = "CLICK!";
    const start = Date.now();
    box.onclick = () => {
      const rt = document.getElementById("r-time");
      if (rt) rt.innerText = Date.now() - start;
      box.className = "reaction-area";
      box.onclick = null;
    };
  }, Math.random()*2000+1000);
}

const emojis = ["🚀","🐱","🌵","🍕","🎈","⭐"];
let flipped = [], matched = 0;

function initMemory() {
  const grid = document.getElementById("mem-grid");
  if (!grid) return;
  grid.innerHTML = "";
  flipped = []; matched = 0;
  [...emojis,...emojis].sort(()=>Math.random()-0.5).forEach(emoji => {
    const card = document.createElement("div");
    card.className = "memory-card";
    card.dataset.val = emoji;
    card.innerText = "?";
    card.onclick = () => flip(card);
    grid.appendChild(card);
  });
}

function flip(card) {
  if (flipped.length < 2 && !card.classList.contains("flipped")) {
    card.classList.add("flipped");
    card.innerText = card.dataset.val;
    flipped.push(card);
    if (flipped.length === 2) setTimeout(checkMatch, 800);
  }
}

function checkMatch() {
  const [c1, c2] = flipped;
  if (!c1 || !c2) { flipped = []; return; }
  if (c1.dataset.val === c2.dataset.val) {
    c1.style.visibility = "hidden";
    c2.style.visibility = "hidden";
    matched++;
    if (matched === emojis.length) showToast("You Won!");
  } else {
    c1.classList.remove("flipped"); c1.innerText = "?";
    c2.classList.remove("flipped"); c2.innerText = "?";
  }
  flipped = [];
}

/* ==========================================
   API FETCHERS
   ========================================== */
async function fetchRandomUser() {
  const loader = document.getElementById("user-loader");
  const result = document.getElementById("user-result");
  loader?.classList.remove("hidden");
  result?.classList.add("hidden");
  try {
    const res = await fetch("https://randomuser.me/api/");
    const data = await res.json();
    const user = data.results[0];
    const img = document.getElementById("user-img");
    const name = document.getElementById("user-name");
    const email = document.getElementById("user-email");
    const loc = document.getElementById("user-location");
    if (img) img.src = user.picture.large;
    if (name) name.innerText = `${user.name.first} ${user.name.last}`;
    if (email) email.innerText = user.email;
    if (loc) loc.innerText = `${user.location.city}, ${user.location.country}`;
    result?.classList.remove("hidden");
    showToast("Loaded!");
  } catch { showToast("Failed", true); }
  finally { loader?.classList.add("hidden"); }
}

async function fetchWeather() {
  const city = document.getElementById("city-input")?.value.trim();
  if (!city) return showToast("Enter a city", true);
  const loader = document.getElementById("weather-loader");
  const result = document.getElementById("weather-result");
  loader?.classList.remove("hidden");
  result?.classList.add("hidden");
  try {
    const geo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
    const geoData = await geo.json();
    if (!geoData.results) throw new Error();
    const { latitude, longitude, name } = geoData.results[0];
    const weather = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
    const weatherData = await weather.json();
    const wCity = document.getElementById("w-city");
    const wTemp = document.getElementById("w-temp");
    const wDesc = document.getElementById("w-desc");
    if (wCity) wCity.innerText = name;
    if (wTemp) wTemp.innerText = `${Math.round(weatherData.current_weather.temperature)}°C`;
    if (wDesc) wDesc.innerText = "Weather";
    result?.classList.remove("hidden");
  } catch { showToast("City not found", true); }
  finally { loader?.classList.add("hidden"); }
}

async function fetchCrypto() {
  const loader = document.getElementById("crypto-loader");
  const result = document.getElementById("crypto-result");
  loader?.classList.remove("hidden");
  if (result) { result.innerHTML = ""; result.classList.add("hidden"); }
  try {
    const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana,cardano,dogecoin&vs_currencies=usd");
    const data = await res.json();
    const coins = [
      { id: "bitcoin", name: "Bitcoin", symbol: "₿" },
      { id: "ethereum", name: "Ethereum", symbol: "Ξ" },
      { id: "solana", name: "Solana", symbol: "S" },
      { id: "cardano", name: "Cardano", symbol: "₳" },
      { id: "dogecoin", name: "Dogecoin", symbol: "Ð" },
    ];
    coins.forEach(coin => {
      const price = data[coin.id]?.usd?.toLocaleString();
      if (result) result.innerHTML += `<div class="crypto-item"><span>${coin.symbol} ${coin.name}</span><span class="price">$${price || "N/A"}</span></div>`;
    });
    result?.classList.remove("hidden");
  } catch { showToast("Failed to fetch crypto", true); }
  finally { loader?.classList.add("hidden"); }
}

let quotesCache = [];
async function fetchQuote() {
  const result = document.getElementById("quote-result");
  if (quotesCache.length === 0) {
    try {
      const res = await fetch("https://type.fit/api/quotes");
      quotesCache = await res.json();
    } catch { return showToast("Failed to fetch quotes", true); }
  }
  const quote = quotesCache[Math.floor(Math.random() * quotesCache.length)];
  const qText = document.getElementById("quote-text");
  const qAuthor = document.getElementById("quote-author");
  if (qText) qText.innerText = `"${quote.text}"`;
  if (qAuthor) qAuthor.innerText = `- ${quote.author || "Unknown"}`;
  result?.classList.remove("hidden");
}

/* ==========================================
   CALCULATORS
   ========================================== */
function calculateBMI() {
  const h = parseFloat(document.getElementById("bmi-height")?.value);
  const w = parseFloat(document.getElementById("bmi-weight")?.value);
  if (!h || !w) return showToast("Enter values", true);
  const bmi = (w / (h / 100) ** 2).toFixed(1);
  const val = document.getElementById("bmi-value");
  const status = document.getElementById("bmi-status");
  const bar = document.getElementById("bmi-bar");
  const res = document.getElementById("bmi-result");
  if (val) val.innerText = bmi;
  let s, c, wd;
  if (bmi < 18.5) { s = "Underweight"; c = "#f59e0b"; wd = "25%"; }
  else if (bmi < 25) { s = "Normal"; c = "#10b981"; wd = "50%"; }
  else if (bmi < 30) { s = "Overweight"; c = "#f97316"; wd = "75%"; }
  else { s = "Obese"; c = "#ef4444"; wd = "100%"; }
  if (status) { status.innerText = s; status.style.color = c; }
  if (bar) bar.style.cssText = `width:${wd};background:${c}`;
  res?.classList.remove("hidden");
}

function calculateTip() {
  const bill = parseFloat(document.getElementById("tip-bill")?.value) || 0;
  const pct = parseFloat(document.getElementById("tip-percent")?.value) || 0;
  const ppl = parseInt(document.getElementById("tip-people")?.value) || 1;
  const tip = bill * (pct / 100), total = bill + tip;
  const amt = document.getElementById("tip-amount");
  const tot = document.getElementById("tip-total");
  const per = document.getElementById("tip-per-person");
  const res = document.getElementById("tip-result");
  if (amt) amt.innerText = `$${tip.toFixed(2)}`;
  if (tot) tot.innerText = `$${total.toFixed(2)}`;
  if (per) per.innerText = `$${(total/ppl).toFixed(2)}`;
  res?.classList.remove("hidden");
}

function calculateLoan() {
  const P = parseFloat(document.getElementById("loan-amount")?.value) || 0;
  const r = (parseFloat(document.getElementById("loan-rate")?.value) || 0) / 100 / 12;
  const n = parseInt(document.getElementById("loan-term")?.value) || 0;
  if (!P || !r || !n) return showToast("Enter all values", true);
  const monthly = (P * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
  const mon = document.getElementById("loan-monthly");
  const int = document.getElementById("loan-interest");
  const tot = document.getElementById("loan-total");
  const res = document.getElementById("loan-result");
  if (mon) mon.innerText = `$${monthly.toFixed(2)}`;
  if (int) int.innerText = `$${(monthly*n - P).toFixed(2)}`;
  if (tot) tot.innerText = `$${(monthly*n).toFixed(2)}`;
  res?.classList.remove("hidden");
}

function calculateAge() {
  const dob = new Date(document.getElementById("age-dob")?.value);
  if (isNaN(dob)) return showToast("Valid date", true);
  const now = new Date();
  let y = now.getFullYear() - dob.getFullYear();
  let m = now.getMonth() - dob.getMonth();
  let d = now.getDate() - dob.getDate();
  if (d < 0) { m--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
  if (m < 0) { y--; m += 12; }
  const yy = document.getElementById("age-years");
  const mm = document.getElementById("age-months");
  const dd = document.getElementById("age-days");
  const res = document.getElementById("age-result");
  if (yy) yy.innerText = y;
  if (mm) mm.innerText = m;
  if (dd) dd.innerText = d;
  res?.classList.remove("hidden");
}

/* ==========================================
   CONVERTERS
   ========================================== */
function convertWeight() {
  const val = parseFloat(document.getElementById("weight-val")?.value);
  if (isNaN(val)) return;
  const from = document.getElementById("weight-from")?.value;
  const to = document.getElementById("weight-to")?.value;
  if (!from || !to) return;
  const toKg = { kg:1, lbs:0.453592, g:0.001, oz:0.0283495 };
  const fromKg = { kg:1, lbs:2.20462, g:1000, oz:35.274 };
  const result = (val * toKg[from]) * fromKg[to];
  const res = document.getElementById("weight-res");
  if (res) res.innerText = `Result: ${result.toFixed(3)} ${to}`;
}

function convertLength() {
  const val = parseFloat(document.getElementById("length-val")?.value);
  if (isNaN(val)) return;
  const from = document.getElementById("length-from")?.value;
  const to = document.getElementById("length-to")?.value;
  if (!from || !to) return;
  const toM = { m:1, cm:0.01, ft:0.3048, in:0.0254 };
  const fromM = { m:1, cm:100, ft:3.28084, in:39.3701 };
  const result = (val * toM[from]) * fromM[to];
  const res = document.getElementById("length-res");
  if (res) res.innerText = `Result: ${result.toFixed(3)} ${to}`;
}

function convertTemp() {
  const val = parseFloat(document.getElementById("temp-val")?.value);
  if (isNaN(val)) return;
  const from = document.getElementById("temp-from")?.value;
  const to = document.getElementById("temp-to")?.value;
  if (!from || !to) return;
  let c = from==="c"?val:from==="f"?((val-32)*5)/9:val-273.15;
  let r = to==="c"?c:to==="f"?(c*9)/5+32:c+273.15;
  const res = document.getElementById("temp-res");
  if (res) res.innerText = `Result: ${r.toFixed(2)}°${to.toUpperCase()}`;
}

function convertData() {
  const val = parseFloat(document.getElementById("data-val")?.value);
  if (isNaN(val)) return;
  const from = document.getElementById("data-from")?.value;
  const to = document.getElementById("data-to")?.value;
  if (!from || !to) return;
  const toMB = { kb:0.001, mb:1, gb:1024, tb:1048576 };
  const fromMB = { kb:1000, mb:1, gb:0.001, tb:0.000001 };
  const result = (val * toMB[from]) * fromMB[to];
  const res = document.getElementById("data-res");
  if (res) res.innerText = `Result: ${result.toFixed(3)} ${to.toUpperCase()}`;
}

/* ==========================================
   TIME TOOLS
   ========================================== */
function convertTime() {
  const s = parseInt(document.getElementById("time-seconds")?.value) || 0;
  const h = document.getElementById("time-hours");
  const m = document.getElementById("time-minutes");
  const sec = document.getElementById("time-remaining-sec");
  const res = document.getElementById("time-result");
  if (h) h.innerText = Math.floor(s/3600);
  if (m) m.innerText = Math.floor((s%3600)/60);
  if (sec) sec.innerText = s%60;
  res?.classList.remove("hidden");
}

function calculateDateDiff() {
  const start = new Date(document.getElementById("date-start")?.value);
  const end = new Date(document.getElementById("date-end")?.value);
  if (isNaN(start) || isNaN(end)) return showToast("Valid dates", true);
  const diff = Math.abs(end - start);
  const d = document.getElementById("diff-days");
  const w = document.getElementById("diff-weeks");
  const mo = document.getElementById("diff-months");
  const res = document.getElementById("date-result");
  if (d) d.innerText = Math.floor(diff/(1000*60*60*24));
  if (w) w.innerText = Math.floor(diff/(1000*60*60*24*7));
  if (mo) mo.innerText = Math.floor(diff/(1000*60*60*24*30.44));
  res?.classList.remove("hidden");
}

let countdownInterval;
function startCountdown() {
  const btn = document.getElementById("countdown-btn");
  const disp = document.getElementById("countdown-display");
  if (countdownInterval) {
    clearInterval(countdownInterval);
    countdownInterval = null;
    if (btn) btn.innerText = translations[currentLang]?.btn_start || "Start";
    disp?.classList.add("hidden");
    return;
  }
  const mins = parseInt(document.getElementById("countdown-min")?.value) || 0;
  const secs = parseInt(document.getElementById("countdown-sec")?.value) || 0;
  let total = mins*60 + secs;
  if (total <= 0) return showToast("Enter time", true);
  disp?.classList.remove("hidden");
  if (btn) btn.innerText = "Stop";
  countdownInterval = setInterval(() => {
    total--;
    const m = String(Math.floor(total/60)).padStart(2,'0');
    const s = String(total%60).padStart(2,'0');
    const time = document.getElementById("countdown-time");
    if (time) time.innerText = `${m}:${s}`;
    if (total <= 0) {
      clearInterval(countdownInterval);
      countdownInterval = null;
      if (btn) btn.innerText = translations[currentLang]?.btn_start || "Start";
      showToast("Time's up!");
    }
  }, 1000);
}

function showWorldTime() {
  const update = () => {
    const tz = document.getElementById("timezone-select")?.value || "UTC";
    const now = new Date();
    const t = document.getElementById("wt-time");
    const d = document.getElementById("wt-date");
    if (t) t.innerText = now.toLocaleTimeString("en-US",{timeZone:tz,hour12:false});
    if (d) d.innerText = now.toLocaleDateString("en-US",{timeZone:tz});
  };
  update();
  setInterval(update, 1000);
}

/* ==========================================
   FORM VALIDATION
   ========================================== */
function checkUser() {
  const inp = document.getElementById("f-user");
  const err = document.getElementById("err-user");
  if (!inp || !err) return false;
  if (inp.value.length < 3) { inp.classList.add("error"); err.innerText = "Min 3 characters"; return false; }
  inp.classList.remove("error"); err.innerText = ""; return true;
}

function checkEmail() {
  const inp = document.getElementById("f-email");
  const err = document.getElementById("err-email");
  if (!inp || !err) return false;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value)) { inp.classList.add("error"); err.innerText = "Valid email required"; return false; }
  inp.classList.remove("error"); err.innerText = ""; return true;
}

function checkPass() {
  const inp = document.getElementById("f-pass");
  const bar = document.getElementById("pass-bar");
  const err = document.getElementById("err-pass");
  if (!inp || !bar || !err) return false;
  const len = inp.value.length;
  if (len < 6) { bar.style.cssText = "width:30%;background:var(--danger)"; err.innerText = "Min 6 chars"; return false; }
  bar.style.cssText = `width:${len>=10?100:60}%;background:${len>=10?"var(--success)":"var(--warning)"}`;
  err.innerText = ""; return true;
}

function validateForm(e) {
  e.preventDefault();
  const terms = document.getElementById("f-check");
  if (checkUser() && checkEmail() && checkPass() && terms?.checked) {
    showToast("Registration Successful!");
    e.target.reset();
    const bar = document.getElementById("pass-bar");
    if (bar) bar.style.width = "0%";
  } else { showToast("Please complete all fields", true); }
}

/* ==========================================
   TOAST
   ========================================== */
function showToast(msg, isError = false) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  const icon = toast.querySelector("i");
  const msgEl = document.getElementById("toast-msg");
  if (icon) {
    icon.className = isError ? "fas fa-exclamation-circle" : "fas fa-check-circle";
    icon.style.color = isError ? "var(--danger)" : "var(--success)";
  }
  if (msgEl) msgEl.innerText = msg;
  toast.style.borderLeftColor = isError ? "var(--danger)" : "var(--success)";
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 3000);
}