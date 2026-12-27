(function () {
  "use strict";

  const CFG = window.ROOM_BOOKING_CONFIG || {};
  const Logic = window.BookingLogic;

  const STORAGE_SETTINGS = "tsingfat_room_booking_settings_v4";
  const STORAGE_LEGACY_SETTINGS = [
    "tsingfat_room_booking_settings_v3",
    "tsingfat_room_booking_settings_v2",
    "tsingfat_room_booking_settings_v1"
  ];
  const SESSION_PIN_KEY = "tsingfat_room_booking_session_pin_v1";
  const SESSION_DRAFT_KEY = "tsingfat_room_booking_draft_v1";
  const BOARD_STORAGE_KEY = "office_event_board_settings_v5";
  const STORAGE_DEMO_DATA = "room_booking_demo_v4";
  const STORAGE_DEMO_FEEDBACK = "room_booking_demo_feedback_v1";
  const STORAGE_DEMO_BOARD_STATUS = "room_booking_demo_board_status_v1";
  const WEEKDAYS_ZH = ["日", "一", "二", "三", "四", "五", "六"];
  const APPS_SCRIPT_URL_RE = /^https:\/\/script\.google\.com\/macros\/s\/[a-zA-Z0-9_-]+\/exec(\?.*)?$/i;

  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function todayIso() {
    return Logic.toIsoDate(new Date());
  }

  function addDays(iso, days) {
    const dt = Logic.parseIsoLocal(iso);
    dt.setDate(dt.getDate() + days);
    return Logic.toIsoDate(dt);
  }

  function buildTimeOptions() {
    const startH = Number(CFG.slotStartHour || 8);
    const endH = Number(CFG.slotEndHour || 22);
    const step = Number(CFG.slotStepMin || 30);
    const out = [];
    for (let m = startH * 60; m <= endH * 60 + 30; m += step) {
      if (m >= 24 * 60) break;
      out.push(Logic.formatMinutes(m));
    }
    return out;
  }

  const TIME_OPTIONS = buildTimeOptions();

  function getSessionPin() {
    try {
      return (sessionStorage.getItem(SESSION_PIN_KEY) || "").trim();
    } catch {
      return "";
    }
  }

  function setSessionPin(pin) {
    try {
      const clean = String(pin || "").trim();
      if (clean) sessionStorage.setItem(SESSION_PIN_KEY, clean);
      else sessionStorage.removeItem(SESSION_PIN_KEY);
    } catch {}
  }

  function loadSettings() {
    const defaults = {
      apiUrl: String(CFG.appsScriptUrl || "").trim(),
      rooms: Array.isArray(CFG.defaultRooms) && CFG.defaultRooms.length
        ? CFG.defaultRooms.slice()
        : ["示範活動室 A", "示範活動室 B"],
      categories: Array.isArray(CFG.defaultCategories) && CFG.defaultCategories.length ? CFG.defaultCategories.slice() : ["社區活動", "工作坊", "內部會議", "其他"],
      lastStaff: ""
    };

    try {
      const raw = localStorage.getItem(STORAGE_SETTINGS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          if (typeof parsed.apiUrl === "string") defaults.apiUrl = parsed.apiUrl.trim();
          if (Array.isArray(parsed.rooms) && parsed.rooms.length && defaults.apiUrl) {
            defaults.rooms = parsed.rooms;
          }
          if (typeof parsed.lastStaff === "string") defaults.lastStaff = parsed.lastStaff;
        }
      } else {
        // Migrate apiUrl/rooms/lastStaff from legacy keys while scrubbing any legacy plaintext teamPin!
        for (const legacyKey of STORAGE_LEGACY_SETTINGS) {
          const lRaw = localStorage.getItem(legacyKey);
          if (!lRaw) continue;
          const parsed = JSON.parse(lRaw);
          if (parsed && typeof parsed === "object") {
            if (typeof parsed.apiUrl === "string") defaults.apiUrl = parsed.apiUrl.trim();
            if (Array.isArray(parsed.rooms) && parsed.rooms.length) defaults.rooms = parsed.rooms;
            if (typeof parsed.lastStaff === "string") defaults.lastStaff = parsed.lastStaff;
          }
          localStorage.removeItem(legacyKey);
          break;
        }
      }
      // Always purge any legacy keys that could hold plaintext teamPin
      for (const legacyKey of STORAGE_LEGACY_SETTINGS) {
        localStorage.removeItem(legacyKey);
      }
    } catch {
      // Ignore storage error
    }

    // URL ?api=... overrides local setting ONLY if it is a valid Google Apps Script Web App URL,
    // and is immediately stripped from the URL bar/history!
    const params = new URLSearchParams(window.location.search);
    const paramApi = (params.get("api") || "").trim();
    if (paramApi && APPS_SCRIPT_URL_RE.test(paramApi)) {
      defaults.apiUrl = paramApi;
      try {
        localStorage.setItem(STORAGE_SETTINGS, JSON.stringify(defaults));
      } catch {}
    }
    if (params.has("api")) {
      try {
        window.history.replaceState({}, "", window.location.pathname);
      } catch {}
    }

    return defaults;
  }

  function saveSettings() {
    try {
      // Never persist Team PIN in localStorage!
      const safe = {
        apiUrl: state.settings.apiUrl,
        rooms: state.settings.rooms,
        categories: state.settings.categories,
        lastStaff: state.settings.lastStaff
      };
      localStorage.setItem(STORAGE_SETTINGS, JSON.stringify(safe));
    } catch {}
  }

  function buildDemoSeed(rooms) {
    const rA = rooms[0] || "示範活動室 A";
    const rB = rooms[1] || "示範活動室 B";
    const base = todayIso();
    return [
      {
        id: "DEMO-1",
        groupId: "GRP-DEMO-PHONE",
        title: "長者智能手機實用班（系列教學示範）",
        titleEn: "Senior Smartphone Practical Class (2 Sessions)",
        room: rA,
        locationEn: "Demo Activity Room A",
        date: addDays(base, 1),
        startTime: "10:00",
        endTime: "11:30",
        staff: "職員甲",
        category: "工作坊",
        capacity: "24",
        registered: "18",
        posterUrl: "https://example.com/poster-phone",
        regUrl: "https://example.com/reg-phone",
        summary: "兩場教學，歡迎帶同手機出席。",
        summaryEn: "Two-part workshop. Please bring your smartphone.",
        publishToBoard: true,
        status: "已確認",
        note: "初階班",
        updatedAt: base + " 09:00:00"
      },
      {
        id: "DEMO-2",
        groupId: "GRP-DEMO-PHONE",
        title: "長者智能手機實用班（系列教學示範）",
        room: rA,
        date: addDays(base, 3),
        startTime: "14:30",
        endTime: "16:00",
        staff: "職員甲",
        category: "工作坊",
        capacity: "24",
        registered: "18",
        posterUrl: "https://example.com/poster-phone",
        regUrl: "https://example.com/reg-phone",
        summary: "兩場教學，歡迎帶同手機出席。",
        publishToBoard: true,
        status: "已確認",
        note: "進階班",
        updatedAt: base + " 09:00:00"
      },
      {
        id: "DEMO-3",
        groupId: "GRP-DEMO-MEET",
        title: "職員每週工作會議",
        room: rB,
        date: base,
        startTime: "09:30",
        endTime: "11:00",
        staff: "主管",
        category: "內部會議",
        capacity: "",
        registered: "",
        posterUrl: "",
        regUrl: "",
        summary: "",
        publishToBoard: false,
        status: "已確認",
        note: "只佔用房期，不上公眾看板",
        updatedAt: base + " 09:05:00"
      },
      {
        id: "DEMO-4",
        groupId: "GRP-DEMO-TEA",
        title: "社區健康茶聚暨量血壓工作坊",
        room: rB,
        date: addDays(base, 2),
        startTime: "14:30",
        endTime: "16:30",
        staff: "職員乙",
        category: "社區活動",
        capacity: "",
        registered: "",
        posterUrl: "",
        regUrl: "https://example.com/reg-tea",
        summary: "費用全免，不設名額上限。",
        publishToBoard: true,
        status: "已確認",
        note: "",
        updatedAt: base + " 09:10:00"
      }
    ];
  }

  function loadDemoFeedback() {
    try {
      const raw = localStorage.getItem(STORAGE_DEMO_FEEDBACK);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {}
    const seed = [
      {
        id: "FB-DEMO-1",
        createdAt: todayIso() + " 10:15:00",
        staff: "職員甲",
        category: "系統功能建議",
        content: "系列活動可以一次過改全部場次時間同日子，方便好多！",
        status: "已處理",
        reply: "已更新上線"
      }
    ];
    saveDemoFeedback(seed);
    return seed;
  }

  function saveDemoFeedback(list) {
    try {
      localStorage.setItem(STORAGE_DEMO_FEEDBACK, JSON.stringify(list));
    } catch {}
  }

  function loadDemoBoardStatus() {
    try {
      const raw = localStorage.getItem(STORAGE_DEMO_BOARD_STATUS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          return {
            text: String(parsed.text || ""),
            textEn: String(parsed.textEn || ""),
            tone: String(parsed.tone || "busy"),
            updatedAt: String(parsed.updatedAt || "")
          };
        }
      }
    } catch {}
    return { text: "", textEn: "", tone: "busy", updatedAt: "" };
  }

  function saveDemoBoardStatus(statusObj) {
    try {
      localStorage.setItem(STORAGE_DEMO_BOARD_STATUS, JSON.stringify(statusObj));
    } catch {}
  }

  function loadDemoBookings(rooms) {
    try {
      const raw = localStorage.getItem(STORAGE_DEMO_DATA);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {}
    const seed = buildDemoSeed(rooms);
    saveDemoBookings(seed);
    return seed;
  }

  function saveDemoBookings(list) {
    try {
      localStorage.setItem(STORAGE_DEMO_DATA, JSON.stringify(list));
    } catch {}
  }

  const state = {
    settings: loadSettings(),
    rooms: [],
    categories: [],
    pinRequired: false,
    isLocked: false,
    posterDriveEnabled: false,
    boardCsvUrl: "",
    boardStatus: { text: "", tone: "busy", updatedAt: "" },
    bookings: [],
    feedback: [],
    feedbackLoaded: false,
    view: "week", // "week" | "month" | "list" | "stats" | "feedback"
    monthPanelMode: "month", // "month" | "day"
    roomFilter: "ALL",
    anchorDate: todayIso(),
    selectedDate: todayIso(),
    statsYear: new Date().getFullYear(),
    statsMonth: new Date().getMonth() + 1,
    activeDetailId: null,
    editGroupId: "",
    editGroupSessionIds: [],
    editRegisteredOriginal: "",
    editHasRegFormula: false,
    isLoading: false,
    isSubmitting: false
  };

  state.rooms = state.settings.rooms.slice();
  state.categories = state.settings.categories.slice();

  let toastTimer = null;
  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.remove("is-hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("is-hidden"), 3200);
  }

  function isLiveMode() {
    return Boolean(state.settings.apiUrl);
  }

  function getRoomIndex(roomName) {
    return state.rooms.indexOf(roomName); // 0=Room1, 1=Room2, -1=Other/Outdoor
  }

  function getRoomClass(roomName) {
    const idx = getRoomIndex(roomName);
    if (idx === 1) return "is-room-b";
    if (idx === -1) return "is-room-other";
    return "";
  }

  function getRoomBadgeClass(roomName) {
    const idx = getRoomIndex(roomName);
    if (idx === 1) return "badge-room-b";
    if (idx === -1) return "badge-room-other";
    return "badge-room-a";
  }

  function updateModeHeader(statusMsg) {
    const badge = $("modeBadge");
    const banner = $("demoBanner");
    const status = $("syncStatusText");

    if (isLiveMode()) {
      badge.textContent = "已連接 Google Sheet 總表";
      badge.className = "mode-badge is-live";
      banner.classList.add("is-hidden");
    } else {
      badge.textContent = "示範模式（本機試用）";
      badge.className = "mode-badge is-demo";
      banner.classList.remove("is-hidden");
    }

    if (statusMsg) {
      status.textContent = statusMsg;
    }
  }

  function extractCsvUrl(raw) {
    let s = String(raw || "").trim();
    if (!s) return "";
    const m = s.match(/[?&]sheet=([^&#]+)/i);
    if (m && !/docs\.google\.com\/spreadsheets/i.test(s.split("?")[0])) {
      try {
        s = decodeURIComponent(m[1]).trim();
      } catch {
        s = m[1].trim();
      }
    }
    return Logic.isSafeHttpUrl(s) ? s : "";
  }

  function readBoardCsvFromSharedStorage() {
    try {
      const raw = localStorage.getItem(BOARD_STORAGE_KEY);
      if (!raw) return "";
      const parsed = JSON.parse(raw);
      return extractCsvUrl(parsed && parsed.googleSheetUrl);
    } catch {
      return "";
    }
  }

  function syncBoardCsvToSharedStorage(csvUrl) {
    const clean = extractCsvUrl(csvUrl);
    if (!clean) return;
    try {
      let cur = {};
      const raw = localStorage.getItem(BOARD_STORAGE_KEY);
      if (raw) cur = JSON.parse(raw) || {};
      if (cur.googleSheetUrl !== clean) {
        cur.googleSheetUrl = clean;
        localStorage.setItem(BOARD_STORAGE_KEY, JSON.stringify(cur));
      }
    } catch {}
  }

  function refreshDashboardLinkHref() {
    const baseHref = CFG.dashboardUrl || "../";
    if (isLiveMode() && !state.isLocked && state.settings.apiUrl) {
      const sep = baseHref.includes("?") ? "&" : "?";
      $("linkDashboard").href = `${baseHref}${sep}api=${encodeURIComponent(state.settings.apiUrl)}`;
      return;
    }
    const resolved = (!state.isLocked && state.boardCsvUrl)
      ? state.boardCsvUrl
      : readBoardCsvFromSharedStorage();
    if (resolved) {
      const sep = baseHref.includes("?") ? "&" : "?";
      $("linkDashboard").href = `${baseHref}${sep}sheet=${encodeURIComponent(resolved)}`;
    } else {
      $("linkDashboard").href = baseHref;
    }
  }

  function applyLoadedPayload(data) {
    state.isLocked = Boolean(data.locked);
    if (data.config) {
      if (Array.isArray(data.config.rooms) && data.config.rooms.length) {
        state.rooms = data.config.rooms;
      }
      if (Array.isArray(data.config.categories) && data.config.categories.length) {
        state.categories = data.config.categories;
      }
      state.pinRequired = Boolean(data.config.pinRequired);
      state.posterDriveEnabled = Boolean(data.config.posterDriveEnabled);
      if (typeof data.config.boardCsvUrl === "string" && data.config.boardCsvUrl.trim()) {
        const cleanCsv = extractCsvUrl(data.config.boardCsvUrl);
        if (cleanCsv) {
          state.boardCsvUrl = cleanCsv;
          syncBoardCsvToSharedStorage(cleanCsv);
        }
      }
      if (data.config.boardStatus && typeof data.config.boardStatus === "object") {
        state.boardStatus = {
          text: String(data.config.boardStatus.text || ""),
          textEn: String(data.config.boardStatus.textEn || ""),
          tone: String(data.config.boardStatus.tone || "busy"),
          updatedAt: String(data.config.boardStatus.updatedAt || "")
        };
      }
    }
    refreshDashboardLinkHref();

    $("btnScanPosters").classList.toggle("is-hidden", !(isLiveMode() && !state.isLocked && state.posterDriveEnabled));
    $("btnLockSession").classList.toggle("is-hidden", !(isLiveMode() && state.pinRequired && !state.isLocked));
    $("btnNewBooking").classList.toggle("is-hidden", state.isLocked);
    $("btnBoardStatus").classList.toggle("is-hidden", state.isLocked);
    $("linkDashboard").classList.toggle("is-hidden", state.isLocked);

    if (state.roomFilter !== "ALL" && !state.rooms.includes(state.roomFilter)) {
      state.roomFilter = "ALL";
    }
    state.bookings = Array.isArray(data.bookings) ? data.bookings : [];

    if (state.isLocked) {
      state.feedback = [];
      state.feedbackLoaded = false;
      updateModeHeader("已啟用團隊存取碼保護 · 請先解鎖");
    } else {
      const nowStr = new Date().toLocaleTimeString("zh-HK", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
      updateModeHeader(`已同步（${nowStr}）· 共 ${state.bookings.filter(Logic.isActiveBooking).length} 個有效時段`);
    }
  }

  async function fetchLiveData() {
    if (!isLiveMode()) {
      state.rooms = state.settings.rooms.slice();
      state.categories = state.settings.categories.slice();
      state.pinRequired = false;
      state.isLocked = false;
      state.posterDriveEnabled = false;
      state.boardStatus = loadDemoBoardStatus();
      $("btnScanPosters").classList.add("is-hidden");
      $("btnLockSession").classList.add("is-hidden");
      $("btnNewBooking").classList.remove("is-hidden");
      $("btnBoardStatus").classList.remove("is-hidden");
      $("linkDashboard").classList.remove("is-hidden");
      $("posterSuccessBanner").classList.add("is-hidden");
      if (state.roomFilter !== "ALL" && !state.rooms.includes(state.roomFilter)) {
        state.roomFilter = "ALL";
      }
      state.bookings = loadDemoBookings(state.rooms);
      state.feedback = loadDemoFeedback();
      state.feedbackLoaded = true;
      updateModeHeader("本機示範模式 · 改動只存於此瀏覽器");
      renderAll();
      return;
    }

    state.isLoading = true;
    updateModeHeader("正在同步 Google Sheet 預約資料...");

    try {
      const savedSessionPin = getSessionPin();
      if (savedSessionPin) {
        const listResp = await postToAppsScript({ action: "list", pin: savedSessionPin });
        if (listResp && listResp.ok) {
          applyLoadedPayload(listResp);
          return;
        }
        if (listResp && listResp.code === "UNAUTHORIZED") {
          setSessionPin("");
        }
      }

      const sep = state.settings.apiUrl.includes("?") ? "&" : "?";
      const res = await fetch(`${state.settings.apiUrl}${sep}_ts=${Date.now()}`, {
        method: "GET",
        redirect: "follow",
        cache: "no-store"
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!data || !data.ok) {
        throw new Error((data && data.message) || "Apps Script 回傳錯誤");
      }
      applyLoadedPayload(data);
    } catch (err) {
      updateModeHeader(`連線失敗：${err.message || err}`);
      showToast("無法連接 Google Sheet，請檢查 Apps Script 網址及部署權限");
    } finally {
      state.isLoading = false;
      renderAll();
    }
  }

  async function postToAppsScript(bodyObj) {
    // Use text/plain to avoid CORS OPTIONS preflight rejection on Google Apps Script Web Apps
    const res = await fetch(state.settings.apiUrl, {
      method: "POST",
      redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(bodyObj)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data) throw new Error("伺服器無回應");
    return data;
  }

  function renderRoomLegend() {
    const container = $("roomLegend");
    const items = [
      { key: "ALL", label: "全部場地", dot: "" },
      ...state.rooms.map((r, i) => ({ key: r, label: r, dot: i === 0 ? "dot-a" : "dot-b" })),
      { key: "__OTHER__", label: "🌳 其他／戶外場地", dot: "dot-other" }
    ];

    container.innerHTML = items
      .map((item) => {
        const active = state.roomFilter === item.key ? "is-active" : "";
        const dotHtml = item.dot ? `<span class="room-dot ${item.dot}"></span>` : "";
        return `<button class="room-pill ${active}" type="button" data-room-filter="${escapeHtml(item.key)}">${dotHtml}${escapeHtml(item.label)}</button>`;
      })
      .join("");

    container.querySelectorAll("[data-room-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.roomFilter = btn.getAttribute("data-room-filter") || "ALL";
        renderAll();
      });
    });
  }

  function formatShortDate(iso) {
    const dt = Logic.parseIsoLocal(iso);
    return `${dt.getMonth() + 1}/${dt.getDate()}`;
  }

  function getWeekdayLabel(iso) {
    const dt = Logic.parseIsoLocal(iso);
    return `週${WEEKDAYS_ZH[dt.getDay()]}`;
  }

  function renderBookingChip(b) {
    const roomCls = getRoomClass(b.room);
    const boardIcon = b.publishToBoard ? `<span title="已同步至公眾活動看板">📺</span>` : "";
    const noteText = b.note ? ` · ${escapeHtml(b.note)}` : "";
    const venueHint = getRoomIndex(b.room) === -1 ? `📍 ${escapeHtml(b.room)} · ` : "";
    return `
      <button class="booking-chip ${roomCls}" type="button" data-booking-id="${escapeHtml(b.id)}">
        <div class="chip-time">
          <span>${escapeHtml(b.startTime)}–${escapeHtml(b.endTime)}</span>
          ${boardIcon}
        </div>
        <div class="chip-title">${escapeHtml(b.title)}</div>
        <div class="chip-meta">${venueHint}${escapeHtml(b.staff)}${noteText}</div>
      </button>
    `;
  }

  function renderWeekView() {
    const weekDates = Logic.buildWeekDates(state.anchorDate);
    const startDt = Logic.parseIsoLocal(weekDates[0]);
    const endDt = Logic.parseIsoLocal(weekDates[6]);
    $("periodLabel").textContent = `${startDt.getFullYear()}年${startDt.getMonth() + 1}月${startDt.getDate()}日 – ${endDt.getMonth() + 1}月${endDt.getDate()}日`;

    const roomsToShow = state.roomFilter === "ALL"
      ? state.rooms
      : (state.roomFilter === "__OTHER__" ? [] : state.rooms.filter((r) => r === state.roomFilter));
    const showOtherLane = state.roomFilter === "ALL" || state.roomFilter === "__OTHER__";
    const activeBookings = state.bookings.filter(Logic.isActiveBooking);
    const today = todayIso();

    const html = weekDates
      .map((iso) => {
        const isToday = iso === today ? "is-today" : "";
        let lanesHtml = roomsToShow
          .map((room) => {
            const idx = getRoomIndex(room);
            const dotClass = idx === 0 ? "dot-a" : "dot-b";
            const items = activeBookings
              .filter((b) => b.date === iso && b.room === room)
              .sort((a, b) => a.startTime.localeCompare(b.startTime));

            const content = items.length
              ? items.map(renderBookingChip).join("")
              : `<div class="slot-empty" data-quick-date="${iso}" data-quick-room="${escapeHtml(room)}">全日空檔 · 按此預約</div>`;

            return `
              <div class="room-lane">
                <div class="room-lane-head">
                  <span class="room-lane-name" title="${escapeHtml(room)}"><span class="room-dot ${dotClass}"></span> ${escapeHtml(room)}</span>
                  <button class="room-lane-add" type="button" data-quick-date="${iso}" data-quick-room="${escapeHtml(room)}">＋借用</button>
                </div>
                ${content}
              </div>
            `;
          })
          .join("");

        if (showOtherLane) {
          const otherItems = activeBookings
            .filter((b) => b.date === iso && !state.rooms.includes(b.room))
            .sort((a, b) => a.startTime.localeCompare(b.startTime));
          if (otherItems.length || state.roomFilter === "__OTHER__") {
            const otherContent = otherItems.length
              ? otherItems.map(renderBookingChip).join("")
              : `<div class="slot-empty" data-quick-date="${iso}" data-quick-room="__CUSTOM__">未有戶外／其他場地活動 · 按此新增</div>`;
            lanesHtml += `
              <div class="room-lane">
                <div class="room-lane-head">
                  <span class="room-lane-name"><span class="room-dot dot-other"></span> 🌳 其他／戶外場地</span>
                  <button class="room-lane-add" type="button" data-quick-date="${iso}" data-quick-room="__CUSTOM__">＋新增</button>
                </div>
                ${otherContent}
              </div>
            `;
          }
        }

        const todayPill = iso === today ? `<span class="week-today-pill">今日</span>` : "";
        const hkHoliday = window.HKHolidays ? window.HKHolidays.getHoliday(iso) : null;
        const isSunday = Logic.parseIsoLocal(iso).getDay() === 0;
        const dayColClasses = [
          "day-col",
          isToday,
          hkHoliday ? "is-holiday" : "",
          isSunday ? "is-sunday" : ""
        ].filter(Boolean).join(" ");
        const holidayBarHtml = hkHoliday
          ? `<div class="day-holiday-bar" title="香港公眾假期：${escapeHtml(hkHoliday.zh)} (${escapeHtml(hkHoliday.en)})">🔴 公眾假期 · ${escapeHtml(hkHoliday.zh)}</div>`
          : "";

        return `
          <div class="${dayColClasses}">
            <div class="day-col-head">
              <div class="day-col-title-group">
                <span class="day-col-date">${formatShortDate(iso)}</span>
                <span class="day-col-wk">${getWeekdayLabel(iso)}</span>
                ${todayPill}
              </div>
              <button class="btn-day-add" type="button" data-quick-date="${iso}">＋預約</button>
            </div>
            ${holidayBarHtml}
            <div class="day-rooms-stack">${lanesHtml}</div>
          </div>
        `;
      })
      .join("");

    const container = $("weekView");
    container.innerHTML = html;
    bindDynamicBookingClicks(container);
  }

  function renderMonthView() {
    const dt = Logic.parseIsoLocal(state.anchorDate);
    const year = dt.getFullYear();
    const month = dt.getMonth() + 1;
    const monthPrefix = `${year}-${String(month).padStart(2, "0")}-`;
    $("periodLabel").textContent = `${year} 年 ${month} 月`;

    const cells = Logic.buildMonthGrid(year, month);
    const activeBookings = Logic.filterBookingsForView(state.bookings, {
      room: state.roomFilter,
      configuredRooms: state.rooms,
      includeCancelled: false
    });
    const byDate = new Map();
    const monthItems = [];
    for (const b of activeBookings) {
      if (!byDate.has(b.date)) byDate.set(b.date, []);
      byDate.get(b.date).push(b);
      if (String(b.date || "").startsWith(monthPrefix)) {
        monthItems.push(b);
      }
    }

    const today = todayIso();
    const grid = $("monthGrid");
    grid.innerHTML = cells
      .map((cell) => {
        const items = byDate.get(cell.iso) || [];
        const tags = items
          .slice(0, 3)
          .map((b) => {
            const roomCls = getRoomClass(b.room);
            const fullLabel = `${b.startTime} ${b.title}`;
            return `<div class="month-mini-tag ${roomCls}" title="${escapeHtml(fullLabel)}">${escapeHtml(fullLabel)}</div>`;
          })
          .join("");
        const more = items.length > 3 ? `<div class="month-more">+${items.length - 3} 筆</div>` : "";
        const isTodayCell = cell.iso === today;
        const hkHoliday = window.HKHolidays ? window.HKHolidays.getHoliday(cell.iso) : null;
        const isSunday = Logic.parseIsoLocal(cell.iso).getDay() === 0;
        const holidayTag = hkHoliday
          ? `<div class="month-holiday-tag" title="香港公眾假期：${escapeHtml(hkHoliday.zh)} (${escapeHtml(hkHoliday.en)})">紅日 · ${escapeHtml(hkHoliday.shortZh || hkHoliday.zh)}</div>`
          : "";
        const cls = [
          "month-cell",
          cell.inMonth ? "" : "is-out",
          isTodayCell ? "is-today" : "",
          hkHoliday ? "is-holiday" : "",
          isSunday ? "is-sunday" : "",
          cell.iso === state.selectedDate ? "is-selected" : ""
        ]
          .filter(Boolean)
          .join(" ");

        return `
          <button class="${cls}" type="button" data-select-day="${cell.iso}">
            <div class="month-cell-head">
              <span class="month-day-num">${cell.day}</span>
              ${isTodayCell ? `<span class="month-today-pill">今日</span>` : ""}
            </div>
            ${holidayTag}
            ${tags}
            ${more}
          </button>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-select-day]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedDate = btn.getAttribute("data-select-day") || todayIso();
        state.monthPanelMode = "day";
        renderMonthView();
      });
    });

    renderSelectedDayPanel(byDate.get(state.selectedDate) || [], monthItems, year, month);
  }

  function renderSelectedDayPanel(dayItems, monthItems, year, month) {
    const isMonthMode = state.monthPanelMode !== "day";
    const monthGroups = Logic.groupBookingsByActivity(monthItems);
    $("btnMonthPanelAll").classList.toggle("is-active", isMonthMode);
    $("btnMonthPanelDay").classList.toggle("is-active", !isMonthMode);
    $("btnMonthPanelAll").textContent = `🗓️ 本月活動 (${monthGroups.length})`;

    if (isMonthMode) {
      $("selectedDayTitle").textContent = `${year} 年 ${month} 月全部活動（共 ${monthGroups.length} 項活動）`;
    } else {
      const iso = state.selectedDate;
      $("selectedDayTitle").textContent = `${iso}（${getWeekdayLabel(iso)}）`;
    }

    const listEl = $("selectedDayList");
    if (isMonthMode) {
      const monthHolidays = window.HKHolidays ? window.HKHolidays.getHolidaysInMonth(year, month) : [];
      const monthHolidaysHtml = monthHolidays.length
        ? `<div class="month-holidays-strip"><strong>🔴 本月香港公眾假期：</strong>${monthHolidays.map((h) => `<span>${escapeHtml(formatShortDate(h.date))} ${escapeHtml(h.zh)}</span>`).join(" · ")}</div>`
        : "";
      if (!monthGroups.length) {
        listEl.innerHTML = `${monthHolidaysHtml}<div class="empty-state">${year} 年 ${month} 月暫時未有活動紀錄，按右上角「＋ 新增活動」即可加入並同步上看板。</div>`;
        return;
      }
      listEl.innerHTML = monthHolidaysHtml + monthGroups
        .map((g) => {
          const b = g.lead;
          const roomCls = getRoomClass(b.room);
          const roomBadges = g.rooms
            .map((rm) => `<span class="badge ${getRoomBadgeClass(rm)}">${escapeHtml(rm)}</span>`)
            .join(" ");
          const multiBadge = g.sessions.length > 1
            ? `<span class="badge badge-sessions">共 ${g.sessions.length} 節</span>`
            : "";
          const sessionsPreview = g.sessions
            .map((s) => `<div>📅 ${escapeHtml(formatShortDate(s.date))} (${getWeekdayLabel(s.date)}) ${escapeHtml(s.startTime)}–${escapeHtml(s.endTime)}${s.note ? ` · ${escapeHtml(s.note)}` : ""}</div>`)
            .join("");
          return `
            <button class="booking-chip ${roomCls}" type="button" data-booking-id="${escapeHtml(b.id)}">
              <div class="chip-time">
                <span>${multiBadge} ${b.publishToBoard ? "<span title=\"已同步上公眾看板\">📺 公開活動</span>" : "內部使用"}</span>
                <span>👤 ${escapeHtml(b.staff)}</span>
              </div>
              <div class="chip-title">${escapeHtml(b.title)}</div>
              <div class="chip-meta" style="margin-bottom:3px;">${roomBadges}</div>
              <div class="activity-sessions-list">${sessionsPreview}</div>
            </button>
          `;
        })
        .join("");

      bindDynamicBookingClicks(listEl);
      return;
    }

    const selectedHoliday = window.HKHolidays ? window.HKHolidays.getHoliday(state.selectedDate) : null;
    const selectedHolidayBanner = selectedHoliday
      ? `<div class="holiday-notice-banner">🔴 <strong>香港公眾假期：</strong>${escapeHtml(selectedHoliday.zh)}（${escapeHtml(selectedHoliday.en)}）</div>`
      : "";

    if (!dayItems.length) {
      listEl.innerHTML = `${selectedHolidayBanner}<div class="empty-state">呢日暫時未有活動，按右上角「＋ 新增活動」即可借用或新增。</div>`;
      return;
    }

    listEl.innerHTML = selectedHolidayBanner + dayItems
      .map((b) => {
        const roomCls = getRoomClass(b.room);
        const badgeCls = getRoomBadgeClass(b.room);
        return `
          <button class="booking-chip ${roomCls}" type="button" data-booking-id="${escapeHtml(b.id)}">
            <div class="chip-time">
              <span>${escapeHtml(b.startTime)}–${escapeHtml(b.endTime)}</span>
              ${b.publishToBoard ? "<span title=\"已同步上公眾看板\">📺</span>" : ""}
            </div>
            <div class="chip-title">${escapeHtml(b.title)}</div>
            <div class="chip-meta">
              <span class="badge ${badgeCls}">${escapeHtml(b.room)}</span>
              · ${escapeHtml(b.staff)}${b.note ? ` · ${escapeHtml(b.note)}` : ""}
            </div>
          </button>
        `;
      })
      .join("");

    bindDynamicBookingClicks(listEl);
  }

  function renderListView() {
    const query = $("searchInput").value || "";
    const upcomingOnly = $("chkUpcomingOnly").checked;
    const missingLinksOnly = $("chkMissingLinksOnly").checked;
    const includeCancelled = $("chkShowCancelled").checked;

    const filteredSessions = Logic.filterBookingsForView(state.bookings, {
      room: state.roomFilter,
      configuredRooms: state.rooms,
      query,
      includeCancelled,
      fromDate: upcomingOnly ? todayIso() : ""
    });

    let groups = Logic.groupBookingsByActivity(filteredSessions);

    if (missingLinksOnly) {
      groups = groups.filter((g) => g.active && g.lead.publishToBoard && (!g.posterUrl || !g.regUrl));
    }

    const container = $("listView");
    if (!groups.length) {
      container.innerHTML = `<div class="empty-state">${missingLinksOnly ? "太好了！所有公開活動都已填齊海報及報名連結。" : "暫時沒有符合條件的活動紀錄。"}</div>`;
      return;
    }

    container.innerHTML = groups
      .map((g) => {
        const b = g.lead;
        const roomCls = getRoomClass(b.room);
        const cancelled = !g.active;
        const roomBadges = g.rooms
          .map((rm) => `<span class="badge ${getRoomBadgeClass(rm)}">${escapeHtml(rm)}</span>`)
          .join("");
        const multiBadge = g.sessions.length > 1
          ? `<span class="badge badge-sessions">共 ${g.sessions.length} 節</span>`
          : "";
        const boardBadge = b.publishToBoard
          ? `<span class="badge badge-board">📺 同步上看板</span>`
          : `<span class="badge badge-internal">僅佔用房期</span>`;
        const statusBadge = cancelled ? `<span class="badge badge-cancelled">已取消</span>` : "";
        const missingPosterBadge = !cancelled && b.publishToBoard && !g.posterUrl
          ? `<span class="badge badge-warn">⚠️ 待補海報</span>`
          : "";
        const missingRegBadge = !cancelled && b.publishToBoard && !g.regUrl
          ? `<span class="badge badge-warn">⚠️ 待補報名連結</span>`
          : "";

        const quotaPart = g.capacity ? ` · 名額 ${escapeHtml(g.registered || "0")}/${escapeHtml(g.capacity)}` : "";
        const sessionsHtml = g.sessions
          .map((s) => {
            const h = window.HKHolidays ? window.HKHolidays.getHoliday(s.date) : null;
            const hBadge = h ? ` <span class="badge badge-holiday" title="香港公眾假期：${escapeHtml(h.zh)}">紅日・${escapeHtml(h.shortZh || h.zh)}</span>` : "";
            return `<div>📅 ${escapeHtml(s.date)}（${getWeekdayLabel(s.date)}） ${escapeHtml(s.startTime)} – ${escapeHtml(s.endTime)}${hBadge}${s.note ? ` · ${escapeHtml(s.note)}` : ""}</div>`;
          })
          .join("");

        const editBtnHtml = !cancelled
          ? `<button class="btn btn-sm btn-primary" type="button" data-edit-booking-id="${escapeHtml(b.id)}">✏️ 編輯</button>`
          : "";

        return `
          <div class="list-card ${roomCls} ${cancelled ? "is-cancelled" : ""}" data-booking-id="${escapeHtml(b.id)}">
            <div class="list-card-main">
              <div class="list-card-title">
                <span>${escapeHtml(b.title)}</span>
                ${roomBadges}
                ${multiBadge}
                ${boardBadge}
                ${missingPosterBadge}
                ${missingRegBadge}
                ${statusBadge}
              </div>
              <div class="list-card-sub">
                👤 ${escapeHtml(b.staff)} · ${escapeHtml(b.category || "社區活動")}${quotaPart}
              </div>
              <div class="activity-sessions-list">${sessionsHtml}</div>
            </div>
            <div class="list-card-actions">
              ${editBtnHtml}
              <button class="btn btn-sm btn-ghost" type="button" data-booking-id="${escapeHtml(b.id)}">詳情</button>
            </div>
          </div>
        `;
      })
      .join("");

    bindDynamicBookingClicks(container);
  }

  function bindDynamicBookingClicks(root) {
    root.querySelectorAll("[data-edit-booking-id]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = el.getAttribute("data-edit-booking-id");
        const b = id && state.bookings.find((x) => x.id === id);
        if (b) openBookingModal({ booking: b });
      });
    });

    root.querySelectorAll("[data-booking-id]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = el.getAttribute("data-booking-id");
        if (id) openDetailModal(id);
      });
    });

    root.querySelectorAll("[data-quick-date]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const date = el.getAttribute("data-quick-date") || todayIso();
        const rawRoom = el.getAttribute("data-quick-room");
        const room = rawRoom || (state.roomFilter === "__OTHER__" ? "__CUSTOM__" : (state.roomFilter !== "ALL" ? state.roomFilter : state.rooms[0]));
        openBookingModal({ presetDate: date, presetRoom: room });
      });
    });
  }

  function renderStatsView() {
    const y = state.statsYear;
    const m = state.statsMonth;
    $("statsMonthLabel").textContent = `${y} 年 ${m} 月 場地及活動月結統計`;

    const stats = Logic.computeMonthlyStats(state.bookings, y, m, state.rooms);
    const body = $("statsReportBody");
    const printedAt = new Date().toLocaleString("zh-HK", { hour12: false });

    const roomCardsHtml = stats.byRoom
      .map((r) => {
        const idx = getRoomIndex(r.room);
        const dotCls = idx === 1 ? "dot-b" : (idx === -1 ? "dot-other" : "dot-a");
        const fillCls = idx === 1 ? "is-room-b" : (idx === -1 ? "is-room-other" : "");
        return `
          <div class="room-stat-row">
            <div class="room-stat-top">
              <span><span class="room-dot ${dotCls}"></span> ${escapeHtml(r.room)}</span>
              <span>${r.hours} 小時（${r.sharePct}%）</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${fillCls}" style="width:${Math.min(100, r.sharePct)}%"></div>
            </div>
            <div class="room-stat-meta">
              <span>總場次：<strong>${r.sessions}</strong></span>
              <span>公開活動：<strong>${r.publicSessions}</strong> 節</span>
              <span>內部使用：<strong>${r.internalSessions}</strong> 節</span>
            </div>
          </div>
        `;
      })
      .join("");

    const catRowsHtml = stats.byCategory.length
      ? stats.byCategory
          .map(
            (c) => `<tr><td>${escapeHtml(c.category)}</td><td class="num">${c.events}</td><td class="num">${c.sessions}</td><td class="num">${c.hours}</td></tr>`
          )
          .join("")
      : `<tr><td colspan="4" style="text-align:center;color:var(--text-muted)">本月未有紀錄</td></tr>`;

    const staffRowsHtml = stats.byStaff.length
      ? stats.byStaff
          .map(
            (s) => `<tr><td>${escapeHtml(s.staff)}</td><td class="num">${s.events}</td><td class="num">${s.sessions}</td><td class="num">${s.hours}</td><td class="num">${s.registered}</td></tr>`
          )
          .join("")
      : `<tr><td colspan="5" style="text-align:center;color:var(--text-muted)">本月未有紀錄</td></tr>`;

    const detailRowsHtml = stats.eventsList.length
      ? stats.eventsList
          .map((ev) => {
            const quotaTxt = ev.capacity ? `${escapeHtml(ev.registered || "0")}/${escapeHtml(ev.capacity)}` : (ev.registered ? `${escapeHtml(ev.registered)}` : "—");
            return `
              <tr class="clickable-row" data-booking-id="${escapeHtml(ev.id)}">
                <td style="white-space:nowrap">${escapeHtml(ev.date)}</td>
                <td style="white-space:nowrap">${escapeHtml(ev.startTime)}–${escapeHtml(ev.endTime)}</td>
                <td class="num">${ev.hours}h</td>
                <td>${escapeHtml(ev.room)}</td>
                <td><strong>${escapeHtml(ev.title)}</strong>${ev.note ? ` <span class="help-text">(${escapeHtml(ev.note)})</span>` : ""}</td>
                <td>${escapeHtml(ev.staff)}</td>
                <td>${ev.publishToBoard ? "公開" : "內部"}</td>
                <td class="num">${quotaTxt}</td>
              </tr>
            `;
          })
          .join("")
      : `<tr><td colspan="8" style="text-align:center;padding:24px;color:var(--text-muted)">${y} 年 ${m} 月暫時未有活動室借用紀錄</td></tr>`;

    const orgLabel = isLiveMode() ? "發發發" : "示範中心";

    body.innerHTML = `
      <div class="stats-print-header">
        <h2>${escapeHtml(orgLabel)}・活動室月度使用及活動統計報告（${y} 年 ${m} 月）</h2>
        <p>列印時間：${escapeHtml(printedAt)} · 統計範圍：已確認借用紀錄（已排除已取消場次；多節活動之報名人數已去重）</p>
      </div>

      <div class="stats-kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">總借用場次</div>
          <div class="kpi-value">${stats.totalSessions} <span style="font-size:0.9rem;font-weight:600">節</span></div>
          <div class="kpi-sub">獨立活動共 ${stats.totalEvents} 項</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">總場地使用時數</div>
          <div class="kpi-value">${stats.totalHours} <span style="font-size:0.9rem;font-weight:600">小時</span></div>
          <div class="kpi-sub">合計兩間活動室</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">公開街坊活動 vs 內部</div>
          <div class="kpi-value">${stats.publicEvents} <span style="font-size:0.95rem;color:var(--text-sub)">/ ${stats.internalEvents}</span></div>
          <div class="kpi-sub">公開上看板 / 內部使用</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">累計報名人次</div>
          <div class="kpi-value">${stats.totalRegistered} <span style="font-size:0.9rem;font-weight:600">人</span></div>
          <div class="kpi-sub">${stats.totalCapacity > 0 ? `設名額活動總容量 ${stats.totalCapacity} 人` : "已自動為多節活動去重"}</div>
        </div>
      </div>

      <div class="stats-panel">
        <h3>🏢 各活動室及場地使用率對比</h3>
        ${roomCardsHtml}
      </div>

      <div class="stats-two-col">
        <div class="stats-panel">
          <h3>🏷️ 按活動分類統計</h3>
          <div style="overflow-x:auto">
            <table class="stats-table">
              <thead><tr><th>分類</th><th class="num">活動數</th><th class="num">場次</th><th class="num">時數</th></tr></thead>
              <tbody>${catRowsHtml}</tbody>
            </table>
          </div>
        </div>
        <div class="stats-panel">
          <h3>👤 按負責同事統計</h3>
          <div style="overflow-x:auto">
            <table class="stats-table">
              <thead><tr><th>同事</th><th class="num">活動數</th><th class="num">場次</th><th class="num">時數</th><th class="num">報名人次</th></tr></thead>
              <tbody>${staffRowsHtml}</tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="stats-panel">
        <h3>📋 ${y} 年 ${m} 月活動室借用明細</h3>
        <div style="overflow-x:auto">
          <table class="stats-table">
            <thead>
              <tr><th>日期</th><th>時間</th><th class="num">時數</th><th>活動室</th><th>活動名稱</th><th>同事</th><th>性質</th><th class="num">報名/名額</th></tr>
            </thead>
            <tbody>${detailRowsHtml}</tbody>
          </table>
        </div>
      </div>
    `;

    bindDynamicBookingClicks(body);
  }

  async function fetchFeedback() {
    if (!isLiveMode()) {
      state.feedback = loadDemoFeedback();
      state.feedbackLoaded = true;
      renderFeedbackView();
      return;
    }
    const pin = getSessionPin();
    try {
      const resp = await postToAppsScript({ action: "listFeedback", pin });
      if (resp && resp.ok) {
        state.feedback = Array.isArray(resp.feedback) ? resp.feedback : [];
        state.feedbackLoaded = true;
      } else if (resp && resp.code === "UNAUTHORIZED") {
        setSessionPin("");
        state.isLocked = true;
        renderAll();
        return;
      } else {
        showToast((resp && resp.message) || "無法載入意見收集箱");
      }
    } catch (err) {
      showToast(`載入意見失敗：${err.message || err}`);
    }
    renderFeedbackView();
  }

  function renderFeedbackView() {
    const staffInput = $("fbStaff");
    if (staffInput && !staffInput.value && state.settings.lastStaff) {
      staffInput.value = state.settings.lastStaff;
    }
    const list = Array.isArray(state.feedback) ? state.feedback : [];
    $("feedbackCountBadge").textContent = `共 ${list.length} 條`;
    const container = $("feedbackList");
    if (!list.length) {
      container.innerHTML = `<div class="empty-state">暫時未有同事意見，歡迎喺左方寫低建議並留名提交！</div>`;
      return;
    }
    container.innerHTML = list
      .map((item) => {
        const done = item.status === "已處理" || item.status === "已完成";
        const statusCls = done ? "is-done" : "is-pending";
        const replyHtml = item.reply
          ? `<div class="feedback-reply">💬 跟進回覆：${escapeHtml(item.reply)}</div>`
          : "";
        return `
          <article class="feedback-card">
            <div class="feedback-card-head">
              <div class="feedback-card-meta">
                <span class="badge badge-board">${escapeHtml(item.category || "其他")}</span>
                <strong>👤 ${escapeHtml(item.staff || "未留名")}</strong>
                <span class="help-text">${escapeHtml(item.createdAt || "")}</span>
              </div>
              <span class="feedback-status-badge ${statusCls}">${escapeHtml(item.status || "待處理")}</span>
            </div>
            <div class="feedback-card-body">${escapeHtml(item.content || "")}</div>
            ${replyHtml}
          </article>
        `;
      })
      .join("");
  }

  async function handleSubmitFeedback(e) {
    e.preventDefault();
    if (state.isSubmitting) return;
    const errBox = $("fbErrorBox");
    errBox.classList.add("is-hidden");

    const staff = $("fbStaff").value.trim();
    const category = $("fbCategory").value;
    const content = $("fbContent").value.trim();
    if (!staff) {
      errBox.textContent = "請填寫同事姓名（必須留名）";
      errBox.classList.remove("is-hidden");
      $("fbStaff").focus();
      return;
    }
    if (!content) {
      errBox.textContent = "請填寫意見或建議內容";
      errBox.classList.remove("is-hidden");
      $("fbContent").focus();
      return;
    }

    state.settings.lastStaff = staff;
    saveSettings();

    if (!isLiveMode()) {
      const nowStr = new Date().toISOString().slice(0, 19).replace("T", " ");
      const item = {
        id: `FB-DEMO-${Date.now()}`,
        createdAt: nowStr,
        staff,
        category,
        content,
        status: "待處理",
        reply: ""
      };
      state.feedback = [item, ...loadDemoFeedback()];
      saveDemoFeedback(state.feedback);
      state.feedbackLoaded = true;
      $("fbContent").value = "";
      renderFeedbackView();
      showToast("✅ 已提交意見（本機示範模式）！");
      return;
    }

    let pin = getSessionPin();
    if (state.pinRequired && !pin) {
      pin = window.prompt("請輸入團隊存取碼 (Team PIN) 以提交意見：") || "";
      if (!pin.trim()) return;
      pin = pin.trim();
    }

    const btn = $("btnSubmitFeedback");
    const prevLabel = btn.textContent;
    state.isSubmitting = true;
    btn.disabled = true;
    btn.textContent = "提交中...";
    try {
      const resp = await postToAppsScript({
        action: "submitFeedback",
        staff,
        category,
        content,
        pin
      });
      if (!resp.ok) {
        if (resp.code === "UNAUTHORIZED") setSessionPin("");
        errBox.textContent = resp.message || "提交失敗，請重試";
        errBox.classList.remove("is-hidden");
        return;
      }
      if (pin) setSessionPin(pin);
      if (Array.isArray(resp.feedback)) state.feedback = resp.feedback;
      state.feedbackLoaded = true;
      $("fbContent").value = "";
      renderFeedbackView();
      showToast("✅ 意見已儲存至 Google Sheet「意見收集箱」！");
    } catch (err) {
      errBox.textContent = `連線失敗：${err.message || err}`;
      errBox.classList.remove("is-hidden");
    } finally {
      state.isSubmitting = false;
      btn.disabled = false;
      btn.textContent = prevLabel;
    }
  }

  function openBoardStatusModal() {
    if (isLiveMode() && state.isLocked) {
      showToast("🔒 請先解鎖後再設定看板即時狀態");
      return;
    }
    $("bsText").value = (state.boardStatus && state.boardStatus.text) || "";
    $("bsTextEn").value = (state.boardStatus && state.boardStatus.textEn) || "";
    $("bsTone").value = (state.boardStatus && state.boardStatus.tone) || "busy";
    $("bsErrorBox").classList.add("is-hidden");
    $("boardStatusModal").classList.remove("is-hidden");
    $("bsText").focus();
  }

  function closeBoardStatusModal() {
    $("boardStatusModal").classList.add("is-hidden");
  }

  async function handleSaveBoardStatus(clearStatus) {
    if (state.isSubmitting) return;
    const errBox = $("bsErrorBox");
    errBox.classList.add("is-hidden");

    const text = clearStatus ? "" : $("bsText").value.trim();
    const textEn = clearStatus ? "" : $("bsTextEn").value.trim();
    const tone = $("bsTone").value || "busy";

    if (!isLiveMode()) {
      const updatedAt = text ? new Date().toLocaleTimeString("zh-HK", { hour: "2-digit", minute: "2-digit", hour12: false }) : "";
      state.boardStatus = { text, textEn, tone, updatedAt };
      saveDemoBoardStatus(state.boardStatus);
      closeBoardStatusModal();
      renderAll();
      showToast(text ? "✅ 已更新示範看板狀態" : "✅ 已隱藏示範看板狀態欄");
      return;
    }

    let pin = getSessionPin();
    if (state.pinRequired && !pin) {
      pin = window.prompt("請輸入團隊存取碼 (Team PIN)：") || "";
      if (!pin.trim()) return;
      pin = pin.trim();
    }

    state.isSubmitting = true;
    const saveBtn = $("btnSaveBoardStatus");
    const clearBtn = $("btnClearBoardStatus");
    saveBtn.disabled = true;
    clearBtn.disabled = true;
    try {
      const resp = await postToAppsScript({
        action: "saveBoardStatus",
        text,
        textEn,
        tone,
        pin
      });
      if (!resp.ok) {
        if (resp.code === "UNAUTHORIZED") setSessionPin("");
        errBox.textContent = resp.message || "儲存狀態失敗";
        errBox.classList.remove("is-hidden");
        return;
      }
      if (pin) setSessionPin(pin);
      if (resp.boardStatus) {
        state.boardStatus = resp.boardStatus;
      } else {
        state.boardStatus = { text, textEn, tone, updatedAt: "" };
      }
      closeBoardStatusModal();
      renderAll();
      showToast(text ? "✅ 看板即時狀態已更新！電視約 20 秒內同步。" : "✅ 已清空並隱藏看板狀態欄。");
    } catch (err) {
      errBox.textContent = `連線失敗：${err.message || err}`;
      errBox.classList.remove("is-hidden");
    } finally {
      state.isSubmitting = false;
      saveBtn.disabled = false;
      clearBtn.disabled = false;
    }
  }

  function renderAll() {
    const activeTitle = isLiveMode()
      ? (CFG.liveAppTitle || "發發發・內部活動管理及場地預約系統")
      : (CFG.appTitle || "示範中心・活動管理及場地預約系統");
    $("appTitle").textContent = activeTitle;
    document.title = activeTitle;
    refreshDashboardLinkHref();

    const locked = Boolean(isLiveMode() && state.isLocked);
    $("pinGateBanner").classList.toggle("is-hidden", !locked);
    $("mainToolbar").classList.toggle("is-hidden", locked);
    // Security: when locked behind Team PIN, hide ALL backend controls (including Settings, Create, Board Link & Status)
    $("btnNewBooking").classList.toggle("is-hidden", locked);
    $("btnBoardStatus").classList.toggle("is-hidden", locked);
    $("btnSettings").classList.toggle("is-hidden", locked);
    $("btnRefresh").classList.toggle("is-hidden", locked);
    $("linkDashboard").classList.toggle("is-hidden", locked);
    if (locked) {
      $("btnScanPosters").classList.add("is-hidden");
      $("btnLockSession").classList.add("is-hidden");
      $("settingsModal").classList.add("is-hidden");
      $("bookingModal").classList.add("is-hidden");
      $("detailModal").classList.add("is-hidden");
      $("previewModal").classList.add("is-hidden");
      $("boardStatusModal").classList.add("is-hidden");
    } else {
      const hasStatus = Boolean(state.boardStatus && state.boardStatus.text);
      $("btnBoardStatus").textContent = hasStatus ? "📢 看板狀態（顯示中）" : "📢 看板狀態";
    }
    $("weekView").classList.toggle("is-hidden", locked || state.view !== "week");
    $("monthView").classList.toggle("is-hidden", locked || state.view !== "month");
    $("listView").classList.toggle("is-hidden", locked || state.view !== "list");
    $("statsView").classList.toggle("is-hidden", locked || state.view !== "stats");
    $("feedbackView").classList.toggle("is-hidden", locked || state.view !== "feedback");
    $("calendarNav").classList.toggle("is-hidden", locked || state.view === "list" || state.view === "stats" || state.view === "feedback");
    $("listFilterBar").classList.toggle("is-hidden", locked || state.view !== "list");
    $("roomLegend").classList.toggle("is-hidden", locked || state.view === "stats" || state.view === "feedback");

    if (locked) return;

    renderRoomLegend();

    $("tabWeek").classList.toggle("is-active", state.view === "week");
    $("tabMonth").classList.toggle("is-active", state.view === "month");
    $("tabList").classList.toggle("is-active", state.view === "list");
    $("tabStats").classList.toggle("is-active", state.view === "stats");
    $("tabFeedback").classList.toggle("is-active", state.view === "feedback");

    if (state.view === "week") renderWeekView();
    else if (state.view === "month") renderMonthView();
    else if (state.view === "list") renderListView();
    else if (state.view === "stats") renderStatsView();
    else renderFeedbackView();
  }

  // --- Booking Create / Edit Modal ---

  function populateCategorySelect(selected) {
    const sel = $("fCategory");
    const cats = state.categories.length ? state.categories : ["社區活動", "工作坊", "內部會議", "其他"];
    sel.innerHTML = cats.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
    if (selected && cats.includes(selected)) {
      sel.value = selected;
    }
  }

  function createSessionRowHtml(session, allowRemove) {
    const isCustom = Boolean(session.room === "__CUSTOM__" || (session.room && !state.rooms.includes(session.room)));
    const customVenueText = session.room === "__CUSTOM__" ? "" : (isCustom ? session.room : "");
    const startTimes = Logic.mergeTimeOptions(TIME_OPTIONS, session.startTime);
    const endTimes = Logic.mergeTimeOptions(TIME_OPTIONS, session.endTime);

    const roomOpts = [
      ...state.rooms.map(
        (r) => `<option value="${escapeHtml(r)}" ${!isCustom && r === session.room ? "selected" : ""}>${escapeHtml(r)}</option>`
      ),
      `<option value="__CUSTOM__" ${isCustom ? "selected" : ""}>🌳 其他／戶外場地（不佔活動室）</option>`
    ].join("");
    const startOpts = startTimes
      .map((t) => `<option value="${t}" ${t === session.startTime ? "selected" : ""}>${t}</option>`)
      .join("");
    const endOpts = endTimes
      .map((t) => `<option value="${t}" ${t === session.endTime ? "selected" : ""}>${t}</option>`)
      .join("");

    const clickedCls = session.isClicked ? "is-clicked-session" : "";

    return `
      <div class="session-row ${clickedCls}" data-session-id="${escapeHtml(session.id || "")}">
        <label class="field session-room-field">
          <span>活動室 / 場地</span>
          <select class="input s-room">${roomOpts}</select>
        </label>
        <label class="field session-date-field">
          <span>日期</span>
          <input class="input s-date" type="date" value="${escapeHtml(session.date || todayIso())}" required />
        </label>
        <label class="field session-time-field">
          <span>開始</span>
          <select class="input s-start">${startOpts}</select>
        </label>
        <label class="field session-time-field">
          <span>結束</span>
          <select class="input s-end">${endOpts}</select>
        </label>
        <label class="field session-note-field">
          <span>場次備註（選填）</span>
          <input class="input s-note" type="text" value="${escapeHtml(session.note || "")}" placeholder="例如：第一批 / 初階班" />
        </label>
        ${allowRemove ? `<button class="btn-remove-session" type="button" title="移除此節">✕</button>` : `<div class="session-spacer"></div>`}
        <label class="field session-custom-venue ${isCustom ? "" : "is-hidden"}">
          <span>請輸入活動地點（會同步顯示於活動看板）<em class="req">*</em></span>
          <input class="input s-custom-room" type="text" value="${escapeHtml(customVenueText)}" placeholder="例如：戶外廣場、鄰近社區場地..." />
        </label>
      </div>
    `;
  }

  function collectFormSessions() {
    const rows = Array.from($("sessionsContainer").querySelectorAll(".session-row"));
    return rows.map((row) => {
      const selVal = row.querySelector(".s-room").value;
      const customVal = (row.querySelector(".s-custom-room").value || "").trim();
      return {
        id: (row.getAttribute("data-session-id") || "").trim(),
        isClicked: row.classList.contains("is-clicked-session"),
        room: selVal === "__CUSTOM__" ? customVal : selVal,
        isCustom: selVal === "__CUSTOM__",
        date: row.querySelector(".s-date").value,
        startTime: row.querySelector(".s-start").value,
        endTime: row.querySelector(".s-end").value,
        note: row.querySelector(".s-note").value.trim()
      };
    });
  }

  function renderSessionRows(sessions, isEditMode) {
    const container = $("sessionsContainer");
    const allowRemove = sessions.length > 1;
    container.innerHTML = sessions.map((s) => createSessionRowHtml(s, allowRemove)).join("");

    container.querySelectorAll(".session-row").forEach((row) => {
      const roomSel = row.querySelector(".s-room");
      const customWrap = row.querySelector(".session-custom-venue");
      const customInput = row.querySelector(".s-custom-room");
      roomSel.addEventListener("change", () => {
        const isCustom = roomSel.value === "__CUSTOM__";
        customWrap.classList.toggle("is-hidden", !isCustom);
        if (isCustom && customInput) customInput.focus();
        updateLiveConflictBanner();
      });
    });

    container.querySelectorAll("input, select").forEach((el) => {
      el.addEventListener("change", updateLiveConflictBanner);
      el.addEventListener("input", updateLiveConflictBanner);
    });

    container.querySelectorAll(".btn-remove-session").forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        const cur = collectFormSessions();
        cur.splice(idx, 1);
        renderSessionRows(cur, isEditMode);
        updateLiveConflictBanner();
      });
    });

    updateLiveConflictBanner();
  }

  function updateLiveConflictBanner() {
    const banner = $("conflictBanner");
    const sessions = collectFormSessions();
    const editId = $("editBookingId").value.trim();
    const excludeIds = editId
      ? (state.editGroupSessionIds.length ? state.editGroupSessionIds : [editId])
      : [];

    // Check basic time validity & intra-submission overlaps (for indoor rooms)
    for (let i = 0; i < sessions.length; i++) {
      const s = sessions[i];
      if (!s.room) {
        banner.className = "conflict-banner is-error";
        banner.textContent = `⚠️ 第 ${i + 1} 節：請輸入戶外／其他場地名稱`;
        return false;
      }
      const sMin = Logic.parseMinutes(s.startTime);
      const eMin = Logic.parseMinutes(s.endTime);
      if (sMin === null || eMin === null || eMin <= sMin) {
        banner.className = "conflict-banner is-error";
        banner.textContent = `⚠️ 第 ${i + 1} 節：結束時間必須遲於開始時間`;
        return false;
      }
      if (state.rooms.includes(s.room)) {
        for (let j = i + 1; j < sessions.length; j++) {
          const b = sessions[j];
          if (s.room === b.room && s.date === b.date && Logic.hasTimeOverlap(s.startTime, s.endTime, b.startTime, b.endTime)) {
            banner.className = "conflict-banner is-error";
            banner.textContent = `⚠️ 第 ${i + 1} 節與第 ${j + 1} 節喺 ${s.room} (${s.date}) 時段重疊`;
            return false;
          }
        }
      }
    }

    const conflicts = Logic.findConflicts(sessions, state.bookings, excludeIds, state.rooms);
    if (conflicts.length) {
      const c = conflicts[0];
      banner.className = "conflict-banner is-error";
      banner.textContent = `⚠️ 撞期警告：${c.existing.room} 於 ${c.existing.date} ${c.existing.startTime}–${c.existing.endTime} 已被「${c.existing.title}」（${c.existing.staff}）預約`;
      return false;
    }

    const allOutdoor = sessions.every((s) => !state.rooms.includes(s.room));
    const holidayHits = window.HKHolidays
      ? sessions
          .map((s) => ({ date: s.date, h: window.HKHolidays.getHoliday(s.date) }))
          .filter((x) => x.h)
      : [];
    const holidaySuffix = holidayHits.length
      ? `（⚠️ 提示：${Array.from(new Set(holidayHits.map((x) => `${x.date} ${x.h.zh}`))).join("、")} 為香港公眾假期）`
      : "";

    banner.className = "conflict-banner is-ok";
    banner.textContent = (allOutdoor
      ? `✅ 戶外／其他場地不佔用活動室，可直接提交並自動同步上活動看板`
      : `✅ 所選 ${sessions.length} 個時段未見撞期，可以即時申請`) + holidaySuffix;
    return true;
  }

  function loadBookingDraft() {
    try {
      const raw = sessionStorage.getItem(SESSION_DRAFT_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch {
      return null;
    }
  }

  function clearBookingDraft() {
    try {
      sessionStorage.removeItem(SESSION_DRAFT_KEY);
    } catch {}
  }

  function isBookingFormDirty() {
    const modal = $("bookingModal");
    if (!modal || modal.classList.contains("is-hidden")) return false;
    const textVals = [
      $("fTitle").value,
      $("fCapacity").value,
      $("fPosterUrl").value,
      $("fRegUrl").value,
      $("fSummary").value,
      $("fTitleEn").value,
      $("fLocationEn").value,
      $("fSummaryEn").value
    ];
    if (textVals.some((v) => String(v || "").trim() !== "")) return true;
    const sessions = collectFormSessions();
    return sessions.some((s) => String(s.note || "").trim() !== "" || s.isCustom);
  }

  function saveBookingDraft() {
    const modal = $("bookingModal");
    if (!modal || modal.classList.contains("is-hidden")) return;
    if ($("editBookingId").value.trim()) return; // Drafts apply to new booking creation
    if (!isBookingFormDirty()) {
      clearBookingDraft();
      return;
    }
    try {
      const draft = {
        title: $("fTitle").value,
        staff: $("fStaff").value,
        category: $("fCategory").value,
        publishToBoard: $("fPublishToBoard").checked,
        capacity: $("fCapacity").value,
        registered: $("fRegistered").value,
        posterUrl: $("fPosterUrl").value,
        regUrl: $("fRegUrl").value,
        summary: $("fSummary").value,
        titleEn: $("fTitleEn").value,
        locationEn: $("fLocationEn").value,
        summaryEn: $("fSummaryEn").value,
        sessions: collectFormSessions().map((s) => ({
          id: "",
          isClicked: false,
          room: s.isCustom ? (s.room || "__CUSTOM__") : s.room,
          date: s.date,
          startTime: s.startTime,
          endTime: s.endTime,
          note: s.note || ""
        }))
      };
      sessionStorage.setItem(SESSION_DRAFT_KEY, JSON.stringify(draft));
    } catch {}
  }

  function requestCloseBookingModal() {
    if (state.isSubmitting) return;
    if (isBookingFormDirty()) {
      if (!window.confirm("尚有未提交嘅活動資料，確定放棄並關閉？")) return;
    }
    if (!$("editBookingId").value.trim()) {
      clearBookingDraft();
    }
    closeBookingModal();
  }

  function openBookingModal(opts) {
    if (isLiveMode() && state.isLocked) {
      showToast("🔒 請先輸入團隊存取碼解鎖後再新增或編輯活動");
      return;
    }
    const o = opts || {};
    const editBooking = o.booking || null;
    const isEdit = Boolean(editBooking);
    const draft = !isEdit ? loadBookingDraft() : null;

    const seriesRows = isEdit
      ? state.bookings
          .filter((x) => Logic.isActiveBooking(x) && (editBooking.groupId ? x.groupId === editBooking.groupId : x.id === editBooking.id))
          .sort((a, b) => String(a.date || "").localeCompare(String(b.date || "")) || String(a.startTime || "").localeCompare(String(b.startTime || "")))
      : [];
    const effectiveSeries = seriesRows.length ? seriesRows : (editBooking ? [editBooking] : []);

    state.editGroupId = isEdit ? (editBooking.groupId || editBooking.id) : "";
    state.editGroupSessionIds = isEdit ? effectiveSeries.map((r) => r.id) : [];

    $("bookingModalTitle").textContent = isEdit
      ? (effectiveSeries.length > 1 ? `✏️ 編輯系列活動（一次修改全部 ${effectiveSeries.length} 節）` : "✏️ 編輯活動（更改詳情 / 補填海報及報名連結）")
      : "＋ 新增活動 / 借用活動室";
    $("btnSubmitBooking").textContent = isEdit ? "儲存修改並同步看板" : "確認提交預約";
    $("editBookingId").value = isEdit ? editBooking.id : "";
    $("btnAddSession").classList.remove("is-hidden");

    const seriesHint = $("editSeriesHint");
    if (isEdit && effectiveSeries.length > 1) {
      seriesHint.innerHTML = `💡 <strong>系列活動整組編輯（共 ${effectiveSeries.length} 節）：</strong>你可以一次過修改全部場次嘅日期、時間、活動室及備註，或按「＋ 加多一節／✕」增減場次；儲存後會同步更新整個系列及活動看板。`;
      seriesHint.classList.remove("is-hidden");
    } else {
      seriesHint.classList.add("is-hidden");
    }
    $("formErrorBox").classList.add("is-hidden");

    populateCategorySelect(isEdit ? editBooking.category : ((draft && draft.category) || "社區活動"));

    const regSource = isEdit
      ? (effectiveSeries.find((r) => r.hasRegisteredFormula) || effectiveSeries.find((r) => String(r.registered || "").trim() !== "") || editBooking)
      : null;

    $("fTitle").value = isEdit ? editBooking.title : ((draft && draft.title) || "");
    $("fStaff").value = isEdit ? editBooking.staff : ((draft && draft.staff) || state.settings.lastStaff || "");
    $("fPublishToBoard").checked = isEdit ? Boolean(editBooking.publishToBoard) : (draft ? Boolean(draft.publishToBoard) : true);
    $("fCapacity").value = isEdit ? (editBooking.capacity || "") : ((draft && draft.capacity) || "");
    $("fRegistered").value = isEdit ? (regSource.registered || "") : ((draft && draft.registered) || "");
    state.editRegisteredOriginal = isEdit ? String(regSource.registered || "").trim() : "";
    state.editHasRegFormula = isEdit ? effectiveSeries.some((r) => Boolean(r.hasRegisteredFormula)) : false;
    $("fRegistered").disabled = state.editHasRegFormula;
    $("fRegistered").placeholder = state.editHasRegFormula
      ? "由 Google Sheet 純數字公式自動計算（於試算表管理）"
      : "例如：0";
    $("fPosterUrl").value = isEdit ? (editBooking.posterUrl || "") : ((draft && draft.posterUrl) || "");
    $("fRegUrl").value = isEdit ? (editBooking.regUrl || "") : ((draft && draft.regUrl) || "");
    $("fSummary").value = isEdit ? (editBooking.summary || "") : ((draft && draft.summary) || "");
    $("fTitleEn").value = isEdit ? (editBooking.titleEn || "") : ((draft && draft.titleEn) || "");
    $("fLocationEn").value = isEdit ? (editBooking.locationEn || "") : ((draft && draft.locationEn) || "");
    $("fSummaryEn").value = isEdit ? (editBooking.summaryEn || "") : ((draft && draft.summaryEn) || "");
    $("enFieldsDetails").open = isEdit
      ? Boolean(editBooking.titleEn || editBooking.locationEn || editBooking.summaryEn)
      : Boolean(draft && (draft.titleEn || draft.locationEn || draft.summaryEn));

    $("boardFieldsWrap").classList.toggle("is-hidden", !$("fPublishToBoard").checked);
    $("pinFieldWrap").classList.toggle("is-hidden", !state.pinRequired);
    $("fTeamPin").value = getSessionPin();

    let createSessions = [
      {
        id: "",
        isClicked: false,
        room: o.presetRoom || state.rooms[0] || "示範活動室 A",
        date: o.presetDate || state.selectedDate || todayIso(),
        startTime: "10:00",
        endTime: "12:00",
        note: ""
      }
    ];
    if (draft && Array.isArray(draft.sessions) && draft.sessions.length) {
      createSessions = draft.sessions.map((s, idx) => ({
        ...s,
        room: idx === 0 && o.presetRoom ? o.presetRoom : s.room,
        date: idx === 0 && o.presetDate ? o.presetDate : s.date
      }));
    }

    const initSessions = isEdit
      ? effectiveSeries.map((r) => ({
          id: r.id,
          isClicked: r.id === editBooking.id,
          room: r.room,
          date: r.date,
          startTime: r.startTime,
          endTime: r.endTime,
          note: r.note || ""
        }))
      : createSessions;

    renderSessionRows(initSessions, isEdit);
    $("bookingModal").classList.remove("is-hidden");
    if (draft) showToast("已自動還原上次未提交嘅活動草稿");
    $("fTitle").focus();
  }

  function closeBookingModal() {
    $("bookingModal").classList.add("is-hidden");
  }

  async function handleBookingSubmit(e) {
    e.preventDefault();
    if (state.isSubmitting) return;

    const errBox = $("formErrorBox");
    errBox.classList.add("is-hidden");

    const editId = $("editBookingId").value.trim();
    const isEdit = Boolean(editId);
    const sessions = collectFormSessions();
    const posterRaw = $("fPosterUrl").value.trim();
    const regRaw = $("fRegUrl").value.trim();
    if (posterRaw && !Logic.isSafeHttpUrl(posterRaw)) {
      errBox.textContent = "活動海報連結必須為 http:// 或 https:// 網址";
      errBox.classList.remove("is-hidden");
      return;
    }
    if (regRaw && !Logic.isSafeHttpUrl(regRaw)) {
      errBox.textContent = "報名連結必須為 http:// 或 https:// 網址";
      errBox.classList.remove("is-hidden");
      return;
    }

    const payload = {
      title: $("fTitle").value.trim(),
      staff: $("fStaff").value.trim(),
      category: $("fCategory").value,
      publishToBoard: $("fPublishToBoard").checked,
      capacity: $("fCapacity").value.trim(),
      registered: $("fRegistered").value.trim(),
      registeredDirty: isEdit ? (!state.editHasRegFormula && $("fRegistered").value.trim() !== state.editRegisteredOriginal) : true,
      posterUrl: posterRaw,
      regUrl: regRaw,
      summary: $("fSummary").value.trim(),
      titleEn: $("fTitleEn").value.trim(),
      locationEn: $("fLocationEn").value.trim(),
      summaryEn: $("fSummaryEn").value.trim(),
      sessions
    };

    const validation = Logic.validateBookingPayload(payload, state.rooms, { allowCustomVenue: true });
    if (!validation.ok) {
      errBox.textContent = validation.errors.join("；");
      errBox.classList.remove("is-hidden");
      return;
    }

    const normalizedWithIds = validation.normalizedSessions.map((ns, idx) => ({
      ...ns,
      id: (sessions[idx] && sessions[idx].id) || ""
    }));

    const excludeIds = isEdit
      ? (state.editGroupSessionIds.length ? state.editGroupSessionIds : [editId])
      : [];
    const conflicts = Logic.findConflicts(normalizedWithIds, state.bookings, excludeIds, state.rooms);
    if (conflicts.length) {
      const c = conflicts[0];
      errBox.textContent = `撞期：${c.existing.room} 於 ${c.existing.date} ${c.existing.startTime}–${c.existing.endTime} 已被「${c.existing.title}」（${c.existing.staff}）預約`;
      errBox.classList.remove("is-hidden");
      return;
    }

    const pin = $("fTeamPin").value.trim();
    if (state.pinRequired && !pin) {
      errBox.textContent = "請輸入團隊存取碼 (Team PIN)";
      errBox.classList.remove("is-hidden");
      return;
    }

    state.settings.lastStaff = payload.staff;
    if (pin) setSessionPin(pin);
    saveSettings();

    // Demo mode (localStorage)
    if (!isLiveMode()) {
      const nowStamp = new Date().toISOString().slice(0, 19).replace("T", " ");
      if (isEdit) {
        const targetGroupId = state.editGroupId || `GRP-DEMO-${Date.now()}`;
        const keptMap = new Map();
        const newSessions = [];
        normalizedWithIds.forEach((ns) => {
          if (ns.id && state.editGroupSessionIds.includes(ns.id)) {
            keptMap.set(ns.id, ns);
          } else {
            newSessions.push(ns);
          }
        });

        state.bookings = state.bookings.map((b) => {
          if (keptMap.has(b.id)) {
            const ns = keptMap.get(b.id);
            return {
              ...b,
              groupId: targetGroupId,
              title: payload.title,
              staff: payload.staff,
              category: payload.category,
              room: ns.room,
              date: ns.date,
              startTime: ns.startTime,
              endTime: ns.endTime,
              note: ns.note,
              publishToBoard: payload.publishToBoard,
              capacity: payload.capacity,
              registered: payload.registered,
              posterUrl: payload.posterUrl,
              regUrl: payload.regUrl,
              summary: payload.summary,
              titleEn: payload.titleEn,
              locationEn: payload.locationEn,
              summaryEn: payload.summaryEn,
              updatedAt: nowStamp
            };
          }
          if (state.editGroupSessionIds.includes(b.id) && Logic.isActiveBooking(b)) {
            return { ...b, status: "已取消", updatedAt: nowStamp };
          }
          return b;
        });

        newSessions.forEach((ns, idx) => {
          state.bookings.push({
            id: `DEMO-${Date.now()}-${idx + 1}`,
            groupId: targetGroupId,
            title: payload.title,
            titleEn: payload.titleEn,
            room: ns.room,
            locationEn: payload.locationEn,
            date: ns.date,
            startTime: ns.startTime,
            endTime: ns.endTime,
            staff: payload.staff,
            category: payload.category,
            capacity: payload.capacity,
            registered: payload.registered,
            posterUrl: payload.posterUrl,
            regUrl: payload.regUrl,
            summary: payload.summary,
            summaryEn: payload.summaryEn,
            publishToBoard: payload.publishToBoard,
            status: "已確認",
            note: ns.note,
            updatedAt: nowStamp
          });
        });
        showToast(`已更新系列活動（共 ${normalizedWithIds.length} 節）！`);
      } else {
        const groupId = `GRP-DEMO-${Date.now()}`;
        normalizedWithIds.forEach((s, idx) => {
          state.bookings.push({
            id: `DEMO-${Date.now()}-${idx + 1}`,
            groupId,
            title: payload.title,
            titleEn: payload.titleEn,
            room: s.room,
            locationEn: payload.locationEn,
            date: s.date,
            startTime: s.startTime,
            endTime: s.endTime,
            staff: payload.staff,
            category: payload.category,
            capacity: payload.capacity,
            registered: payload.registered,
            posterUrl: payload.posterUrl,
            regUrl: payload.regUrl,
            summary: payload.summary,
            summaryEn: payload.summaryEn,
            publishToBoard: payload.publishToBoard,
            status: "已確認",
            note: s.note,
            updatedAt: nowStamp
          });
        });
        showToast(`已成功預約 ${normalizedWithIds.length} 個時段（示範模式）！`);
      }

      saveDemoBookings(state.bookings);
      state.anchorDate = normalizedWithIds[0].date;
      state.selectedDate = normalizedWithIds[0].date;
      if (!isEdit) clearBookingDraft();
      closeBookingModal();
      renderAll();
      return;
    }

    // Live Google Apps Script mode
    state.isSubmitting = true;
    const submitBtn = $("btnSubmitBooking");
    const prevLabel = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "提交並同步總表中...";

    try {
      let resp;
      if (isEdit) {
        resp = await postToAppsScript({
          action: "updateGroup",
          groupId: state.editGroupId,
          bookingId: editId,
          pin,
          payload: {
            ...payload,
            sessions: normalizedWithIds
          }
        });
      } else {
        resp = await postToAppsScript({
          action: "create",
          pin,
          payload: {
            ...payload,
            sessions: normalizedWithIds
          }
        });
      }

      if (!resp.ok) {
        if (resp.code === "UNAUTHORIZED") {
          setSessionPin("");
          $("fTeamPin").value = "";
        }
        errBox.textContent = resp.message || "提交失敗，請重試";
        errBox.classList.remove("is-hidden");
        if (resp.code === "CONFLICT") {
          await fetchLiveData();
        }
        return;
      }

      if (Array.isArray(resp.bookings)) {
        state.bookings = resp.bookings;
      }
      state.anchorDate = validation.normalizedSessions[0].date;
      state.selectedDate = validation.normalizedSessions[0].date;
      if (!isEdit) clearBookingDraft();
      closeBookingModal();
      renderAll();

      if (resp.posterFolderCreated && resp.posterFolderUrl && Logic.isSafeHttpUrl(resp.posterFolderUrl)) {
        $("posterBannerTitle").textContent = payload.title;
        $("btnOpenPosterFolder").href = resp.posterFolderUrl;
        $("posterSuccessBanner").classList.remove("is-hidden");
        showToast("預約成功！已自動建立海報資料夾並同步活動看板。");
      } else if (resp.posterFolderWarning) {
        showToast(`預約已儲存，但自動開海報資料夾失敗：${resp.posterFolderWarning}`);
      } else {
        showToast(isEdit ? "已更新預約並自動同步活動看板！" : "預約成功！已寫入總表並同步活動看板。");
      }
    } catch (err) {
      errBox.textContent = `連線失敗：${err.message || err}`;
      errBox.classList.remove("is-hidden");
    } finally {
      state.isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = prevLabel;
    }
  }

  // --- Detail & Cancel Modal ---

  function openDetailModal(bookingId) {
    const b = state.bookings.find((x) => x.id === bookingId);
    if (!b) return;
    state.activeDetailId = bookingId;

    const groupSiblings = state.bookings.filter(
      (x) => x.groupId && x.groupId === b.groupId && Logic.isActiveBooking(x)
    );
    const active = Logic.isActiveBooking(b);

    $("detailTitle").textContent = b.title;
    const roomBadge = `<span class="badge ${getRoomBadgeClass(b.room)}">${escapeHtml(b.room)}</span>`;
    const boardText = b.publishToBoard ? "📺 是（已同步到公眾活動看板）" : "否（僅佔用房間日曆）";

    const rows = [
      ["活動室", roomBadge],
      ["日期及時間", `${escapeHtml(b.date)}（${getWeekdayLabel(b.date)}） ${escapeHtml(b.startTime)} – ${escapeHtml(b.endTime)}`],
      ["負責同事", escapeHtml(b.staff)],
      ["分類", escapeHtml(b.category || "社區活動")],
      ["狀態", active ? "✅ 已確認" : "❌ 已取消"],
      ["上活動看板", boardText]
    ];

    if (groupSiblings.length > 1) {
      const siblingList = groupSiblings
        .sort((x, y) => {
          const dc = String(x.date || "").localeCompare(String(y.date || ""));
          return dc !== 0 ? dc : String(x.startTime || "").localeCompare(String(y.startTime || ""));
        })
        .map((s) => `${escapeHtml(s.date)} ${escapeHtml(s.startTime)}-${escapeHtml(s.endTime)} (${escapeHtml(s.room)})${s.note ? ` ${escapeHtml(s.note)}` : ""}`)
        .join("<br>");
      rows.push(["同系列場次", siblingList]);
    }
    if (b.capacity) rows.push(["報名名額", `已報名 ${escapeHtml(b.registered || "0")} / 總名額 ${escapeHtml(b.capacity)}`]);
    if (b.note) rows.push(["場次備註", escapeHtml(b.note)]);
    const groupFolderUrl = b.posterFolderUrl || (groupSiblings.find((s) => s.posterFolderUrl) || {}).posterFolderUrl || "";
    if (groupFolderUrl && Logic.isSafeHttpUrl(groupFolderUrl)) {
      rows.push(["海報資料夾", `<a class="btn btn-sm btn-primary" href="${escapeHtml(groupFolderUrl)}" target="_blank" rel="noopener noreferrer">📂 打開海報資料夾上載海報</a>`]);
    }
    if (b.posterUrl && Logic.isSafeHttpUrl(b.posterUrl)) {
      rows.push(["海報連結", `<a href="${escapeHtml(b.posterUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(b.posterUrl)}</a>`]);
    } else if (active && b.publishToBoard) {
      rows.push(["海報連結", `<span class="badge badge-warn">未填</span> <span class="help-text">可按下方「✏️ 編輯活動」補貼連結，或直接放入海報資料夾</span>`]);
    }
    if (b.regUrl && Logic.isSafeHttpUrl(b.regUrl)) {
      rows.push(["報名連結", `<a href="${escapeHtml(b.regUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(b.regUrl)}</a>`]);
    } else if (active && b.publishToBoard) {
      rows.push(["報名連結", `<span class="badge badge-warn">未填</span> <span class="help-text">可按下方「✏️ 編輯活動」隨時補貼 Google Form 報名連結</span>`]);
    }
    if (b.summary) rows.push(["活動簡介", escapeHtml(b.summary)]);
    if (b.titleEn || b.locationEn || b.summaryEn) {
      const enParts = [
        b.titleEn ? `Title: ${escapeHtml(b.titleEn)}` : "",
        b.locationEn ? `Venue: ${escapeHtml(b.locationEn)}` : "",
        b.summaryEn ? `Summary: ${escapeHtml(b.summaryEn)}` : ""
      ].filter(Boolean);
      rows.push(["英文資訊", enParts.join("<br>")]);
    }

    $("detailBody").innerHTML = `<div class="detail-grid">${rows
      .map(([k, v]) => `<div class="detail-label">${k}</div><div class="detail-val">${v}</div>`)
      .join("")}</div>`;

    $("btnEditFromDetail").classList.toggle("is-hidden", !active);
    $("btnCancelSingle").classList.toggle("is-hidden", !active);
    $("btnCancelGroup").classList.toggle("is-hidden", !active || groupSiblings.length <= 1);

    $("detailModal").classList.remove("is-hidden");
  }

  function closeDetailModal() {
    $("detailModal").classList.add("is-hidden");
    state.activeDetailId = null;
  }

  async function handleCancelBooking(cancelWholeGroup) {
    if (state.isSubmitting) return;
    const b = state.bookings.find((x) => x.id === state.activeDetailId);
    if (!b) return;

    const confirmMsg = cancelWholeGroup
      ? `確定取消「${b.title}」整個系列嘅全部場次？取消後將釋放房間時段並從活動看板下架。`
      : `確定取消「${b.title}」（${b.date} ${b.startTime}-${b.endTime}，${b.room}）？`;
    if (!window.confirm(confirmMsg)) return;

    let pin = getSessionPin();
    if (isLiveMode() && state.pinRequired && !pin) {
      pin = window.prompt("請輸入團隊存取碼 (Team PIN)：") || "";
      if (!pin.trim()) return;
      pin = pin.trim();
    }

    if (!isLiveMode()) {
      state.bookings = state.bookings.map((item) => {
        const hit = cancelWholeGroup ? item.groupId === b.groupId : item.id === b.id;
        return hit ? { ...item, status: "已取消" } : item;
      });
      saveDemoBookings(state.bookings);
      closeDetailModal();
      renderAll();
      showToast("已取消預約並釋放活動室時段！");
      return;
    }

    state.isSubmitting = true;
    $("btnCancelSingle").disabled = true;
    $("btnCancelGroup").disabled = true;
    try {
      const resp = await postToAppsScript({
        action: "cancel",
        bookingId: cancelWholeGroup ? "" : b.id,
        groupId: cancelWholeGroup ? b.groupId : "",
        pin
      });
      if (!resp.ok) {
        if (resp.code === "UNAUTHORIZED") {
          setSessionPin("");
        }
        showToast(resp.message || "取消失敗");
        return;
      }
      if (pin) setSessionPin(pin);
      if (Array.isArray(resp.bookings)) state.bookings = resp.bookings;
      closeDetailModal();
      renderAll();
      showToast("已取消預約並自動更新活動看板！");
    } catch (err) {
      showToast(`連線失敗：${err.message || err}`);
    } finally {
      state.isSubmitting = false;
      $("btnCancelSingle").disabled = false;
      $("btnCancelGroup").disabled = false;
    }
  }

  // --- Board Sync Preview Modal ---

  function openPreviewModal() {
    const table = Logic.groupBookingsForDashboard(state.bookings);
    const wrap = $("previewTableWrap");
    if (table.length <= 1) {
      wrap.innerHTML = `<div class="empty-state">目前沒有設定為「同步上看板」嘅有效活動。</div>`;
    } else {
      const head = `<tr>${table[0].map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>`;
      const body = table
        .slice(1)
        .map((row) => `<tr>${row.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`)
        .join("");
      wrap.innerHTML = `<table class="preview-table"><thead>${head}</thead><tbody>${body}</tbody></table>`;
    }
    $("previewModal").classList.remove("is-hidden");
  }

  function toCsvString(table) {
    return table
      .map((row) =>
        row
          .map((cell) => {
            const s = typeof cell === "number" ? String(cell) : Logic.sanitizeSheetText(cell);
            if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
            return s;
          })
          .join(",")
      )
      .join("\r\n");
  }

  // --- Settings Modal ---

  function refreshShareLinkBox() {
    const url = ($("sApiUrl").value || "").trim();
    const box = $("shareLinkBox");
    if (!url) {
      box.classList.add("is-hidden");
      return;
    }
    const base = window.location.origin + window.location.pathname;
    $("sShareUrl").value = `${base}?api=${encodeURIComponent(url)}`;
    box.classList.remove("is-hidden");
  }

  function openSettingsModal() {
    if (isLiveMode() && state.isLocked) {
      showToast("🔒 請先輸入團隊存取碼解鎖後再進入總表設定");
      return;
    }
    $("sApiUrl").value = state.settings.apiUrl || "";
    $("sBoardCsvUrl").value = state.boardCsvUrl || readBoardCsvFromSharedStorage() || "";
    $("boardCsvMsg").classList.add("is-hidden");
    $("sRoom1").value = state.settings.rooms[0] || "示範活動室 A";
    $("sRoom2").value = state.settings.rooms[1] || "示範活動室 B";
    $("apiTestMsg").classList.add("is-hidden");
    refreshShareLinkBox();
    $("settingsModal").classList.remove("is-hidden");
  }

  function closeSettingsModal() {
    $("settingsModal").classList.add("is-hidden");
  }

  async function handleSaveApiUrl() {
    const url = $("sApiUrl").value.trim();
    const msgEl = $("apiTestMsg");
    msgEl.classList.remove("is-hidden", "is-ok", "is-error");

    if (!url) {
      state.settings.apiUrl = "";
      setSessionPin("");
      saveSettings();
      refreshShareLinkBox();
      msgEl.classList.add("is-ok");
      msgEl.textContent = "已切換回本機示範模式。";
      await fetchLiveData();
      return;
    }

    if (!APPS_SCRIPT_URL_RE.test(url)) {
      msgEl.classList.add("is-error");
      msgEl.textContent = "請貼上正確嘅 Google Apps Script Web App 網址（https://script.google.com/macros/s/.../exec）。";
      return;
    }

    msgEl.textContent = "正在測試連線至 Google Sheet...";
    try {
      const sep = url.includes("?") ? "&" : "?";
      const res = await fetch(`${url}${sep}_ts=${Date.now()}`, { method: "GET", redirect: "follow", cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!data || !data.ok) throw new Error((data && data.message) || "回傳格式異常");

      const urlChanged = state.settings.apiUrl !== url;
      state.settings.apiUrl = url;
      if (urlChanged) setSessionPin("");
      saveSettings();
      refreshShareLinkBox();
      $("posterSuccessBanner").classList.add("is-hidden");
      applyLoadedPayload(data);
      renderAll();
      msgEl.classList.add("is-ok");
      if (data.locked) {
        msgEl.textContent = "✅ 連線成功！此總表已啟用團隊存取碼保護，按「完成」關閉設定後輸入存取碼即可查看日程。";
      } else {
        msgEl.textContent = `✅ 連線成功！已讀取 ${(data.config && data.config.rooms || []).join("、")}（共 ${(data.bookings || []).length} 筆紀錄）。`;
      }
    } catch (err) {
      msgEl.classList.add("is-error");
      msgEl.textContent = `❌ 連線失敗：${err.message || err}（請確認部署時「誰可以存取」已選「所有人」）。`;
    }
  }

  async function handleSaveBoardCsvUrl() {
    const raw = ($("sBoardCsvUrl").value || "").trim();
    const msgEl = $("boardCsvMsg");
    msgEl.classList.remove("is-hidden", "is-ok", "is-error");

    const clean = raw ? extractCsvUrl(raw) : "";
    if (raw && !clean) {
      msgEl.classList.add("is-error");
      msgEl.textContent = "請貼上正確嘅 https:// Google Sheet 公開 CSV 連結或看板網址。";
      return;
    }

    state.boardCsvUrl = clean;
    if (clean) {
      syncBoardCsvToSharedStorage(clean);
    } else {
      try {
        const stored = JSON.parse(localStorage.getItem(BOARD_STORAGE_KEY) || "{}");
        stored.googleSheetUrl = "";
        localStorage.setItem(BOARD_STORAGE_KEY, JSON.stringify(stored));
      } catch {}
    }
    $("sBoardCsvUrl").value = clean;
    refreshDashboardLinkHref();

    if (isLiveMode()) {
      msgEl.textContent = "正在同步看板連結至 Google Sheet「設定」分頁...";
      try {
        const resp = await postToAppsScript({
          action: "saveBoardCsvUrl",
          boardCsvUrl: clean,
          pin: getSessionPin()
        });
        if (!resp.ok) {
          msgEl.classList.add("is-error");
          msgEl.textContent = `已儲存到本機瀏覽器，但未能寫入 Google Sheet：${resp.message || "請確認已更新最新版 Code.gs"}`;
          return;
        }
        msgEl.classList.add("is-ok");
        msgEl.textContent = clean
          ? "✅ 已儲存並同步至 Google Sheet！所有同事以後按「📺 活動看板」都會自動連去正式看板！"
          : "✅ 已清除活動看板連結。";
      } catch (err) {
        msgEl.classList.add("is-ok");
        msgEl.textContent = "✅ 已儲存到此瀏覽器（如想同步比全體同事，請先更新最新版 Code.gs）。";
      }
    } else {
      msgEl.classList.add("is-ok");
      msgEl.textContent = clean ? "✅ 已儲存看板連結到此瀏覽器！" : "✅ 已清除看板連結。";
    }
  }

  async function handleCopyAppsScript() {
    try {
      const res = await fetch("./apps-script/Code.gs?v=12", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = await res.text();
      await navigator.clipboard.writeText(text);
      showToast("✅ 已複製完整 Code.gs 程式碼！去 Google Sheet → 擴充功能 → Apps Script 貼上即可。");
    } catch (err) {
      showToast("複製失敗，請打開 apps-script/Code.gs 手動複製");
    }
  }

  async function handleUnlockPin(e) {
    e.preventDefault();
    if (!isLiveMode() || state.isSubmitting) return;
    const pin = ($("pinGateInput").value || "").trim();
    const errEl = $("pinGateError");
    errEl.classList.add("is-hidden");
    if (!pin) return;

    state.isSubmitting = true;
    const btn = $("btnUnlockPin");
    btn.disabled = true;
    btn.textContent = "驗證中...";
    try {
      const resp = await postToAppsScript({ action: "list", pin });
      if (!resp.ok) {
        errEl.textContent = resp.message || "團隊存取碼不正確";
        errEl.classList.remove("is-hidden");
        return;
      }
      setSessionPin(pin);
      $("pinGateInput").value = "";
      applyLoadedPayload(resp);
      renderAll();
      showToast("🔓 已解鎖活動室日程（關閉分頁後自動清除密碼）");
    } catch (err) {
      errEl.textContent = `連線失敗：${err.message || err}`;
      errEl.classList.remove("is-hidden");
    } finally {
      state.isSubmitting = false;
      btn.disabled = false;
      btn.textContent = "🔓 解鎖查看日程";
    }
  }

  async function handleScanPosters() {
    if (!isLiveMode() || state.isSubmitting) return;

    let pin = getSessionPin();
    if (state.pinRequired && !pin) {
      pin = window.prompt("請輸入團隊存取碼 (Team PIN) 以掃描海報資料夾：") || "";
      if (!pin.trim()) return;
      pin = pin.trim();
    }

    const topBtn = $("btnScanPosters");
    const bannerBtn = $("btnScanNowFromBanner");
    const prevTop = topBtn.textContent;
    const prevBanner = bannerBtn.textContent;
    state.isSubmitting = true;
    topBtn.disabled = true;
    bannerBtn.disabled = true;
    topBtn.textContent = "掃描中...";
    bannerBtn.textContent = "掃描中...";

    try {
      const resp = await postToAppsScript({ action: "scanPosters", pin });
      if (!resp.ok) {
        if (resp.code === "UNAUTHORIZED") {
          setSessionPin("");
        }
        showToast(resp.message || "掃描海報失敗");
        return;
      }
      if (pin) setSessionPin(pin);
      if (Array.isArray(resp.bookings)) {
        state.bookings = resp.bookings;
        renderAll();
      }
      if (resp.updatedGroups > 0) {
        showToast(`✅ 偵測到 ${resp.updatedGroups} 個活動海報更新，已自動寫入總表及活動看板！`);
      } else if (Array.isArray(resp.warnings) && resp.warnings.length > 0) {
        showToast(`⚠️ ${resp.warnings[0]}`);
      } else {
        showToast(`已掃描 ${resp.scannedGroups || 0} 個海報資料夾，全部已係最新狀態。`);
      }
    } catch (err) {
      showToast(`掃描失敗：${err.message || err}`);
    } finally {
      state.isSubmitting = false;
      topBtn.disabled = false;
      bannerBtn.disabled = false;
      topBtn.textContent = prevTop;
      bannerBtn.textContent = prevBanner;
    }
  }

  // --- Wire Events ---

  function bindStaticEvents() {
    $("btnNewBooking").addEventListener("click", () => openBookingModal());
    $("btnBoardStatus").addEventListener("click", openBoardStatusModal);
    $("btnCloseBoardStatus").addEventListener("click", closeBoardStatusModal);
    $("btnCancelBoardStatus").addEventListener("click", closeBoardStatusModal);
    $("btnSaveBoardStatus").addEventListener("click", () => handleSaveBoardStatus(false));
    $("btnClearBoardStatus").addEventListener("click", () => handleSaveBoardStatus(true));
    document.querySelectorAll(".status-preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $("bsText").value = btn.getAttribute("data-text") || "";
        $("bsTextEn").value = "";
        $("bsTone").value = btn.getAttribute("data-tone") || "busy";
      });
    });
    $("feedbackForm").addEventListener("submit", handleSubmitFeedback);
    $("btnRefreshFeedback").addEventListener("click", fetchFeedback);
    $("btnScanPosters").addEventListener("click", handleScanPosters);
    $("btnScanNowFromBanner").addEventListener("click", handleScanPosters);
    $("btnLockSession").addEventListener("click", () => {
      setSessionPin("");
      state.isLocked = true;
      state.bookings = [];
      state.feedback = [];
      state.feedbackLoaded = false;
      $("posterSuccessBanner").classList.add("is-hidden");
      $("btnScanPosters").classList.add("is-hidden");
      $("btnLockSession").classList.add("is-hidden");
      $("btnNewBooking").classList.add("is-hidden");
      $("btnBoardStatus").classList.add("is-hidden");
      $("linkDashboard").classList.add("is-hidden");
      updateModeHeader("已手動鎖定 · 請重新輸入團隊存取碼");
      renderAll();
      showToast("🔒 已清除本頁密碼並鎖定日程");
    });
    $("pinGateForm").addEventListener("submit", handleUnlockPin);
    $("btnDisconnectLocked").addEventListener("click", async () => {
      if (!window.confirm("確定中斷此瀏覽器嘅公司總表連線並切換回示範模式？（不會刪除 Google Sheet 內任何資料）")) return;
      state.settings.apiUrl = "";
      state.isLocked = false;
      state.pinRequired = false;
      setSessionPin("");
      saveSettings();
      await fetchLiveData();
      showToast("已中斷此瀏覽器嘅總表連線，現已切回本機示範模式");
    });
    $("btnDismissPosterBanner").addEventListener("click", () => $("posterSuccessBanner").classList.add("is-hidden"));
    $("btnRefresh").addEventListener("click", () => fetchLiveData());
    $("btnSettings").addEventListener("click", openSettingsModal);
    $("btnBannerSetup").addEventListener("click", openSettingsModal);
    $("btnResetDemo").addEventListener("click", () => {
      if (!window.confirm("確定重置示範預約資料？")) return;
      const seed = buildDemoSeed(state.settings.rooms);
      saveDemoBookings(seed);
      state.bookings = seed;
      renderAll();
      showToast("已重置示範資料");
    });

    $("tabWeek").addEventListener("click", () => { state.view = "week"; renderAll(); });
    $("tabMonth").addEventListener("click", () => { state.view = "month"; renderAll(); });
    $("tabList").addEventListener("click", () => { state.view = "list"; renderAll(); });
    $("tabStats").addEventListener("click", () => { state.view = "stats"; renderAll(); });
    $("tabFeedback").addEventListener("click", () => {
      state.view = "feedback";
      renderAll();
      if (!state.feedbackLoaded) fetchFeedback();
    });

    $("btnStatsPrev").addEventListener("click", () => {
      state.statsMonth -= 1;
      if (state.statsMonth < 1) { state.statsMonth = 12; state.statsYear -= 1; }
      renderStatsView();
    });
    $("btnStatsNext").addEventListener("click", () => {
      state.statsMonth += 1;
      if (state.statsMonth > 12) { state.statsMonth = 1; state.statsYear += 1; }
      renderStatsView();
    });
    $("btnStatsThisMonth").addEventListener("click", () => {
      const now = new Date();
      state.statsYear = now.getFullYear();
      state.statsMonth = now.getMonth() + 1;
      renderStatsView();
    });
    $("btnExportStatsCsv").addEventListener("click", () => {
      const stats = Logic.computeMonthlyStats(state.bookings, state.statsYear, state.statsMonth, state.rooms);
      const orgTitle = isLiveMode() ? "發發發" : "示範中心";
      const csv = Logic.buildMonthlyStatsCsv(stats, orgTitle);
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${orgTitle}_活動室月結統計_${stats.monthKey}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(`✅ 已匯出 ${stats.monthKey} 月結統計 CSV！`);
    });
    $("btnPrintStats").addEventListener("click", () => {
      window.print();
    });

    $("btnPrevPeriod").addEventListener("click", () => {
      if (state.view === "week") {
        state.anchorDate = addDays(state.anchorDate, -7);
      } else {
        const dt = Logic.parseIsoLocal(state.anchorDate);
        state.anchorDate = Logic.toIsoDate(new Date(dt.getFullYear(), dt.getMonth() - 1, 1));
        state.selectedDate = state.anchorDate;
        state.monthPanelMode = "month";
      }
      renderAll();
    });

    $("btnNextPeriod").addEventListener("click", () => {
      if (state.view === "week") {
        state.anchorDate = addDays(state.anchorDate, 7);
      } else {
        const dt = Logic.parseIsoLocal(state.anchorDate);
        state.anchorDate = Logic.toIsoDate(new Date(dt.getFullYear(), dt.getMonth() + 1, 1));
        state.selectedDate = state.anchorDate;
        state.monthPanelMode = "month";
      }
      renderAll();
    });

    $("btnToday").addEventListener("click", () => {
      state.anchorDate = todayIso();
      state.selectedDate = todayIso();
      renderAll();
    });

    $("btnQuickBookDay").addEventListener("click", () => {
      openBookingModal({
        presetDate: state.selectedDate,
        presetRoom: state.roomFilter === "__OTHER__" ? "__CUSTOM__" : (state.roomFilter !== "ALL" ? state.roomFilter : state.rooms[0])
      });
    });

    $("btnMonthPanelAll").addEventListener("click", () => {
      state.monthPanelMode = "month";
      renderMonthView();
    });
    $("btnMonthPanelDay").addEventListener("click", () => {
      state.monthPanelMode = "day";
      renderMonthView();
    });

    $("searchInput").addEventListener("input", renderListView);
    $("chkUpcomingOnly").addEventListener("change", renderListView);
    $("chkMissingLinksOnly").addEventListener("change", renderListView);
    $("chkShowCancelled").addEventListener("change", renderListView);
    $("btnPreviewBoard").addEventListener("click", openPreviewModal);

    // Booking modal
    $("btnCloseBookingModal").addEventListener("click", requestCloseBookingModal);
    $("btnCancelForm").addEventListener("click", requestCloseBookingModal);
    $("bookingForm").addEventListener("input", saveBookingDraft);
    $("bookingForm").addEventListener("change", saveBookingDraft);
    $("bookingForm").addEventListener("submit", handleBookingSubmit);

    $("fPublishToBoard").addEventListener("change", () => {
      const on = $("fPublishToBoard").checked;
      $("boardFieldsWrap").classList.toggle("is-hidden", !on);
    });

    $("fCategory").addEventListener("change", () => {
      // Convenience: default off for internal meetings when creating a new booking
      if (!$("editBookingId").value && $("fCategory").value === "內部會議") {
        $("fPublishToBoard").checked = false;
        $("boardFieldsWrap").classList.add("is-hidden");
      }
    });

    $("btnAddSession").addEventListener("click", () => {
      const cur = collectFormSessions();
      const last = cur[cur.length - 1] || { room: state.rooms[0], date: todayIso(), startTime: "10:00", endTime: "12:00", note: "" };
      cur.push({
        id: "",
        isClicked: false,
        room: last.isCustom ? (last.room || "__CUSTOM__") : last.room,
        date: addDays(last.date || todayIso(), 2),
        startTime: last.startTime,
        endTime: last.endTime,
        note: ""
      });
      renderSessionRows(cur, Boolean($("editBookingId").value.trim()));
    });

    // Detail modal
    $("btnCloseDetail").addEventListener("click", closeDetailModal);
    $("btnEditFromDetail").addEventListener("click", () => {
      const b = state.bookings.find((x) => x.id === state.activeDetailId);
      closeDetailModal();
      if (b) openBookingModal({ booking: b });
    });
    $("btnCancelSingle").addEventListener("click", () => handleCancelBooking(false));
    $("btnCancelGroup").addEventListener("click", () => handleCancelBooking(true));

    // Preview modal
    $("btnClosePreview").addEventListener("click", () => $("previewModal").classList.add("is-hidden"));
    $("btnClosePreviewFoot").addEventListener("click", () => $("previewModal").classList.add("is-hidden"));
    $("btnCopyBoardCsv").addEventListener("click", async () => {
      const csv = toCsvString(Logic.groupBookingsForDashboard(state.bookings));
      try {
        await navigator.clipboard.writeText(csv);
        showToast("已複製 11 欄看板 CSV！");
      } catch {
        showToast("瀏覽器未能自動複製");
      }
    });

    // Settings modal
    $("btnCloseSettings").addEventListener("click", closeSettingsModal);
    $("btnCloseSettingsFoot").addEventListener("click", closeSettingsModal);
    $("btnTestAndSaveApi").addEventListener("click", handleSaveApiUrl);
    $("btnSaveBoardCsvUrl").addEventListener("click", handleSaveBoardCsvUrl);
    $("btnCopyAppsScript").addEventListener("click", handleCopyAppsScript);
    $("btnCopyShareUrl").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText($("sShareUrl").value);
        showToast("已複製同事免設定連結！");
      } catch {}
    });
    $("btnSaveLocalRooms").addEventListener("click", () => {
      const r1 = $("sRoom1").value.trim() || "示範活動室 A";
      const r2 = $("sRoom2").value.trim() || "示範活動室 B";
      const oldRooms = state.settings.rooms.slice();
      state.settings.rooms = [r1, r2];
      saveSettings();
      if (!isLiveMode()) {
        // Rename demo bookings cleanly to match new room names
        state.bookings = state.bookings.map((b) => {
          if (b.room === oldRooms[0]) return { ...b, room: r1 };
          if (b.room === oldRooms[1]) return { ...b, room: r2 };
          return b;
        });
        saveDemoBookings(state.bookings);
        state.rooms = [r1, r2];
        state.roomFilter = "ALL";
        renderAll();
      }
      showToast(`已儲存活動室名稱：${r1}、${r2}`);
    });

    // Backdrop click only for non-form modals, requiring mousedown+click on backdrop so text drag-selection cannot close them.
    // Form modals (#bookingModal, #boardStatusModal) must be closed via explicit ✕ / Cancel buttons to prevent accidental data loss.
    ["detailModal", "previewModal", "settingsModal"].forEach((id) => {
      const modalEl = $(id);
      let pressedOnBackdrop = false;
      modalEl.addEventListener("mousedown", (e) => {
        pressedOnBackdrop = e.target === modalEl;
      });
      modalEl.addEventListener("click", (e) => {
        if (pressedOnBackdrop && e.target === modalEl) {
          modalEl.classList.add("is-hidden");
        }
        pressedOnBackdrop = false;
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (e.isComposing || e.keyCode === 229) return;
      const activeTag = document.activeElement && document.activeElement.tagName;
      if (activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT") return;
      ["detailModal", "previewModal", "settingsModal"].forEach((id) => {
        $(id).classList.add("is-hidden");
      });
    });
  }

  bindStaticEvents();
  fetchLiveData();
})();
