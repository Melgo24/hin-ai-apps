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
    const makeEvt = (title, rawDate, rawTime, location, category, cap, reg, posterUrl, url, description) => {
      const { dates, sessions } = L.parseEventSessions(rawDate, rawTime);
      return {
        title,
        date: dates[0],
        dates,
        sessions,
        time: rawTime || (sessions[0] && sessions[0].time) || "待定",
        location,
        category,
        hasQuota: cap !== null,
        capacity: cap,
        registered: reg || 0,
        remainingOverride: null,
        posterUrl,
        url,
        description
      };
    };

    return [
      makeEvt(
        "長者智能手機實用班（掃碼・防騙）",
        `${day(baseD + 1)} 10:00-11:30 初階班\n${day(baseD + 3)} 14:30-16:00 進階班`,
        "",
        "示範活動室 A",
        "工作坊",
        24,
        18,
        "https://example.com/poster-phone",
        "https://example.com/reg-phone",
        "一張海報包兩場教學：教用手機掃 QR Code、即時通訊聯絡家人及辨識騙案。"
      ),
      makeEvt(
        "社區健康茶聚暨免費量血壓",
        day(baseD + 4),
        "14:30 - 16:00",
        "示範社區客廳",
        "社區活動",
        null,
        0,
        "https://example.com/poster-tea",
        "https://example.com/reg-tea",
        "費用全免、不設名額上限，歡迎長者及鄰里結伴飲茶傾偈。"
      ),
      makeEvt(
        "晨運舒展太極養生班（共三堂）",
        `${day(baseD + 5)}, ${day(baseD + 8)}, ${day(baseD + 11)}`,
        "09:00 - 10:00",
        "示範平台廣場",
        "健康生活",
        20,
        17,
        "",
        "https://example.com/reg-taichi",
        "導師帶領溫和伸展舒緩筋骨，最後 3 個名額，請盡快掃碼登記。"
      ),
      makeEvt(
        "節日暖笠笠湯圓工作坊",
        day(baseD + 9),
        "15:00 - 17:00",
        "示範活動室 B",
        "工作坊",
        30,
        30,
        "https://example.com/poster-winter",
        "https://example.com/reg-tangyuan",
        "一齊製作節日小點心，此場次名額已滿，感謝街坊熱烈支持。"
      ),
      makeEvt(
        "週末社區同樂日及市集（一連兩日）",
        `${day(baseD + 10)} ~ ${day(baseD + 11)}`,
        "11:00 - 16:00",
        "示範社區廣場",
        "社區活動",
        80,
        45,
        "https://example.com/poster-fair",
        "https://example.com/reg-fair",
        "攤位遊戲、懷舊金曲點唱及節日紀念影相，一家大細齊齊玩！"
      )
    ];
  }

  function buildDemoBusData() {
    return [
      { operator: "KMB", route: "101", dest: "示範市中心（循環線）", etas: [{ mins: 4, hm: "10:04", text: "4分" }, { mins: 19, hm: "10:19", text: "19分" }], statusText: "" },
      { operator: "MTR", route: "K99", dest: "示範港鐵站", etas: [{ mins: null, hm: "", text: "即將開出" }, { mins: null, hm: "", text: "12分" }], statusText: "" },
      { operator: "MTR", route: "K99", dest: "示範海濱公園", etas: [{ mins: null, hm: "", text: "8分" }, { mins: null, hm: "", text: "22分" }], statusText: "" },
      { operator: "KMB", route: "202", dest: "示範商業區", etas: [{ mins: 11, hm: "10:11", text: "11分" }], statusText: "" },
      { operator: "KMB", route: "305", dest: "示範新市鎮（繁忙線）", etas: [], statusText: "暫無班次（早晚繁忙）" }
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
    busData: {
      terminus: [],
      updatedAt: ""
    },
    isLiveSheet: false,
    isLocked: false,
    isSyncing: false,
    liveBoardTitle: "",
    liveBusStopName: "",
    liveBoardStatus: { text: "", tone: "busy", updatedAt: "" }
  };

  function scrubRealTitleForDemo(t) {
    const s = String(t || "").trim();
    if (!s || /青發街/.test(s)) return DEFAULT_CFG.boardTitle || "社區資訊看板（示範版）";
    return s;
  }

  function loadSettings() {
    const params = new URLSearchParams(location.search);
    const urlApi = (params.get("api") || "").trim();
    const urlSheet = params.get("sheet") || "";
    const urlTitle = params.get("title") || "";
    const urlPerPage = Number(params.get("perPage") || 0);
    const urlScale = (params.get("scale") || "").trim();

    const base = {
      boardTitle: DEFAULT_CFG.boardTitle || "社區資訊看板（示範版）",
      apiUrl: DEFAULT_CFG.appsScriptUrl || "",
      googleSheetUrl: DEFAULT_CFG.googleSheetUrl || "",
      weatherDistrict: DEFAULT_CFG.weatherDistrict || "屯門",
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
        Object.assign(base, {
          boardTitle: scrubRealTitleForDemo(p.boardTitle || base.boardTitle),
          apiUrl: typeof p.apiUrl === "string" ? p.apiUrl.trim() : base.apiUrl,
          googleSheetUrl: typeof p.googleSheetUrl === "string" ? p.googleSheetUrl : base.googleSheetUrl,
          weatherDistrict: p.weatherDistrict || base.weatherDistrict,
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
              ? p.announcements.map((a) => String(a || "").replace(/青發街/g, "社區"))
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
    if (urlPerPage === 3 || urlPerPage === 4) base.perPage = urlPerPage;
    if (["normal", "large", "xlarge"].includes(urlScale)) base.displayScale = urlScale;
    return base;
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
      const [rhrRes, fndRes, warnRes] = await Promise.all([
        fetch("https://data.weather.gov.hk/weatherAPI/opendata/weather.php?dataType=rhrread&lang=tc"),
        fetch("https://data.weather.gov.hk/weatherAPI/opendata/weather.php?dataType=fnd&lang=tc"),
        fetch("https://data.weather.gov.hk/weatherAPI/opendata/weather.php?dataType=warnsum&lang=tc")
      ]);
      const [rhr, fnd, warn] = await Promise.all([rhrRes.json(), fndRes.json(), warnRes.json()]);
      const summary = L.extractWeatherSummary(rhr, fnd, warn, state.settings.weatherDistrict);
      renderWeather(summary);
    } catch (err) {
      console.error("HKO weather sync failed:", err);
      if ($("weather-desc").textContent.includes("載入")) {
        $("weather-desc").textContent = "天氣資料稍後自動重試";
      }
    }
  }

  function renderWeather(summary) {
    $("weather-icon").innerHTML = getWeatherSvg(summary.iconCode);
    $("weather-temp").textContent = summary.temp;
    $("weather-district").textContent = `📍 ${summary.place}`;
    $("weather-desc").textContent = summary.desc;
    $("weather-humidity").textContent = summary.humidity;

    const warnEl = $("weather-warning");
    if (summary.warnings.length) {
      warnEl.textContent = `⚠️ ${summary.warnings.join(" · ")}`;
      warnEl.classList.remove("hidden");
    } else {
      warnEl.classList.add("hidden");
    }

    if (summary.forecast.length) {
      $("weather-forecast-strip").innerHTML = summary.forecast
        .map(
          (d) => `
          <div class="fc-day" title="${escapeHtml(d.weather)}">
            <div class="fc-day-head">
              <span class="fc-label">${escapeHtml(d.dayLabel)}</span>
              ${d.dateLabel ? `<span class="fc-date">${escapeHtml(d.dateLabel)}</span>` : ""}
            </div>
            <span class="fc-ico">${getWeatherSvg(d.icon)}</span>
            <span class="fc-temp">${escapeHtml(d.min)}–${escapeHtml(d.max)}°</span>
          </div>`
        )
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
        const parsed = L.extractKmbRouteEta(json.data || [], item.route, nowMs, item.fallbackNote, "即將開出");
        if (!parsed.dest) parsed.dest = item.fallbackDest;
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
              results.push(L.extractMtrK51Eta(mtrJson, s.stopId, s.dest));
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
      $("bus-updated-at").textContent = "稍後自動重試";
    }
  }

  function renderBusRowsHtml(list) {
    if (!list.length) {
      return `<div class="bus-loading">暫未讀取到實時班次，稍後自動更新…</div>`;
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
                return `<span class="${cls}">${escapeHtml(e.text)}${hm}</span>`;
              })
              .join("")
          : `<span class="eta-empty">${escapeHtml(item.statusText || "暫無班次")}</span>`;

        return `
          <div class="bus-row">
            <div class="bus-row-left">
              <span class="${badgeCls}">${escapeHtml(item.route)}</span>
              <span class="bus-dest">往 ${escapeHtml(item.dest || "—")}</span>
            </div>
            <div class="bus-etas">${etasHtml}</div>
          </div>`;
      })
      .join("");
  }

  function renderBusPanel() {
    const isApiMode = Boolean(state.settings.apiUrl && APPS_SCRIPT_URL_RE.test(state.settings.apiUrl));
    const stationName = isApiMode
      ? (state.liveBusStopName || "實時巴士總站")
      : (L.normalizeGoogleSheetCsvUrl(state.settings.googleSheetUrl) ? "實時巴士總站" : (DEFAULT_CFG.demoBusStopName || "示範巴士總站"));

    $("bus-station-name").textContent = `🏠 ${stationName}`;
    $("bus-station-sub").textContent = isApiMode || L.normalizeGoogleSheetCsvUrl(state.settings.googleSheetUrl)
      ? "九巴・港鐵巴士實時班次"
      : "示範班次預覽";

    $("bus-updated-at").textContent = state.busData.updatedAt
      ? `實時 ${state.busData.updatedAt}`
      : "實時更新中…";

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
    const statusObj = isApiMode
      ? state.liveBoardStatus
      : { text: state.settings.demoStatusText || "", tone: "busy", updatedAt: "" };

    const txt = String((statusObj && statusObj.text) || "").trim();
    if (!txt) {
      banner.classList.add("hidden");
      return;
    }

    const tone = ["busy", "alert", "open", "info"].includes(statusObj.tone) ? statusObj.tone : "busy";
    banner.classList.remove("hidden", "is-busy", "is-alert", "is-open", "is-info");
    banner.classList.add(`is-${tone}`);

    const badgeLabels = {
      busy: "🟠 即時狀態",
      alert: "🔴 特別通知",
      open: "🟢 中心開放",
      info: "🔵 活動進行"
    };
    $("live-status-badge").textContent = badgeLabels[tone] || "📢 即時狀態";
    $("live-status-text").textContent = txt;
    $("live-status-time").textContent = statusObj.updatedAt ? `更新：${statusObj.updatedAt}` : "";
    $("live-status-time").classList.toggle("hidden", !statusObj.updatedAt);
  }

  function showPinGate(errorMsg) {
    state.isLocked = true;
    $("board-shell").classList.add("hidden");
    $("board-pin-gate").classList.remove("hidden");
    $("btn-lock-board").classList.add("hidden");
    document.title = "發發發・活動資訊看板";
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
        setModePill(false, "正在同步後台總表…");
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
          state.liveBoardTitle = cfg.boardTitle || "青發街簡約公屋活動公佈欄";
          state.liveBusStopName = cfg.busStopName || "青發街簡約公屋總站";
          state.liveBoardStatus = cfg.boardStatus || { text: "", tone: "busy", updatedAt: "" };

          $("board-title").textContent = state.liveBoardTitle;
          document.title = state.liveBoardTitle;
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
          setModePill(true, `已密碼保護同步 · ${hm}`);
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
            setModePill(fallback.keptLive, "暫時連線異常（保留上次資料，20秒後重試）");
          }
        }
        return;
      }

      // 非 API 模式：檢查有否備援 CSV，否則進入假名示範模式
      hidePinGate();
      const csvUrl = L.normalizeGoogleSheetCsvUrl(state.settings.googleSheetUrl);
      $("board-title").textContent = state.settings.boardTitle;
      document.title = state.settings.boardTitle;
      renderLiveStatus();

      if (!csvUrl) {
        state.allEvents = buildDemoEvents();
        state.isLiveSheet = false;
        setModePill(false, "示範模式（按 ⚙️ 貼上後台連線或試算表）");
        onEventsReady();
        renderBusPanel();
        return;
      }

      setModePill(false, "正在同步 Google Sheet…");
      try {
        const sep = csvUrl.includes("?") ? "&" : "?";
        const res = await fetch(`${csvUrl}${sep}_t=${Date.now()}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const text = await res.text();
        const parsed = L.mapRowsToEvents(L.parseCsv(text));
        if (!parsed.length) throw new Error("試算表內未搵到有效活動資料");

        state.allEvents = parsed;
        state.isLiveSheet = true;
        const hm = new Intl.DateTimeFormat("zh-HK", {
          timeZone: "Asia/Hong_Kong",
          hour: "2-digit",
          minute: "2-digit",
          hourCycle: "h23"
        }).format(new Date());
        setModePill(true, `已同步試算表 · ${hm}`);
        onEventsReady();
        renderBusPanel();
      } catch (err) {
        console.error("Google Sheet sync error:", err);
        const fallback = L.resolveSyncFailureEvents(state.allEvents, state.isLiveSheet, buildDemoEvents());
        state.allEvents = fallback.events;
        state.isLiveSheet = fallback.keptLive;
        if (fallback.keptLive) {
          setModePill(true, "試算表稍後重試（保留上次資料）");
        } else {
          setModePill(false, "未能讀取試算表（請確認已公開或發佈 CSV）");
          onEventsReady();
        }
      }
    } finally {
      state.isSyncing = false;
    }
  }

  function setModePill(isLive, text) {
    const pill = $("data-mode-pill");
    pill.classList.toggle("is-live", isLive);
    pill.classList.toggle("is-demo", !isLive);
    $("data-mode-text").textContent = text;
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
      return `<span class="badge-quota is-full">已額滿</span>`;
    }
    if (rem <= Math.max(3, Math.floor(total * 0.25))) {
      return `<span class="badge-quota is-low">最後 ${rem} 位</span>`;
    }
    return `<span class="badge-quota is-open">尚餘 ${rem} / ${total} 位</span>`;
  }

  function renderEventsPage() {
    const { items, page, totalPages } = L.paginateEvents(
      state.displayEvents,
      state.currentPage,
      state.settings.perPage
    );
    state.currentPage = page;

    $("list-count-badge").textContent = `共 ${state.displayEvents.length} 項`;
    $("list-page-text").textContent = `第 ${page + 1} / ${totalPages} 頁`;

    const todayIso = getTodayIso();
    const container = $("events-list");
    if (!items.length) {
      container.innerHTML = `<div class="events-empty">暫時未有即將舉行嘅活動資料</div>`;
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

          let dateBadgeText = formatShortDate(nextDate);
          let multiCountBadge = "";
          if (sessions.length === 1 && sessions[0].endDate) {
            dateBadgeText = `${formatShortDate(sessions[0].date)} – ${formatCompactMd(sessions[0].endDate)}`;
          } else if (sessions.length > 1) {
            multiCountBadge = `<span class="badge-multi">共 ${sessions.length} 場</span>`;
          }

          let scheduleHtml = "";
          if (sessions.length > 1) {
            const visible = sessions.slice(0, 4);
            const extraCount = sessions.length - visible.length;
            const chips = visible
              .map((s) => {
                const isPastSess = (s.endDate || s.date) < todayIso;
                const md = s.endDate
                  ? `${formatCompactMd(s.date)}–${formatCompactMd(s.endDate)}`
                  : formatCompactMdWithWd(s.date);
                const noteTxt = s.note ? ` ${s.note}` : "";
                return `<span class="session-chip ${isPastSess ? "is-past" : ""}"><strong>${escapeHtml(md)}</strong> ${escapeHtml(s.time)}${escapeHtml(noteTxt)}</span>`;
              })
              .join("");
            const moreChip = extraCount > 0 ? `<span class="session-chip is-more">+${extraCount} 場</span>` : "";
            scheduleHtml = `
              <div class="row-sessions">${chips}${moreChip}</div>
              <div class="row-meta-line">
                <span class="meta-item">📍 ${escapeHtml(ev.location)}</span>
              </div>`;
          } else {
            const noteStr = sessions[0].note ? `（${sessions[0].note}）` : "";
            scheduleHtml = `
              <div class="row-meta-line">
                <span class="meta-item">⏰ ${escapeHtml(sessions[0].time)}${escapeHtml(noteStr)}</span>
                <span class="meta-item">📍 ${escapeHtml(ev.location)}</span>
              </div>`;
          }

          const safePosterUrl = /^https?:\/\//i.test(String(ev.posterUrl || "").trim())
            ? escapeHtml(String(ev.posterUrl).trim())
            : "";
          const posterQrHtml = safePosterUrl
            ? `
              <div class="qr-tile qr-poster">
                <a class="qr-svg-wrap qr-svg-link" href="${safePosterUrl}" target="_blank" rel="noopener noreferrer" aria-label="開啟活動海報">${buildQrSvg(ev.posterUrl)}</a>
                <a class="qr-label qr-link-btn" href="${safePosterUrl}" target="_blank" rel="noopener noreferrer">📄 開啟海報 ↗</a>
              </div>`
            : "";

          const safeRegUrl = /^https?:\/\//i.test(String(ev.url || "").trim())
            ? escapeHtml(String(ev.url).trim())
            : "";
          const regQrHtml = safeRegUrl
            ? `
              <div class="qr-tile qr-register">
                <a class="qr-svg-wrap qr-svg-link" href="${safeRegUrl}" target="_blank" rel="noopener noreferrer" aria-label="前往立即報名">${buildQrSvg(ev.url)}</a>
                <a class="qr-label qr-link-btn" href="${safeRegUrl}" target="_blank" rel="noopener noreferrer">📝 立即報名 ↗</a>
              </div>`
            : "";

          const descHtml = !isMultiSession && ev.description
            ? `<div class="row-desc">${escapeHtml(ev.description)}</div>`
            : "";

          return `
            <article class="event-row ${catCls}">
              <div class="row-info">
                <div class="row-badges">
                  <span class="badge-date">${escapeHtml(dateBadgeText)}</span>
                  <span class="badge-countdown ${isToday ? "is-today" : ""}">${escapeHtml(cd.text)}</span>
                  ${multiCountBadge}
                  <span class="badge-cat">${escapeHtml(ev.category)}</span>
                  ${renderQuotaBadge(ev)}
                </div>
                <h3 class="row-title" title="${escapeHtml(ev.title)}">${escapeHtml(ev.title)}</h3>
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
    const msgs = state.settings.announcements.map((s) => s.trim()).filter(Boolean);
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
      "活動名稱,日期,時間,地點,分類,總名額,已報名,海報連結,報名連結,簡介,顯示",
      `"長者智能手機實用班（兩場教學）","${y}-${m}-10 10:00-11:30 初階班\n${y}-${m}-12 14:30-16:00 進階班","",示範活動室 A,工作坊,24,18,https://example.com/poster-1,https://example.com/form-1,一張海報寫兩場唔同時間示範。,是`,
      `社區健康茶聚暨免費量血壓,${y}-${m}-13,14:30 - 16:00,示範社區客廳,社區活動,,,https://example.com/poster-2,https://example.com/form-2,費用全免、不設名額上限。,是`,
      `"晨運舒展太極養生班","${y}-${m}-15, ${y}-${m}-18, ${y}-${m}-22",09:00 - 10:00,示範平台廣場,健康生活,20,17,,https://example.com/form-3,多日同時間示範：逗號隔開日期即可。,是`,
      `週末社區同樂日及市集,${y}-${m}-22 ~ ${y}-${m}-23,11:00 - 16:00,示範社區廣場,社區活動,80,45,https://example.com/poster-4,https://example.com/form-4,連續兩日活動示範。,是`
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
    $("clock-time").textContent = new Intl.DateTimeFormat("zh-HK", {
      timeZone: "Asia/Hong_Kong",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).format(now);

    const parts = new Intl.DateTimeFormat("zh-HK", {
      timeZone: "Asia/Hong_Kong",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      weekday: "short"
    }).formatToParts(now);
    const gp = (t) => (parts.find((p) => p.type === t) || {}).value || "";
    $("clock-date").textContent = `${gp("year").replace(/\D/g, "")}年${gp("month").replace(/\D/g, "")}月${gp("day").replace(/\D/g, "")}日 · ${gp("weekday")}`;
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

  function formatCompactMd(iso) {
    const [, m, d] = iso.split("-").map(Number);
    return `${m}/${d}`;
  }

  function formatCompactMdWithWd(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    const wd = ["日", "一", "二", "三", "四", "五", "六"][new Date(y, m - 1, d).getDay()];
    return `${m}/${d}(${wd})`;
  }

  function formatCountdown(iso) {
    const today = new Date(`${getTodayIso()}T00:00:00`);
    const target = new Date(`${iso}T00:00:00`);
    const diff = Math.round((target - today) / 86400000);
    if (diff === 0) return { text: "🔥 今日舉行", isToday: true };
    if (diff === 1) return { text: "明日舉行", isToday: false };
    if (diff > 1) return { text: `尚餘 ${diff} 天`, isToday: false };
    return { text: "已結束", isToday: false };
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

  function bindEvents() {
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
