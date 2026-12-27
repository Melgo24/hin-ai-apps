(() => {
  "use strict";

  const STORAGE_KEY = "office_event_board_settings_v5";
  const LEGACY_KEYS = ["office_event_board_settings_v4", "office_event_board_settings_v3", "office_event_board_settings_v2", "office_event_board_settings_v1"];
  const BOARD_SESSION_PIN_KEY = "office_board_session_pin_v1";
  const BOARD_REMEMBER_PIN_KEY = "office_board_remember_pin_v1";
  const APPS_SCRIPT_URL_RE = /^https:\/\/script\.google\.com\/macros\/s\/[a-zA-Z0-9_-]+\/exec(\?.*)?$/i;
  const DEFAULT_CFG = window.OFFICE_BOARD_CONFIG || {};
  const L = window.BoardLogic;
  const $ = (id) => document.getElementById(id);

  // 內置社區示範活動（公開模式全用假名，一張海報一行，支援單日或多日多時段示範）
  function buildDemoEvents() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const day = (d) => `${y}-${m}-${String(Math.min(28, Math.max(1, d))).padStart(2, "0")}`;
    const baseD = Math.min(18, Math.max(1, now.getDate()));
    const makeEvt = (title, titleEn, rawDate, rawTime, location, locationEn, category, cap, reg, posterUrl, url, description, descriptionEn) => {
      const { dates, sessions } = L.parseEventSessions(rawDate, rawTime);
      return {
        title,
        titleEn: titleEn || "",
        date: dates[0],
        dates,
        sessions,
        time: rawTime || (sessions[0] && sessions[0].time) || "待定",
        location,
        locationEn: locationEn || "",
        category,
        hasQuota: cap !== null,
        capacity: cap,
        registered: reg || 0,
        remainingOverride: null,
        posterUrl,
        url,
        description,
        descriptionEn: descriptionEn || ""
      };
    };

    return [
      makeEvt(
        "長者智能手機實用班（掃碼・防騙）",
        "Senior Smartphone Workshop (QR & Anti-Scam)",
        `${day(baseD + 1)} 10:00-11:30 初階班\n${day(baseD + 3)} 14:30-16:00 進階班`,
        "",
        "示範活動室 A",
        "Demo Activity Room A",
        "工作坊",
        24,
        18,
        "https://example.com/poster-phone",
        "https://example.com/reg-phone",
        "一張海報包兩場教學：教用手機掃 QR Code、即時通訊聯絡家人及辨識騙案。",
        "Learn QR scanning, messaging family and spotting phone scams (2 sessions)."
      ),
      makeEvt(
        "社區健康茶聚暨免費量血壓",
        "Community Health Tea & Free BP Check",
        day(baseD + 4),
        "14:30 - 16:00",
        "示範社區客廳",
        "Demo Community Living Room",
        "社區活動",
        null,
        0,
        "https://example.com/poster-tea",
        "https://example.com/reg-tea",
        "費用全免、不設名額上限，歡迎長者及鄰里結伴飲茶傾偈。",
        "Free admission, walk-in welcome. Enjoy tea and health checks with neighbours."
      ),
      makeEvt(
        "晨運舒展太極養生班（共三堂）",
        "Morning Tai Chi Wellness Class (3 Sessions)",
        `${day(baseD + 5)}, ${day(baseD + 8)}, ${day(baseD + 11)}`,
        "09:00 - 10:00",
        "示範平台廣場",
        "Demo Podium Square",
        "健康生活",
        20,
        17,
        "",
        "https://example.com/reg-taichi",
        "導師帶領溫和伸展舒緩筋骨，最後 3 個名額，請盡快掃碼登記。",
        "Gentle guided stretching led by coach. Only 3 spots left — scan to register."
      ),
      makeEvt(
        "節日暖笠笠湯圓工作坊",
        "Festive Glutinous Rice Ball Workshop",
        day(baseD + 9),
        "15:00 - 17:00",
        "示範活動室 B",
        "Demo Activity Room B",
        "工作坊",
        30,
        30,
        "https://example.com/poster-winter",
        "https://example.com/reg-tangyuan",
        "一齊製作節日小點心，此場次名額已滿，感謝街坊熱烈支持。",
        "Make festive sweet dumplings together. This session is full — thank you!"
      ),
      makeEvt(
        "週末社區同樂日及市集（一連兩日）",
        "Weekend Community Fun Fair & Market (2 Days)",
        `${day(baseD + 10)} ~ ${day(baseD + 11)}`,
        "11:00 - 16:00",
        "示範社區廣場",
        "Demo Community Plaza",
        "社區活動",
        80,
        45,
        "https://example.com/poster-fair",
        "https://example.com/reg-fair",
        "攤位遊戲、懷舊金曲點唱及節日紀念影相，一家大細齊齊玩！",
        "Game booths, classic songs & festive photo corner for the whole family!"
      )
    ];
  }

  function buildDemoBusData() {
    return [
      { operator: "KMB", route: "101", dest: "示範市中心（循環線）", destEn: "Demo Town Centre (Circular)", etas: [{ mins: 4, hm: "10:04", text: "4分", textEn: "4m" }, { mins: 19, hm: "10:19", text: "19分", textEn: "19m" }], statusText: "", statusTextEn: "" },
      { operator: "MTR", route: "K99", dest: "示範港鐵站", destEn: "Demo MTR Station", etas: [{ mins: null, hm: "", text: "即將開出", textEn: "Departing" }, { mins: null, hm: "", text: "12分", textEn: "12m" }], statusText: "", statusTextEn: "" },
      { operator: "MTR", route: "K99", dest: "示範海濱公園", destEn: "Demo Waterfront Park", etas: [{ mins: null, hm: "", text: "8分", textEn: "8m" }, { mins: null, hm: "", text: "22分", textEn: "22m" }], statusText: "", statusTextEn: "" },
      { operator: "KMB", route: "202", dest: "示範商業區", destEn: "Demo Business District", etas: [{ mins: 11, hm: "10:11", text: "11分", textEn: "11m" }], statusText: "", statusTextEn: "" },
      { operator: "KMB", route: "305", dest: "示範新市鎮（繁忙線）", destEn: "Demo New Town (Peak)", etas: [], statusText: "暫無班次（早晚繁忙）", statusTextEn: "No service (Peak Hours)" }
    ];
  }

  function getSavedBoardPin() {
    try {
      const sPin = (sessionStorage.getItem(BOARD_SESSION_PIN_KEY) || "").trim();
      if (sPin) return { pin: sPin, remembered: Boolean(localStorage.getItem(BOARD_REMEMBER_PIN_KEY)) };
      const lPin = (localStorage.getItem(BOARD_REMEMBER_PIN_KEY) || "").trim();
      if (lPin) return { pin: lPin, remembered: true };
    } catch {}
    return { pin: "", remembered: false };
  }

  function setSavedBoardPin(pin, remember) {
    const clean = String(pin || "").trim();
    try {
      if (clean) sessionStorage.setItem(BOARD_SESSION_PIN_KEY, clean);
      else sessionStorage.removeItem(BOARD_SESSION_PIN_KEY);
    } catch {}
    try {
      if (clean && remember) localStorage.setItem(BOARD_REMEMBER_PIN_KEY, clean);
      else localStorage.removeItem(BOARD_REMEMBER_PIN_KEY);
    } catch {}
  }

  const state = {
    settings: loadSettings(),
    allEvents: [],
    displayEvents: [],
    currentPage: 0,
    rotateTimer: null,
    weatherSummary: null,
    busData: {
      terminus: [],
      updatedAt: ""
    },
    isLiveSheet: false,
    isLocked: false,
    isSyncing: false,
    liveBoardTitle: "",
    liveBoardTitleEn: "",
    liveBusStopName: "",
    liveBusStopNameEn: "",
    liveBoardStatus: { text: "", textEn: "", tone: "busy", updatedAt: "" },
    lastMode: { isLive: false, zh: "示範模式（按 ⚙️ 連結後台或試算表）", en: "Demo Mode" }
  };

  function scrubRealTitleForDemo(t) {
    const s = String(t || "").trim();
    if (!s) return DEFAULT_CFG.boardTitle || "社區資訊看板（示範版）";
    return s;
  }

  function loadSettings() {
    const params = new URLSearchParams(location.search);
    const urlApi = (params.get("api") || "").trim();
    const urlSheet = params.get("sheet") || "";
    const urlTitle = params.get("title") || "";
    const urlLang = (params.get("lang") || "").trim().toLowerCase();
    const urlPerPage = Number(params.get("perPage") || 0);
    const urlScale = (params.get("scale") || "").trim();

    const base = {
      boardTitle: DEFAULT_CFG.boardTitle || "社區資訊看板（示範版）",
      apiUrl: DEFAULT_CFG.appsScriptUrl || "",
      googleSheetUrl: DEFAULT_CFG.googleSheetUrl || "",
      weatherDistrict: DEFAULT_CFG.weatherDistrict || "屯門",
      lang: ["bi", "zh", "en"].includes(DEFAULT_CFG.defaultLang) ? DEFAULT_CFG.defaultLang : "bi",
      perPage: Number(DEFAULT_CFG.perPage) || 3,
      displayScale: DEFAULT_CFG.displayScale || "large",
      rotateSec: Math.round((DEFAULT_CFG.rotateIntervalMs || 20000) / 1000),
      showPastEvents: Boolean(DEFAULT_CFG.showPastEvents),
      autoRotate: true,
      demoStatusText: "示範狀態：辦事處現正開放（連接後台後由職員即時控制）",
      announcements: Array.isArray(DEFAULT_CFG.announcements) ? [...DEFAULT_CFG.announcements] : []
    };

    try {
      const currentRaw = localStorage.getItem(STORAGE_KEY);
      if (currentRaw) {
        const p = JSON.parse(currentRaw);
        const storedHasConn = Boolean((p.apiUrl && APPS_SCRIPT_URL_RE.test(p.apiUrl)) || p.googleSheetUrl || urlApi || urlSheet);
        Object.assign(base, {
          boardTitle: storedHasConn ? (p.boardTitle || base.boardTitle) : scrubRealTitleForDemo(p.boardTitle || base.boardTitle),
          apiUrl: typeof p.apiUrl === "string" ? p.apiUrl.trim() : base.apiUrl,
          googleSheetUrl: typeof p.googleSheetUrl === "string" ? p.googleSheetUrl : base.googleSheetUrl,
          weatherDistrict: p.weatherDistrict || base.weatherDistrict,
          lang: ["bi", "zh", "en"].includes(p.lang) ? p.lang : base.lang,
          perPage: Number(p.perPage) === 4 ? 4 : base.perPage,
          displayScale: ["normal", "large", "xlarge"].includes(p.displayScale) ? p.displayScale : base.displayScale,
          rotateSec: Number(p.rotateSec) || base.rotateSec,
          showPastEvents: typeof p.showPastEvents === "boolean" ? p.showPastEvents : base.showPastEvents,
          autoRotate: typeof p.autoRotate === "boolean" ? p.autoRotate : true,
          demoStatusText: typeof p.demoStatusText === "string" ? p.demoStatusText : base.demoStatusText,
          announcements: Array.isArray(p.announcements) ? p.announcements : base.announcements
        });
      } else {
        for (const k of LEGACY_KEYS) {
          const legacyRaw = localStorage.getItem(k);
          if (!legacyRaw) continue;
          const p = JSON.parse(legacyRaw);
          Object.assign(base, {
            boardTitle: scrubRealTitleForDemo(p.boardTitle),
            googleSheetUrl: typeof p.googleSheetUrl === "string" ? p.googleSheetUrl : base.googleSheetUrl,
            weatherDistrict: p.weatherDistrict || base.weatherDistrict,
            perPage: Number(p.perPage) === 4 ? 4 : base.perPage,
            showPastEvents: typeof p.showPastEvents === "boolean" ? p.showPastEvents : base.showPastEvents,
            autoRotate: typeof p.autoRotate === "boolean" ? p.autoRotate : true,
            announcements: Array.isArray(p.announcements)
              ? p.announcements.map((a) => String(a || ""))
              : base.announcements
          });
          break;
        }
      }
    } catch {
      // ignore storage errors
    }

    let shouldCleanUrl = false;
    if (urlApi && APPS_SCRIPT_URL_RE.test(urlApi)) {
      base.apiUrl = urlApi;
      shouldCleanUrl = true;
    }
    if (urlSheet) {
      base.googleSheetUrl = urlSheet;
      shouldCleanUrl = true;
    }
    if (shouldCleanUrl) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(base));
      } catch {}
      try {
        window.history.replaceState({}, "", window.location.pathname);
      } catch {}
    }
    if (urlTitle) base.boardTitle = urlTitle;
    if (["bi", "zh", "en"].includes(urlLang)) base.lang = urlLang;
    if (urlPerPage === 3 || urlPerPage === 4) base.perPage = urlPerPage;
    if (["normal", "large", "xlarge"].includes(urlScale)) base.displayScale = urlScale;
    return base;
  }

  function getLang() {
    return ["bi", "zh", "en"].includes(state.settings.lang) ? state.settings.lang : "bi";
  }

  function pickText(zh, en) {
    const lang = getLang();
    const z = String(zh || "").trim();
    const e = String(en || "").trim();
    if (lang === "zh") return z || e;
    if (lang === "en") return e || z;
    if (!e || e === z) return z;
    return z ? `${z} / ${e}` : e;
  }

  function biHtml(zh, en) {
    const lang = getLang();
    const z = String(zh || "").trim();
    const e = String(en || "").trim();
    if (lang === "zh") return escapeHtml(z || e);
    if (lang === "en") return escapeHtml(e || z);
    if (!e || e === z) return escapeHtml(z);
    if (!z) return escapeHtml(e);
    return `${escapeHtml(z)}<span class="en-sub">${escapeHtml(e)}</span>`;
  }

  function resolveBoardTitlePair() {
    const isApiMode = Boolean(state.settings.apiUrl && APPS_SCRIPT_URL_RE.test(state.settings.apiUrl));
    if (isApiMode) {
      return {
        zh: state.liveBoardTitle || DEFAULT_CFG.liveFallbackTitle || "社區活動公佈欄",
        en: state.liveBoardTitleEn || DEFAULT_CFG.liveFallbackTitleEn || "Community Event Board"
      };
    }
    const hasCsvUrl = Boolean(L.normalizeGoogleSheetCsvUrl(state.settings.googleSheetUrl));
    if (hasCsvUrl || state.isLiveSheet) {
      const custom = String(state.settings.boardTitle || "").trim();
      const isDemoTitle = !custom || custom === "社區資訊看板（示範版）" || custom === DEFAULT_CFG.boardTitle;
      if (isDemoTitle) {
        return {
          zh: DEFAULT_CFG.liveFallbackTitle || "社區活動資訊看板",
          en: DEFAULT_CFG.liveFallbackTitleEn || "Community Event Board"
        };
      }
      return { zh: custom, en: custom };
    }
    return {
      zh: state.settings.boardTitle || DEFAULT_CFG.boardTitle || "社區資訊看板（示範版）",
      en: DEFAULT_CFG.boardTitleEn || "Community Event Board (Demo)"
    };
  }

  function renderBoardHeaderTitle() {
    const pair = resolveBoardTitlePair();
    $("board-title").innerHTML = biHtml(pair.zh, pair.en);
    document.title = pickText(pair.zh, pair.en);
  }

  function updateStaticChromeLang() {
    const lang = getLang();
    const toggleLabels = { bi: "🌐 雙語", zh: "🌐 純中文", en: "🌐 EN" };
    $("btn-lang-toggle").textContent = toggleLabels[lang] || "🌐 雙語";
    document.documentElement.lang = lang === "en" ? "en" : "zh-HK";

    $("bus-heading").innerHTML = lang === "bi"
      ? `🚌 實時巴士到站 <span class="panel-heading-en">Live Bus ETA</span>`
      : escapeHtml(lang === "en" ? "🚌 Live Bus ETA" : "🚌 實時巴士到站");
    $("weather-humidity-label").textContent = pickText("濕度", "RH");
    $("forecast-bar-tag").textContent = pickText("🌤️ 九日預報", "9-Day");
    $("events-heading").innerHTML = lang === "bi"
      ? `📋 即將舉行活動 <span class="panel-heading-en">Upcoming Events</span>`
      : escapeHtml(lang === "en" ? "📋 Upcoming Events" : "📋 即將舉行活動");
    $("qr-guide-hint").textContent = pickText("📱 掃碼睇海報或報名", "Scan QR for Poster / Sign Up");
    $("ticker-badge-text").textContent = pickText("中心消息", "Notices");

    $("board-pin-title").textContent = pickText("發發發・活動資訊看板", "Event Information Board");
    $("board-pin-desc").textContent = pickText(
      "此活動看板已啟用存取碼保護。請輸入密碼以讀取即時狀態、社區活動及巴士資料。",
      "PIN required to view live notices, activities and bus ETAs."
    );
    $("board-pin-input").placeholder = pickText("請輸入存取碼 (PIN)", "Enter Access PIN");
    $("board-pin-remember-text").textContent = pickText(
      "📺 記住此裝置密碼（辦公室電視專用，重開免再輸入）",
      "Remember PIN on this TV device"
    );
    $("btn-board-unlock").textContent = pickText("🔓 解鎖開啟活動看板", "Unlock Board");
    $("btn-board-disconnect").textContent = pickText("🔄 斷開連線並切換回示範模式", "Disconnect to Demo Mode");
  }

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.settings));
    } catch {
      // ignore
    }
  }

  /* ===================== 柔和明亮風天氣 SVG 圖標 ===================== */
  function getWeatherSvg(code) {
    const c = Number(code);
    if (c === 50 || c === 90 || c === 91 || c === 81) {
      return `<svg viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="14" fill="#F59E0B"/>
        <circle cx="32" cy="32" r="10.5" fill="#FCD34D"/>
        <g stroke="#F59E0B" stroke-width="3.4" stroke-linecap="round">
          <line x1="32" y1="7" x2="32" y2="12"/><line x1="32" y1="52" x2="32" y2="57"/>
          <line x1="7" y1="32" x2="12" y2="32"/><line x1="52" y1="32" x2="57" y2="32"/>
          <line x1="14.3" y1="14.3" x2="17.8" y2="17.8"/><line x1="46.2" y1="46.2" x2="49.7" y2="49.7"/>
          <line x1="49.7" y1="14.3" x2="46.2" y2="17.8"/><line x1="17.8" y1="46.2" x2="14.3" y2="49.7"/>
        </g>
      </svg>`;
    }
    if (c === 51 || c === 52) {
      return `<svg viewBox="0 0 64 64" fill="none">
        <circle cx="24" cy="24" r="11" fill="#F59E0B"/>
        <path d="M21 47h25a10 10 0 0 0 1.4-19.9A13 13 0 0 0 22.3 30a9 9 0 0 0-1.3 17Z" fill="#94A3B8" opacity="0.22"/>
        <path d="M21 45h25a10 10 0 0 0 1.4-19.9A13 13 0 0 0 22.3 28a9 9 0 0 0-1.3 17Z" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.6"/>
      </svg>`;
    }
    if (c === 53 || c === 54) {
      return `<svg viewBox="0 0 64 64" fill="none">
        <circle cx="22" cy="21" r="10" fill="#F59E0B"/>
        <path d="M20 41h25a9 9 0 0 0 1.2-17.9A12 12 0 0 0 23 25a8.5 8.5 0 0 0-3 16Z" fill="#CBD5E1" stroke="#64748B" stroke-width="1.5"/>
        <g stroke="#2563EB" stroke-width="3.2" stroke-linecap="round">
          <line x1="25" y1="47" x2="22" y2="55"/><line x1="34" y1="47" x2="31" y2="55"/><line x1="43" y1="47" x2="40" y2="55"/>
        </g>
      </svg>`;
    }
    if (c === 65) {
      return `<svg viewBox="0 0 64 64" fill="none">
        <path d="M18 39h29a9.5 9.5 0 0 0 1.4-18.9A13 13 0 0 0 23 22a9 9 0 0 0-5 17Z" fill="#94A3B8"/>
        <polygon points="34,37 25,49 32,49 29,59 41,45 34,45" fill="#D97706"/>
      </svg>`;
    }
    if (c === 62 || c === 63 || c === 64) {
      return `<svg viewBox="0 0 64 64" fill="none">
        <path d="M18 40h28a9.5 9.5 0 0 0 1.4-18.9A13 13 0 0 0 22.5 23a9 9 0 0 0-4.5 17Z" fill="#94A3B8"/>
        <g stroke="#2563EB" stroke-width="3.4" stroke-linecap="round">
          <line x1="23" y1="46" x2="19" y2="55"/><line x1="33" y1="46" x2="29" y2="55"/><line x1="43" y1="46" x2="39" y2="55"/>
        </g>
      </svg>`;
    }
    if (c >= 70 && c <= 77 && c !== 76) {
      return `<svg viewBox="0 0 64 64" fill="none">
        <path d="M40.5 14a18 18 0 1 0 11.5 27.6A14.5 14.5 0 0 1 40.5 14Z" fill="#3B82F6"/>
        <circle cx="48" cy="18" r="2.2" fill="#F59E0B"/><circle cx="53" cy="26" r="1.6" fill="#60A5FA"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 64 64" fill="none">
      <path d="M17 45h30a10 10 0 0 0 1.5-19.9A13.5 13.5 0 0 0 22.5 27a9.5 9.5 0 0 0-5.5 18Z" fill="#CBD5E1" stroke="#64748B" stroke-width="1.6"/>
    </svg>`;
  }

  /* ===================== 即時天氣＋未來三日預報（香港天文台） ===================== */
  async function syncWeather() {
    try {
      const [rhrRes, fndRes, warnRes, warnEnRes] = await Promise.all([
        fetch("https://data.weather.gov.hk/weatherAPI/opendata/weather.php?dataType=rhrread&lang=tc"),
        fetch("https://data.weather.gov.hk/weatherAPI/opendata/weather.php?dataType=fnd&lang=tc"),
        fetch("https://data.weather.gov.hk/weatherAPI/opendata/weather.php?dataType=warnsum&lang=tc"),
        fetch("https://data.weather.gov.hk/weatherAPI/opendata/weather.php?dataType=warnsum&lang=en").catch(() => null)
      ]);
      const [rhr, fnd, warn, warnEn] = await Promise.all([
        rhrRes.json(),
        fndRes.json(),
        warnRes.json(),
        warnEnRes && warnEnRes.ok ? warnEnRes.json().catch(() => ({})) : Promise.resolve({})
      ]);
      const summary = L.extractWeatherSummary(rhr, fnd, warn, state.settings.weatherDistrict, warnEn);
      state.weatherSummary = summary;
      renderWeather(summary);
    } catch (err) {
      console.error("HKO weather sync failed:", err);
      if ($("weather-desc").textContent.includes("載入") || $("weather-desc").textContent.includes("Loading")) {
        $("weather-desc").textContent = pickText("天氣資料稍後自動重試", "Retrying weather");
      }
    }
  }

  function renderWeather(summary) {
    if (!summary) return;
    const lang = getLang();
    $("weather-icon").innerHTML = getWeatherSvg(summary.iconCode);
    $("weather-temp").textContent = summary.temp;
    $("weather-district").textContent = `📍 ${pickText(summary.place, summary.placeEn)}`;
    $("weather-desc").textContent = pickText(summary.desc, summary.descEn);
    $("weather-humidity").textContent = summary.humidity;

    const warnEl = $("weather-warning");
    const activeWarns = lang === "en"
      ? (summary.warningsEn || summary.warnings)
      : (lang === "bi" && summary.warningsEn && summary.warningsEn.length && summary.warningsEn[0] !== summary.warnings[0]
          ? summary.warnings.map((w, idx) => summary.warningsEn[idx] ? `${w} (${summary.warningsEn[idx]})` : w)
          : summary.warnings);
    if (activeWarns && activeWarns.length) {
      warnEl.textContent = `⚠️ ${activeWarns.join(" · ")}`;
      warnEl.classList.remove("hidden");
    } else {
      warnEl.classList.add("hidden");
    }

    if (summary.forecast.length) {
      $("weather-forecast-strip").innerHTML = summary.forecast
        .map((d) => {
          const dayTxt = lang === "en"
            ? (d.dayLabelEn || d.dayLabel)
            : (lang === "bi" ? `${d.dayLabel} ${d.dayLabelEn || ""}`.trim() : d.dayLabel);
          const hkH = d.iso && window.HKHolidays ? window.HKHolidays.getHoliday(d.iso) : null;
          const holidayHint = hkH ? (lang === "en" ? hkH.en : (hkH.shortZh || hkH.zh)) : "";
          const titleText = hkH
            ? `${d.weather} · ${pickText(`香港公眾假期：${hkH.zh}`, `HK Public Holiday: ${hkH.en}`)}`
            : d.weather;
          return `
          <div class="fc-day ${hkH ? "is-holiday" : ""}" title="${escapeHtml(titleText)}">
            <div class="fc-day-head">
              <span class="fc-label">${escapeHtml(dayTxt)}</span>
              ${d.dateLabel ? `<span class="fc-date">${escapeHtml(d.dateLabel)}${hkH ? ` · ${escapeHtml(holidayHint)}` : ""}</span>` : ""}
            </div>
            <span class="fc-ico">${getWeatherSvg(d.icon)}</span>
            <span class="fc-temp">${escapeHtml(d.min)}–${escapeHtml(d.max)}°</span>
          </div>`;
        })
        .join("");
    }
  }

  /* ===================== 實時巴士到站（只保留總站 5 線；示範模式顯示假巴士） ===================== */
  async function syncBusEta() {
    if (state.isLocked) return;

    const isApiMode = Boolean(state.settings.apiUrl && APPS_SCRIPT_URL_RE.test(state.settings.apiUrl));
    const isCsvMode = Boolean(L.normalizeGoogleSheetCsvUrl(state.settings.googleSheetUrl));
    if (!isApiMode && !isCsvMode) {
      state.busData.terminus = buildDemoBusData();
      state.busData.updatedAt = new Intl.DateTimeFormat("zh-HK", {
        timeZone: "Asia/Hong_Kong",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
      }).format(new Date());
      renderBusPanel();
      return;
    }

    const cfg = DEFAULT_CFG.busStops;
    if (!cfg) return;
    const nowMs = Date.now();

    try {
      // 總站：九巴（253 / 52P / 261X）＋ 港鐵巴士 K51（K51-D055 / K51-U205）
      const kmbPromises = cfg.terminusKmb.map(async (item) => {
        const res = await fetch(`https://data.etabus.gov.hk/v1/transport/kmb/stop-eta/${item.stopId}`);
        if (!res.ok) throw new Error(`KMB HTTP ${res.status}`);
        const json = await res.json();
        const parsed = L.extractKmbRouteEta(
          json.data || [],
          item.route,
          nowMs,
          item.fallbackNote,
          "即將開出",
          item.fallbackNoteEn,
          "Departing"
        );
        if (!parsed.dest) parsed.dest = item.fallbackDest;
        if (!parsed.destEn) parsed.destEn = item.fallbackDestEn || "";
        return parsed;
      });

      const mtrPromise = (async () => {
        const results = [];
        try {
          const mtrRes = await fetch("https://rt.data.gov.hk/v1/transport/mtr/bus/getSchedule", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ language: "zh", routeName: "K51" })
          });
          if (mtrRes.ok) {
            const mtrJson = await mtrRes.json();
            for (const s of cfg.terminusMtrK51 || []) {
              results.push(L.extractMtrK51Eta(mtrJson, s.stopId, s.dest, s.destEn || ""));
            }
          }
        } catch (e) {
          console.warn("MTR K51 fetch skipped:", e);
        }
        return results;
      })();

      const [kmbList, k51List] = await Promise.all([Promise.all(kmbPromises), mtrPromise]);
      // 按常用全日線排序：253 -> K51 (往富泰/屯門站) -> K51 (往大欖) -> 52P -> 261X
      const route253 = kmbList.filter((x) => x.route === "253");
      const otherKmb = kmbList.filter((x) => x.route !== "253");
      state.busData.terminus = [...route253, ...k51List, ...otherKmb];

      state.busData.updatedAt = new Intl.DateTimeFormat("zh-HK", {
        timeZone: "Asia/Hong_Kong",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
      }).format(new Date());

      renderBusPanel();
    } catch (err) {
      console.error("Bus ETA sync failed:", err);
      $("bus-updated-at").textContent = pickText("稍後自動重試", "Retrying...");
    }
  }

  function renderBusRowsHtml(list) {
    const lang = getLang();
    if (!list.length) {
      return `<div class="bus-loading">${escapeHtml(pickText("暫未讀取到實時班次，稍後自動更新…", "Loading live ETAs..."))}</div>`;
    }
    return list
      .map((item) => {
        const badgeCls = item.operator === "MTR" ? "route-badge is-mtr" : "route-badge";
        const etasHtml = item.etas.length
          ? item.etas
              .slice(0, 2)
              .map((e, i) => {
                const isSoon = e.mins !== null && e.mins <= 5;
                const cls = i === 0 ? (isSoon ? "eta-chip is-soon" : "eta-chip is-first") : "eta-chip";
                const hm = e.hm ? `<span class="eta-hm">(${e.hm})</span>` : "";
                const txt = lang === "en" ? (e.textEn || e.text) : (lang === "zh" ? e.text : (e.textEn && e.textEn !== e.text ? `${e.text} (${e.textEn})` : e.text));
                return `<span class="${cls}">${escapeHtml(txt)}${hm}</span>`;
              })
              .join("")
          : `<span class="eta-empty">${escapeHtml(pickText(item.statusText || "暫無班次", item.statusTextEn || "No service"))}</span>`;

        const destZh = item.dest ? `往 ${item.dest}` : "—";
        const destEn = item.destEn ? `To ${item.destEn}` : "";
        return `
          <div class="bus-row">
            <div class="bus-row-left">
              <span class="${badgeCls}">${escapeHtml(item.route)}</span>
              <div class="bus-dest-wrap">
                <div class="bus-dest">${biHtml(destZh, destEn)}</div>
              </div>
            </div>
            <div class="bus-etas">${etasHtml}</div>
          </div>`;
      })
      .join("");
  }

  function renderBusPanel() {
    const isApiMode = Boolean(state.settings.apiUrl && APPS_SCRIPT_URL_RE.test(state.settings.apiUrl));
    const isCsvMode = Boolean(L.normalizeGoogleSheetCsvUrl(state.settings.googleSheetUrl));
    const stationZh = isApiMode
      ? (state.liveBusStopName || "實時巴士總站")
      : (isCsvMode ? "實時巴士總站" : (DEFAULT_CFG.demoBusStopName || "示範巴士總站"));
    const stationEn = isApiMode
      ? (state.liveBusStopNameEn || "Live Bus Terminus")
      : (isCsvMode ? "Live Bus Terminus" : (DEFAULT_CFG.demoBusStopNameEn || "Demo Bus Terminus"));

    $("bus-station-name").textContent = `🏠 ${pickText(stationZh, stationEn)}`;
    $("bus-station-sub").textContent = isApiMode || isCsvMode
      ? pickText("九巴・港鐵巴士實時班次", "KMB & MTR Live")
      : pickText("示範班次預覽", "Demo ETA");

    $("bus-updated-at").textContent = state.busData.updatedAt
      ? `${pickText("實時", "Live")} ${state.busData.updatedAt}`
      : pickText("實時更新中…", "Updating...");

    $("bus-terminus-rows").innerHTML = renderBusRowsHtml(state.busData.terminus);
  }

  /* ===================== 中心大字即時狀態欄 & 密碼閘門 ===================== */
  function applyDisplayScale() {
    const scale = ["normal", "large", "xlarge"].includes(state.settings.displayScale)
      ? state.settings.displayScale
      : "large";
    document.documentElement.dataset.scale = scale;
  }

  function renderLiveStatus() {
    const banner = $("live-status-banner");
    const isApiMode = Boolean(state.settings.apiUrl && APPS_SCRIPT_URL_RE.test(state.settings.apiUrl));
    const isCsvMode = Boolean(L.normalizeGoogleSheetCsvUrl(state.settings.googleSheetUrl));

    let statusObj = { text: "", textEn: "", tone: "busy", updatedAt: "" };
    if (isApiMode) {
      statusObj = state.liveBoardStatus;
    } else if (isCsvMode) {
      const customTxt = String(state.settings.demoStatusText || "").trim();
      if (customTxt && !/^示範狀態[:：]/.test(customTxt)) {
        statusObj = { text: customTxt, textEn: "", tone: "busy", updatedAt: "" };
      }
    } else {
      const demoTxt = String(state.settings.demoStatusText || "").trim();
      const demoEn = /^示範狀態[:：]/.test(demoTxt)
        ? "Demo Status: Office Open (Live controlled by staff)"
        : "";
      statusObj = { text: demoTxt, textEn: demoEn, tone: "busy", updatedAt: "" };
    }

    const txt = String((statusObj && statusObj.text) || "").trim();
    if (!txt) {
      banner.classList.add("hidden");
      return;
    }

    const tone = ["busy", "alert", "open", "info"].includes(statusObj.tone) ? statusObj.tone : "busy";
    banner.classList.remove("hidden", "is-busy", "is-alert", "is-open", "is-info");
    banner.classList.add(`is-${tone}`);

    const badgeLabels = {
      busy: ["🟠 即時狀態", "Notice"],
      alert: ["🔴 特別通知", "Alert"],
      open: ["🟢 中心開放", "Open"],
      info: ["🔵 活動進行", "In Session"]
    };
    const lblPair = badgeLabels[tone] || ["📢 即時狀態", "Status"];
    $("live-status-badge").textContent = pickText(lblPair[0], lblPair[1]);
    $("live-status-text").innerHTML = biHtml(txt, statusObj.textEn || "");
    $("live-status-time").textContent = statusObj.updatedAt ? `${pickText("更新：", "Upd: ")}${statusObj.updatedAt}` : "";
    $("live-status-time").classList.toggle("hidden", !statusObj.updatedAt);
  }

  function showPinGate(errorMsg) {
    state.isLocked = true;
    $("board-shell").classList.add("hidden");
    $("board-pin-gate").classList.remove("hidden");
    $("btn-lock-board").classList.add("hidden");
    document.title = pickText("發發發・活動資訊看板", "Event Information Board");
    const { remembered } = getSavedBoardPin();
    $("board-pin-remember").checked = remembered;
    const errEl = $("board-pin-error");
    if (errorMsg) {
      errEl.textContent = errorMsg;
      errEl.classList.remove("hidden");
    } else {
      errEl.classList.add("hidden");
    }
    setTimeout(() => {
      try { $("board-pin-input").focus(); } catch {}
    }, 50);
  }

  function hidePinGate() {
    state.isLocked = false;
    $("board-pin-gate").classList.add("hidden");
    $("board-shell").classList.remove("hidden");
    const isApiMode = Boolean(state.settings.apiUrl && APPS_SCRIPT_URL_RE.test(state.settings.apiUrl));
    $("btn-lock-board").classList.toggle("hidden", !isApiMode);
  }

  async function fetchBoardDataFromApi(pin) {
    const res = await fetch(state.settings.apiUrl, {
      method: "POST",
      redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "boardData", pin })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data) throw new Error("伺服器無回應");
    return data;
  }

  /* ===================== Google Sheet / Apps Script 活動同步 ===================== */
  async function syncEvents() {
    if (state.isSyncing) return;
    state.isSyncing = true;

    applyDisplayScale();
    document.documentElement.style.setProperty("--per-page", String(state.settings.perPage));

    try {
      const apiUrl = String(state.settings.apiUrl || "").trim();
      if (apiUrl && APPS_SCRIPT_URL_RE.test(apiUrl)) {
        const { pin } = getSavedBoardPin();
        if (!pin) {
          showPinGate("");
          return;
        }
        setModePill(false, "正在同步後台總表…", "Syncing backend...");
        try {
          const resp = await fetchBoardDataFromApi(pin);
          if (!resp.ok) {
            if (resp.code === "UNAUTHORIZED") {
              setSavedBoardPin("", false);
              showPinGate(resp.message || "存取碼不正確，請重新輸入");
              return;
            }
            throw new Error(resp.message || "讀取失敗");
          }

          hidePinGate();
          const cfg = resp.config || {};
          state.liveBoardTitle = cfg.boardTitle || DEFAULT_CFG.liveFallbackTitle || "社區活動公佈欄";
          state.liveBoardTitleEn = cfg.boardTitleEn || DEFAULT_CFG.liveFallbackTitleEn || "Community Event Board";
          state.liveBusStopName = cfg.busStopName || "社區巴士總站";
          state.liveBusStopNameEn = cfg.busStopNameEn || "Community Bus Terminus";
          state.liveBoardStatus = cfg.boardStatus || { text: "", textEn: "", tone: "busy", updatedAt: "" };

          renderBoardHeaderTitle();
          renderLiveStatus();

          const parsed = L.mapRowsToEvents(Array.isArray(resp.boardRows) ? resp.boardRows : []);
          state.allEvents = parsed;
          state.isLiveSheet = true;

          const hm = new Intl.DateTimeFormat("zh-HK", {
            timeZone: "Asia/Hong_Kong",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hourCycle: "h23"
          }).format(new Date());
          setModePill(true, `已密碼保護同步 · ${hm}`, `PIN-Protected Live · ${hm}`);
          onEventsReady();
          renderBusPanel();
        } catch (err) {
          console.error("Board API sync error:", err);
          if (state.isLocked) {
            showPinGate(`連線失敗：${err.message || err}`);
          } else {
            const fallback = L.resolveSyncFailureEvents(state.allEvents, state.isLiveSheet, []);
            state.allEvents = fallback.events;
            state.isLiveSheet = fallback.keptLive;
            setModePill(fallback.keptLive, "暫時連線異常（保留上次資料，20秒後重試）", "Connection issue (retrying in 20s)");
          }
        }
        return;
      }

      // 非 API 模式：檢查有否備援 CSV，否則進入假名示範模式
      hidePinGate();
      const csvUrl = L.normalizeGoogleSheetCsvUrl(state.settings.googleSheetUrl);
      renderBoardHeaderTitle();
      renderLiveStatus();

      if (!csvUrl) {
        state.allEvents = buildDemoEvents();
        state.isLiveSheet = false;
        setModePill(false, "示範模式（按 ⚙️ 貼上後台連線或試算表）", "Demo Mode (Open Settings to connect)");
        onEventsReady();
        renderBusPanel();
        return;
      }

      setModePill(false, "正在同步 Google Sheet…", "Syncing Google Sheet...");
      try {
        const sep = csvUrl.includes("?") ? "&" : "?";
        const res = await fetch(`${csvUrl}${sep}_t=${Date.now()}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const text = await res.text();
        const parsed = L.mapRowsToEvents(L.parseCsv(text));
        if (!parsed.length) throw new Error("試算表內未搵到有效活動資料");

        state.allEvents = parsed;
        state.isLiveSheet = true;
        renderBoardHeaderTitle();
        const hm = new Intl.DateTimeFormat("zh-HK", {
          timeZone: "Asia/Hong_Kong",
          hour: "2-digit",
          minute: "2-digit",
          hourCycle: "h23"
        }).format(new Date());
        setModePill(true, `已同步試算表 · ${hm}`, `Live Sheet · ${hm}`);
        onEventsReady();
        renderBusPanel();
      } catch (err) {
        console.error("Google Sheet sync error:", err);
        const fallback = L.resolveSyncFailureEvents(state.allEvents, state.isLiveSheet, buildDemoEvents());
        state.allEvents = fallback.events;
        state.isLiveSheet = fallback.keptLive;
        if (fallback.keptLive) {
          setModePill(true, "試算表稍後重試（保留上次資料）", "Sheet retrying (cached)");
        } else {
          setModePill(false, "未能讀取試算表（請確認已公開或發佈 CSV）", "Failed to read Sheet CSV");
          onEventsReady();
        }
      }
    } finally {
      state.isSyncing = false;
    }
  }

  function setModePill(isLive, textZh, textEn) {
    state.lastMode = {
      isLive: Boolean(isLive),
      zh: textZh || "",
      en: textEn || textZh || ""
    };
    const pill = $("data-mode-pill");
    pill.classList.toggle("is-live", state.lastMode.isLive);
    pill.classList.toggle("is-demo", !state.lastMode.isLive);
    $("data-mode-text").textContent = pickText(state.lastMode.zh, state.lastMode.en);
  }

  function onEventsReady() {
    const todayIso = getTodayIso();
    state.displayEvents = L.selectDisplayEvents(state.allEvents, todayIso, state.settings.showPastEvents);
    const { page } = L.paginateEvents(state.displayEvents, state.currentPage, state.settings.perPage);
    state.currentPage = page;

    renderEventsPage();
    renderTicker();
    restartRotateTimer();
  }

  /* ===================== 右欄：逐行即將舉行活動＋超闊間隔雙 QR Code ===================== */
  function getCategoryClass(cat, isFull) {
    if (isFull) return "is-full";
    if (/工作坊|培訓|班|講座|workshop/i.test(cat)) return "cat-workshop";
    if (/健康|運動|太極|瑜伽|養生|wellness/i.test(cat)) return "cat-wellness";
    return "cat-community";
  }

  function buildQrSvg(url) {
    return L.buildQrSvgMarkup(url, window.qrcode);
  }

  function renderQuotaBadge(ev) {
    const rem = L.getRemaining(ev);
    if (rem === null) return "";
    const total = ev.capacity || rem;
    if (rem <= 0) {
      return `<span class="badge-quota is-full">${escapeHtml(pickText("已額滿", "Full"))}</span>`;
    }
    if (rem <= Math.max(3, Math.floor(total * 0.25))) {
      return `<span class="badge-quota is-low">${escapeHtml(pickText(`最後 ${rem} 位`, `${rem} left`))}</span>`;
    }
    return `<span class="badge-quota is-open">${escapeHtml(pickText(`尚餘 ${rem}/${total}`, `${rem}/${total} left`))}</span>`;
  }

  function renderEventsPage() {
    const lang = getLang();
    const { items, page, totalPages } = L.paginateEvents(
      state.displayEvents,
      state.currentPage,
      state.settings.perPage
    );
    state.currentPage = page;

    $("list-count-badge").textContent = pickText(`共 ${state.displayEvents.length} 項`, `${state.displayEvents.length} Events`);
    $("list-page-text").textContent = pickText(`第 ${page + 1}/${totalPages} 頁`, `P.${page + 1}/${totalPages}`);

    const todayIso = getTodayIso();
    const container = $("events-list");
    if (!items.length) {
      container.innerHTML = `<div class="events-empty">${escapeHtml(pickText("暫時未有即將舉行嘅活動資料", "No upcoming events at the moment"))}</div>`;
    } else {
      container.innerHTML = items
        .map((ev) => {
          const rem = L.getRemaining(ev);
          const isFull = rem !== null && rem <= 0;
          const catCls = getCategoryClass(ev.category, isFull);
          const nextDate = L.getNextUpcomingDate(ev, todayIso) || ev.date;
          const cd = formatCountdown(nextDate);
          const isToday = cd.isToday;

          const sessions = Array.isArray(ev.sessions) && ev.sessions.length
            ? ev.sessions
            : [{ date: ev.date, endDate: "", time: ev.time, note: "" }];
          const isMultiSession = sessions.length > 1 || Boolean(sessions[0].endDate);

          let dateBadgeText = lang === "en" ? formatShortDateEn(nextDate) : (lang === "bi" ? `${formatShortDate(nextDate)} (${formatShortDateEn(nextDate).split(" ")[1]})` : formatShortDate(nextDate));
          let multiCountBadge = "";
          if (sessions.length === 1 && sessions[0].endDate) {
            const dStart = lang === "en" ? formatShortDateEn(sessions[0].date) : formatShortDate(sessions[0].date);
            dateBadgeText = `${dStart} – ${formatCompactMd(sessions[0].endDate)}`;
          } else if (sessions.length > 1) {
            multiCountBadge = `<span class="badge-multi">${escapeHtml(pickText(`共 ${sessions.length} 場`, `${sessions.length} Sessions`))}</span>`;
          }

          const venueText = pickText(ev.location, ev.locationEn);
          let scheduleHtml = "";
          if (sessions.length > 1) {
            const visible = sessions.slice(0, 4);
            const extraCount = sessions.length - visible.length;
            const chips = visible
              .map((s) => {
                const isPastSess = (s.endDate || s.date) < todayIso;
                const md = s.endDate
                  ? `${formatCompactMd(s.date)}–${formatCompactMd(s.endDate)}`
                  : (lang === "en" ? formatCompactMdWithWdEn(s.date) : formatCompactMdWithWd(s.date));
                const noteTxt = s.note ? ` ${s.note}` : "";
                return `<span class="session-chip ${isPastSess ? "is-past" : ""}"><strong>${escapeHtml(md)}</strong> ${escapeHtml(s.time)}${escapeHtml(noteTxt)}</span>`;
              })
              .join("");
            const moreChip = extraCount > 0 ? `<span class="session-chip is-more">+${extraCount}</span>` : "";
            scheduleHtml = `
              <div class="row-sessions">${chips}${moreChip}</div>
              <div class="row-meta-line">
                <span class="meta-item">📍 ${escapeHtml(venueText)}</span>
              </div>`;
          } else {
            const noteStr = sessions[0].note ? `（${sessions[0].note}）` : "";
            scheduleHtml = `
              <div class="row-meta-line">
                <span class="meta-item">⏰ ${escapeHtml(sessions[0].time)}${escapeHtml(noteStr)}</span>
                <span class="meta-item">📍 ${escapeHtml(venueText)}</span>
              </div>`;
          }

          const safePosterUrl = /^https?:\/\//i.test(String(ev.posterUrl || "").trim())
            ? escapeHtml(String(ev.posterUrl).trim())
            : "";
          const posterBtnText = lang === "en" ? "📄 Poster ↗" : (lang === "bi" ? "📄 海報 Poster ↗" : "📄 開啟海報 ↗");
          const posterQrHtml = safePosterUrl
            ? `
              <div class="qr-tile qr-poster">
                <a class="qr-svg-wrap qr-svg-link" href="${safePosterUrl}" target="_blank" rel="noopener noreferrer" aria-label="開啟活動海報">${buildQrSvg(ev.posterUrl)}</a>
                <a class="qr-label qr-link-btn" href="${safePosterUrl}" target="_blank" rel="noopener noreferrer">${posterBtnText}</a>
              </div>`
            : "";

          const safeRegUrl = /^https?:\/\//i.test(String(ev.url || "").trim())
            ? escapeHtml(String(ev.url).trim())
            : "";
          const regBtnText = lang === "en" ? "📝 Sign Up ↗" : (lang === "bi" ? "📝 報名 Sign Up ↗" : "📝 立即報名 ↗");
          const regQrHtml = safeRegUrl
            ? `
              <div class="qr-tile qr-register">
                <a class="qr-svg-wrap qr-svg-link" href="${safeRegUrl}" target="_blank" rel="noopener noreferrer" aria-label="前往立即報名">${buildQrSvg(ev.url)}</a>
                <a class="qr-label qr-link-btn" href="${safeRegUrl}" target="_blank" rel="noopener noreferrer">${regBtnText}</a>
              </div>`
            : "";

          const descStr = lang === "en"
            ? (ev.descriptionEn || ev.description)
            : (lang === "zh"
                ? ev.description
                : (ev.descriptionEn && ev.descriptionEn !== ev.description
                    ? `${ev.description} · ${ev.descriptionEn}`
                    : ev.description));
          const descHtml = !isMultiSession && descStr
            ? `<div class="row-desc">${escapeHtml(descStr)}</div>`
            : "";

          const catDisplay = pickText(ev.category, L.translateCategoryEn(ev.category));

          return `
            <article class="event-row ${catCls}">
              <div class="row-info">
                <div class="row-badges">
                  <span class="badge-date">${escapeHtml(dateBadgeText)}</span>
                  <span class="badge-countdown ${isToday ? "is-today" : ""}">${escapeHtml(cd.text)}</span>
                  ${multiCountBadge}
                  <span class="badge-cat">${escapeHtml(catDisplay)}</span>
                  ${renderQuotaBadge(ev)}
                </div>
                <h3 class="row-title" title="${escapeHtml(ev.title)}">${biHtml(ev.title, ev.titleEn)}</h3>
                ${scheduleHtml}
                ${descHtml}
              </div>
              <div class="row-qr-group">
                ${posterQrHtml}
                ${regQrHtml}
              </div>
            </article>`;
        })
        .join("");
    }

    $("page-dots").innerHTML = Array.from({ length: totalPages }, (_, i) =>
      `<span class="page-dot ${i === page ? "active" : ""}" data-page="${i}"></span>`
    ).join("");
    $("page-dots").querySelectorAll(".page-dot").forEach((dot) => {
      dot.addEventListener("click", () => goToPage(Number(dot.dataset.page)));
    });

    const bar = $("rotate-progress");
    bar.style.transition = "none";
    bar.style.width = "0%";
    if (state.settings.autoRotate && totalPages > 1) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          bar.style.transition = `width ${state.settings.rotateSec * 1000}ms linear`;
          bar.style.width = "100%";
        });
      });
    }
  }

  function goToPage(targetPage) {
    const totalPages = Math.max(1, Math.ceil(state.displayEvents.length / state.settings.perPage));
    state.currentPage = ((targetPage % totalPages) + totalPages) % totalPages;
    renderEventsPage();
    restartRotateTimer();
  }

  function restartRotateTimer() {
    if (state.rotateTimer) clearInterval(state.rotateTimer);
    const totalPages = Math.ceil(state.displayEvents.length / state.settings.perPage);
    if (!state.settings.autoRotate || totalPages <= 1) return;
    state.rotateTimer = setInterval(() => {
      goToPage(state.currentPage + 1);
    }, state.settings.rotateSec * 1000);
  }

  /* ===================== 底部可選超薄跑馬燈 ===================== */
  function renderTicker() {
    const bar = $("ticker-bar");
    const lang = getLang();
    const zhMsgs = state.settings.announcements.map((s) => s.trim()).filter(Boolean);
    const defaultEnMsgs = Array.isArray(DEFAULT_CFG.announcementsEn) ? DEFAULT_CFG.announcementsEn.map((s) => s.trim()).filter(Boolean) : [];
    const defaultZhMsgs = Array.isArray(DEFAULT_CFG.announcements) ? DEFAULT_CFG.announcements.map((s) => s.trim()).filter(Boolean) : [];
    const usingDefaults = zhMsgs.length === defaultZhMsgs.length && zhMsgs.every((m, idx) => m === defaultZhMsgs[idx]);

    let msgs = zhMsgs;
    if (usingDefaults && defaultEnMsgs.length) {
      if (lang === "en") msgs = defaultEnMsgs;
      else if (lang === "bi") msgs = zhMsgs.map((z, idx) => defaultEnMsgs[idx] ? `${z} | ${defaultEnMsgs[idx]}` : z);
    }

    if (!msgs.length) {
      bar.classList.add("hidden");
      return;
    }
    bar.classList.remove("hidden");
    const chunk = () =>
      msgs
        .map((m) => `<span class="ticker-item">${escapeHtml(m)}</span><span class="ticker-sep">•</span>`)
        .join("");
    document.documentElement.style.setProperty("--ticker-duration", `${DEFAULT_CFG.tickerDurationSec || 55}s`);
    $("ticker-track").innerHTML = chunk() + chunk();
  }

  /* ===================== 下載新版 Google Sheet 範本 CSV ===================== */
  function downloadTemplateCsv() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const csvContent = "\uFEFF" + [
      "活動名稱,日期,時間,地點,分類,總名額,已報名,海報連結,報名連結,簡介,顯示,英文活動名稱,英文地點,英文簡介",
      `"長者智能手機實用班（兩場教學）","${y}-${m}-10 10:00-11:30 初階班\n${y}-${m}-12 14:30-16:00 進階班","",示範活動室 A,工作坊,24,18,https://example.com/poster-1,https://example.com/form-1,一張海報寫兩場唔同時間示範。,是,"Senior Smartphone Workshop","Demo Room A","Two sessions in one poster."`,
      `社區健康茶聚暨免費量血壓,${y}-${m}-13,14:30 - 16:00,示範社區客廳,社區活動,,,https://example.com/poster-2,https://example.com/form-2,費用全免、不設名額上限。,是,"Community Health Tea & BP Check","Demo Living Room","Free walk-in session."`,
      `"晨運舒展太極養生班","${y}-${m}-15, ${y}-${m}-18, ${y}-${m}-22",09:00 - 10:00,示範平台廣場,健康生活,20,17,,https://example.com/form-3,多日同時間示範：逗號隔開日期即可。,是,"Morning Tai Chi Class","Demo Podium Square","Multi-date activity demo."`,
      `週末社區同樂日及市集,${y}-${m}-22 ~ ${y}-${m}-23,11:00 - 16:00,示範社區廣場,社區活動,80,45,https://example.com/poster-4,https://example.com/form-4,連續兩日活動示範。,是,"Weekend Community Fun Fair","Demo Plaza","2-day community fair."`
    ].join("\r\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "活動後台範本.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }

  /* ===================== 時鐘與日期格式化 ===================== */
  function tickClock() {
    const now = new Date();
    const lang = getLang();
    $("clock-time").textContent = new Intl.DateTimeFormat("zh-HK", {
      timeZone: "Asia/Hong_Kong",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).format(now);

    const zhParts = new Intl.DateTimeFormat("zh-HK", {
      timeZone: "Asia/Hong_Kong",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      weekday: "short"
    }).formatToParts(now);
    const gp = (parts, t) => (parts.find((p) => p.type === t) || {}).value || "";
    const zhDate = `${gp(zhParts, "year").replace(/\D/g, "")}年${gp(zhParts, "month").replace(/\D/g, "")}月${gp(zhParts, "day").replace(/\D/g, "")}日 · ${gp(zhParts, "weekday")}`;
    const enDate = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Hong_Kong",
      weekday: "short",
      day: "numeric",
      month: "short"
    }).format(now);

    const baseDate = lang === "en" ? enDate : (lang === "bi" ? `${zhDate} | ${enDate}` : zhDate);
    const todayHoliday = window.HKHolidays ? window.HKHolidays.getHoliday(getTodayIso()) : null;
    if (todayHoliday) {
      const hLabel = lang === "en"
        ? todayHoliday.en
        : (lang === "bi" ? `${todayHoliday.zh} / ${todayHoliday.en}` : todayHoliday.zh);
      $("clock-date").innerHTML = `${escapeHtml(baseDate)} <span class="clock-holiday-pill">🔴 ${escapeHtml(hLabel)}</span>`;
    } else {
      $("clock-date").textContent = baseDate;
    }
  }

  function getTodayIso() {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Hong_Kong",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(new Date());
    const gp = (t) => (parts.find((p) => p.type === t) || {}).value || "";
    return `${gp("year")}-${gp("month")}-${gp("day")}`;
  }

  function formatShortDate(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    const wd = ["日", "一", "二", "三", "四", "五", "六"][new Date(y, m - 1, d).getDay()];
    return `${m}月${d}日 週${wd}`;
  }

  function formatShortDateEn(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    const wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][new Date(y, m - 1, d).getDay()];
    return `${m}/${d} ${wd}`;
  }

  function formatCompactMd(iso) {
    const [, m, d] = iso.split("-").map(Number);
    return `${m}/${d}`;
  }

  function formatCompactMdWithWd(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    const wd = ["日", "一", "二", "三", "四", "五", "六"][new Date(y, m - 1, d).getDay()];
    return `${m}/${d}(${wd})`;
  }

  function formatCompactMdWithWdEn(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    const wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][new Date(y, m - 1, d).getDay()];
    return `${m}/${d}(${wd})`;
  }

  function formatCountdown(iso) {
    const today = new Date(`${getTodayIso()}T00:00:00`);
    const target = new Date(`${iso}T00:00:00`);
    const diff = Math.round((target - today) / 86400000);
    if (diff === 0) return { text: pickText("🔥 今日舉行", "Today"), isToday: true };
    if (diff === 1) return { text: pickText("明日舉行", "Tomorrow"), isToday: false };
    if (diff > 1) return { text: pickText(`尚餘 ${diff} 天`, `In ${diff}d`), isToday: false };
    return { text: pickText("已結束", "Ended"), isToday: false };
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ===================== 設定視窗與互動綁定 ===================== */
  function openSettings() {
    $("input-api-url").value = state.settings.apiUrl || "";
    $("input-sheet-url").value = state.settings.googleSheetUrl || "";
    $("input-display-scale").value = state.settings.displayScale || "large";
    $("input-board-title").value = state.settings.boardTitle || "";
    $("input-demo-status").value = state.settings.demoStatusText || "";
    $("input-weather-district").value = state.settings.weatherDistrict || "屯門";
    $("input-per-page").value = String(state.settings.perPage);
    $("input-rotate-sec").value = String(state.settings.rotateSec);
    $("input-autorotate").checked = state.settings.autoRotate;
    $("input-show-past").checked = state.settings.showPastEvents;
    $("input-announcements").value = state.settings.announcements.join("\n");
    $("settings-modal").classList.remove("hidden");
  }

  function closeSettings() {
    $("settings-modal").classList.add("hidden");
  }

  async function handleBoardUnlock(e) {
    e.preventDefault();
    const pin = ($("board-pin-input").value || "").trim();
    const remember = $("board-pin-remember").checked;
    const errEl = $("board-pin-error");
    errEl.classList.add("hidden");
    if (!pin) return;

    const btn = $("btn-board-unlock");
    btn.disabled = true;
    btn.textContent = "驗證中…";
    try {
      const resp = await fetchBoardDataFromApi(pin);
      if (!resp.ok) {
        errEl.textContent = resp.message || "存取碼不正確";
        errEl.classList.remove("hidden");
        return;
      }
      setSavedBoardPin(pin, remember);
      $("board-pin-input").value = "";
      await syncEvents();
      await syncBusEta();
    } catch (err) {
      errEl.textContent = `連線失敗：${err.message || err}`;
      errEl.classList.remove("hidden");
    } finally {
      btn.disabled = false;
      btn.textContent = "🔓 解鎖開啟活動看板";
    }
  }

  function applyLanguageRender() {
    updateStaticChromeLang();
    tickClock();
    renderBoardHeaderTitle();
    setModePill(state.lastMode.isLive, state.lastMode.zh, state.lastMode.en);
    renderLiveStatus();
    renderBusPanel();
    if (state.weatherSummary) renderWeather(state.weatherSummary);
    renderEventsPage();
    renderTicker();
  }

  function bindEvents() {
    $("btn-lang-toggle").addEventListener("click", () => {
      const order = ["bi", "zh", "en"];
      const idx = order.indexOf(getLang());
      state.settings.lang = order[(idx + 1) % order.length];
      saveSettings();
      applyLanguageRender();
    });
    $("board-pin-form").addEventListener("submit", handleBoardUnlock);
    $("btn-board-disconnect").addEventListener("click", () => {
      state.settings.apiUrl = "";
      setSavedBoardPin("", false);
      saveSettings();
      syncEvents();
      syncBusEta();
    });
    $("btn-lock-board").addEventListener("click", () => {
      setSavedBoardPin("", false);
      showPinGate("已手動鎖定看板，請重新輸入存取碼");
    });

    $("btn-prev-page").addEventListener("click", () => goToPage(state.currentPage - 1));
    $("btn-next-page").addEventListener("click", () => goToPage(state.currentPage + 1));
    $("bus-panel").addEventListener("click", syncBusEta);

    $("btn-refresh").addEventListener("click", () => {
      syncEvents();
      syncWeather();
      syncBusEta();
    });

    $("btn-fullscreen").addEventListener("click", () => {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
      else document.exitFullscreen?.().catch(() => {});
    });

    $("btn-settings").addEventListener("click", openSettings);
    $("btn-close-settings").addEventListener("click", closeSettings);
    $("btn-download-template").addEventListener("click", downloadTemplateCsv);

    $("btn-save-settings").addEventListener("click", () => {
      const rawApi = $("input-api-url").value.trim();
      const apiChanged = rawApi !== (state.settings.apiUrl || "");
      state.settings.apiUrl = rawApi;
      if (apiChanged) setSavedBoardPin("", false);
      state.settings.googleSheetUrl = $("input-sheet-url").value.trim();
      state.settings.displayScale = ["normal", "large", "xlarge"].includes($("input-display-scale").value)
        ? $("input-display-scale").value
        : "large";
      state.settings.boardTitle = $("input-board-title").value.trim() || "社區資訊看板（示範版）";
      state.settings.demoStatusText = $("input-demo-status").value.trim();
      state.settings.weatherDistrict = $("input-weather-district").value.trim() || "屯門";
      state.settings.perPage = Number($("input-per-page").value) === 4 ? 4 : 3;
      state.settings.rotateSec = Math.max(5, Number($("input-rotate-sec").value) || 20);
      state.settings.autoRotate = $("input-autorotate").checked;
      state.settings.showPastEvents = $("input-show-past").checked;
      state.settings.announcements = $("input-announcements").value.split("\n").map((s) => s.trim()).filter(Boolean);
      state.currentPage = 0;
      saveSettings();
      closeSettings();
      syncEvents();
      syncWeather();
      syncBusEta();
    });

    $("btn-reset-settings").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      for (const k of LEGACY_KEYS) localStorage.removeItem(k);
      setSavedBoardPin("", false);
      state.settings = loadSettings();
      state.settings.apiUrl = "";
      state.settings.googleSheetUrl = "";
      openSettings();
    });

    $("settings-modal").addEventListener("click", (e) => {
      if (e.target === $("settings-modal")) closeSettings();
    });

    window.addEventListener("keydown", (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || state.isLocked) return;
      const open = !$("settings-modal").classList.contains("hidden");
      if (e.key === "Escape" && open) return closeSettings();
      if (open) return;
      if (e.key === "ArrowRight") goToPage(state.currentPage + 1);
      else if (e.key === "ArrowLeft") goToPage(state.currentPage - 1);
      else if (e.key.toLowerCase() === "l") $("btn-lang-toggle").click();
      else if (e.key.toLowerCase() === "s") openSettings();
      else if (e.key.toLowerCase() === "r") {
        syncEvents();
        syncWeather();
        syncBusEta();
      } else if (e.key.toLowerCase() === "f") $("btn-fullscreen").click();
    });
  }

  function init() {
    applyDisplayScale();
    updateStaticChromeLang();
    tickClock();
    setInterval(tickClock, 1000);
    bindEvents();
    syncEvents();
    syncWeather();
    syncBusEta();

    setInterval(syncEvents, (DEFAULT_CFG.syncIntervalSec || 20) * 1000);
    setInterval(syncWeather, (DEFAULT_CFG.weatherRefreshMin || 10) * 60 * 1000);
    setInterval(syncBusEta, (DEFAULT_CFG.busRefreshSec || 20) * 1000);
  }

  init();
})();
