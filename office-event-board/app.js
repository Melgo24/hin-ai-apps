(() => {
  "use strict";

  const STORAGE_KEY = "office_event_board_settings_v4";
  const LEGACY_KEYS = ["office_event_board_settings_v3", "office_event_board_settings_v2", "office_event_board_settings_v1"];
  const DEFAULT_CFG = window.OFFICE_BOARD_CONFIG || {};
  const L = window.BoardLogic;
  const $ = (id) => document.getElementById(id);

  // 內置社區示範活動（一張海報一行，支援單日或多日多時段示範）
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
        "地下多用途活動室",
        "工作坊",
        24,
        18,
        "https://hin-office-events.netlify.app/#poster-phone",
        "https://forms.gle/demo-senior-phone",
        "一張海報包兩場教學：教用手機掃 QR Code、WhatsApp 聯絡家人及辨識騙案。"
      ),
      makeEvt(
        "街坊健康茶聚暨免費量血壓",
        day(baseD + 4),
        "14:30 - 16:00",
        "社區客廳休閒區",
        "社區活動",
        null,
        0,
        "https://hin-office-events.netlify.app/#poster-tea",
        "https://forms.gle/demo-tea-gathering",
        "費用全免、不設名額上限，歡迎長者及鄰里結伴飲茶傾偈。"
      ),
      makeEvt(
        "晨運舒展太極養生班（共三堂）",
        `${day(baseD + 5)}, ${day(baseD + 8)}, ${day(baseD + 11)}`,
        "09:00 - 10:00",
        "平台花園有蓋廣場",
        "健康生活",
        20,
        17,
        "",
        "https://forms.gle/demo-taichi",
        "導師帶領溫和伸展舒緩筋骨，最後 3 個名額，請盡快掃碼登記。"
      ),
      makeEvt(
        "冬至暖笠笠湯圓工作坊",
        day(baseD + 9),
        "15:00 - 17:00",
        "地下活動室 A",
        "工作坊",
        30,
        30,
        "https://hin-office-events.netlify.app/#poster-winter",
        "https://forms.gle/demo-tangyuan",
        "一齊搓湯圓過冬至，此場次名額已滿，感謝街坊熱烈支持。"
      ),
      makeEvt(
        "聖誕社區同樂日及市集（一連兩日）",
        `${day(baseD + 10)} ~ ${day(baseD + 11)}`,
        "11:00 - 16:00",
        "青發街廣場及活動室",
        "社區活動",
        80,
        45,
        "https://hin-office-events.netlify.app/#poster-xmas",
        "https://forms.gle/demo-xmas-fair",
        "攤位遊戲、懷舊金曲點唱及節日紀念影相，一家大細齊齊玩！"
      )
    ];
  }

  const state = {
    settings: loadSettings(),
    allEvents: [],
    displayEvents: [],
    currentPage: 0,
    rotateTimer: null,
    busData: {
      terminus: [],
      nearby: [],
      updatedAt: ""
    },
    isLiveSheet: false
  };

  function loadSettings() {
    const params = new URLSearchParams(location.search);
    const urlSheet = params.get("sheet") || "";
    const urlTitle = params.get("title") || "";
    const urlBus = params.get("bus") || "";
    const urlPerPage = Number(params.get("perPage") || 0);

    const base = {
      boardTitle: DEFAULT_CFG.boardTitle || "青發街簡約公屋活動資訊看板",
      googleSheetUrl: DEFAULT_CFG.googleSheetUrl || "",
      weatherDistrict: DEFAULT_CFG.weatherDistrict || "屯門",
      perPage: Number(DEFAULT_CFG.perPage) || 3,
      rotateSec: Math.round((DEFAULT_CFG.rotateIntervalMs || 12000) / 1000),
      showNearbyBus: Boolean(DEFAULT_CFG.showNearbyBus),
      showPastEvents: Boolean(DEFAULT_CFG.showPastEvents),
      autoRotate: true,
      announcements: Array.isArray(DEFAULT_CFG.announcements) ? [...DEFAULT_CFG.announcements] : []
    };

    try {
      const currentRaw = localStorage.getItem(STORAGE_KEY);
      if (currentRaw) {
        const p = JSON.parse(currentRaw);
        Object.assign(base, {
          boardTitle: p.boardTitle || base.boardTitle,
          googleSheetUrl: typeof p.googleSheetUrl === "string" ? p.googleSheetUrl : base.googleSheetUrl,
          weatherDistrict: p.weatherDistrict || base.weatherDistrict,
          perPage: Number(p.perPage) === 4 ? 4 : base.perPage,
          rotateSec: Number(p.rotateSec) || base.rotateSec,
          showNearbyBus: typeof p.showNearbyBus === "boolean" ? p.showNearbyBus : base.showNearbyBus,
          showPastEvents: typeof p.showPastEvents === "boolean" ? p.showPastEvents : base.showPastEvents,
          autoRotate: typeof p.autoRotate === "boolean" ? p.autoRotate : true,
          announcements: Array.isArray(p.announcements) ? p.announcements : base.announcements
        });
      } else {
        // 舊版設定平滑遷移（保留試算表連結與標題，同時預設啟用巴士一頁過顯示）
        for (const k of LEGACY_KEYS) {
          const legacyRaw = localStorage.getItem(k);
          if (!legacyRaw) continue;
          const p = JSON.parse(legacyRaw);
          Object.assign(base, {
            boardTitle: p.boardTitle || base.boardTitle,
            googleSheetUrl: typeof p.googleSheetUrl === "string" ? p.googleSheetUrl : base.googleSheetUrl,
            weatherDistrict: p.weatherDistrict || base.weatherDistrict,
            perPage: Number(p.perPage) === 4 ? 4 : base.perPage,
            rotateSec: Number(p.rotateSec) || base.rotateSec,
            showPastEvents: typeof p.showPastEvents === "boolean" ? p.showPastEvents : base.showPastEvents,
            autoRotate: typeof p.autoRotate === "boolean" ? p.autoRotate : true,
            announcements: Array.isArray(p.announcements) ? p.announcements : base.announcements
          });
          break;
        }
      }
    } catch {
      // ignore storage errors
    }

    if (urlSheet) {
      base.googleSheetUrl = urlSheet;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(base));
      } catch {}
      try {
        window.history.replaceState({}, "", window.location.pathname);
      } catch {}
    }
    if (urlTitle) base.boardTitle = urlTitle;
    if (base.boardTitle === "青發街活動資訊看板") base.boardTitle = "青發街簡約公屋活動資訊看板";
    if (urlBus === "all") base.showNearbyBus = true;
    if (urlBus === "terminus") base.showNearbyBus = false;
    if (urlPerPage === 3 || urlPerPage === 4) base.perPage = urlPerPage;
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

  /* ===================== 實時巴士到站（全頁一頁過，零輪播） ===================== */
  async function syncBusEta() {
    const cfg = DEFAULT_CFG.busStops;
    if (!cfg) return;
    const nowMs = Date.now();

    try {
      // 1. 青發街簡約公屋站：九巴（253 / 52P / 261X）＋ 港鐵巴士 K51（K51-D055 / K51-U205）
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
      // 按街坊最常用全日線排序：253 -> K51 (往富泰/屯門站) -> K51 (往大欖) -> 52P -> 261X
      const route253 = kmbList.filter((x) => x.route === "253");
      const otherKmb = kmbList.filter((x) => x.route !== "253");
      state.busData.terminus = [...route253, ...k51List, ...otherKmb];

      // 2. 可選擴充：出面青山公路「愛琴灣」（九巴 52X / 53 / 61M / 252）
      if (state.settings.showNearbyBus) {
        const nearbyResults = [];
        try {
          const kmbNearRes = await fetch(`https://data.etabus.gov.hk/v1/transport/kmb/stop-eta/${cfg.nearbyKmbStopId}`);
          if (kmbNearRes.ok) {
            const kmbNearJson = await kmbNearRes.json();
            const rows = kmbNearJson.data || [];
            for (const rCfg of cfg.nearbyKmbRoutes) {
              const routeName = typeof rCfg === "string" ? rCfg : rCfg.route;
              const fallbackDest = typeof rCfg === "string" ? "" : rCfg.fallbackDest;
              const parsed = L.extractKmbRouteEta(rows, routeName, nowMs, "", "即將到站");
              if (!parsed.dest) parsed.dest = fallbackDest;
              nearbyResults.push(parsed);
            }
          }
        } catch (e) {
          console.warn("Nearby KMB fetch skipped:", e);
        }
        state.busData.nearby = nearbyResults;
      } else {
        state.busData.nearby = [];
      }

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
    $("bus-updated-at").textContent = state.busData.updatedAt
      ? `實時 ${state.busData.updatedAt}`
      : "實時更新中…";

    $("bus-terminus-rows").innerHTML = renderBusRowsHtml(state.busData.terminus);

    const nearbySec = $("bus-nearby-section");
    if (state.settings.showNearbyBus) {
      nearbySec.classList.remove("hidden");
      $("bus-nearby-rows").innerHTML = renderBusRowsHtml(state.busData.nearby);
    } else {
      nearbySec.classList.add("hidden");
    }
  }

  /* ===================== Google Sheet 活動同步 ===================== */
  async function syncEvents() {
    $("board-title").textContent = state.settings.boardTitle;
    document.documentElement.style.setProperty("--per-page", String(state.settings.perPage));
    const csvUrl = L.normalizeGoogleSheetCsvUrl(state.settings.googleSheetUrl);

    if (!csvUrl) {
      state.allEvents = buildDemoEvents();
      state.isLiveSheet = false;
      setModePill(false, "示範模式（按 ⚙️ 貼上試算表連結）");
      onEventsReady();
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
      `"長者智能手機實用班（兩場教學）","${y}-${m}-10 10:00-11:30 初階班\n${y}-${m}-12 14:30-16:00 進階班","",地下多用途活動室,工作坊,24,18,https://drive.google.com/your-poster-1,https://forms.gle/your-form-1,一張海報寫兩場唔同時間示範。,是`,
      `街坊健康茶聚暨免費量血壓,${y}-${m}-13,14:30 - 16:00,社區客廳休閒區,社區活動,,,https://drive.google.com/your-poster-2,https://forms.gle/your-form-2,費用全免、不設名額上限。,是`,
      `"晨運舒展太極養生班","${y}-${m}-15, ${y}-${m}-18, ${y}-${m}-22",09:00 - 10:00,平台花園有蓋廣場,健康生活,20,17,,https://forms.gle/your-form-3,多日同時間示範：逗號隔開日期即可。,是`,
      `聖誕社區同樂日及市集,${y}-${m}-22 ~ ${y}-${m}-23,11:00 - 16:00,青發街廣場,社區活動,80,45,https://drive.google.com/your-poster-4,https://forms.gle/your-form-4,連續兩日活動示範。,是`
    ].join("\r\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "青發街活動後台範本.csv";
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
    $("input-sheet-url").value = state.settings.googleSheetUrl;
    $("input-board-title").value = state.settings.boardTitle;
    $("input-weather-district").value = state.settings.weatherDistrict;
    $("input-per-page").value = String(state.settings.perPage);
    $("input-rotate-sec").value = String(state.settings.rotateSec);
    $("input-show-nearby-bus").checked = state.settings.showNearbyBus;
    $("input-autorotate").checked = state.settings.autoRotate;
    $("input-show-past").checked = state.settings.showPastEvents;
    $("input-announcements").value = state.settings.announcements.join("\n");
    $("settings-modal").classList.remove("hidden");
  }

  function closeSettings() {
    $("settings-modal").classList.add("hidden");
  }

  function bindEvents() {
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
      state.settings.googleSheetUrl = $("input-sheet-url").value.trim();
      state.settings.boardTitle = $("input-board-title").value.trim() || "青發街簡約公屋活動資訊看板";
      state.settings.weatherDistrict = $("input-weather-district").value.trim() || "屯門";
      state.settings.perPage = Number($("input-per-page").value) === 4 ? 4 : 3;
      state.settings.rotateSec = Math.max(5, Number($("input-rotate-sec").value) || 12);
      state.settings.showNearbyBus = $("input-show-nearby-bus").checked;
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
      state.settings = loadSettings();
      state.settings.googleSheetUrl = "";
      openSettings();
    });

    $("settings-modal").addEventListener("click", (e) => {
      if (e.target === $("settings-modal")) closeSettings();
    });

    window.addEventListener("keydown", (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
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
    tickClock();
    setInterval(tickClock, 1000);
    bindEvents();
    syncEvents();
    syncWeather();
    syncBusEta();

    setInterval(syncEvents, (DEFAULT_CFG.syncIntervalMin || 2) * 60 * 1000);
    setInterval(syncWeather, (DEFAULT_CFG.weatherRefreshMin || 10) * 60 * 1000);
    setInterval(syncBusEta, (DEFAULT_CFG.busRefreshSec || 30) * 1000);
  }

  init();
})();
