// Pure booking validation, overlap detection, calendar grid, and Event Dashboard sync helpers (UMD)
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.BookingLogic = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : window, function () {
  "use strict";

  const DASHBOARD_HEADERS = [
    "活動名稱", "日期", "時間", "地點", "分類",
    "總名額", "已報名", "海報連結", "報名連結", "簡介", "顯示"
  ];

  function parseMinutes(hhmm) {
    const s = String(hhmm || "").trim();
    const m = s.match(/^(\d{1,2}):(\d{2})$/);
    if (!m) return null;
    const hh = Number(m[1]);
    const mm = Number(m[2]);
    if (hh < 0 || hh > 23 || mm < 0 || mm > 59) return null;
    return hh * 60 + mm;
  }

  function formatMinutes(totalMins) {
    const hh = String(Math.floor(totalMins / 60)).padStart(2, "0");
    const mm = String(totalMins % 60).padStart(2, "0");
    return `${hh}:${mm}`;
  }

  function normalizeIsoDate(raw) {
    const s = String(raw || "").trim().replace(/\//g, "-");
    const m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (!m) return "";
    const y = Number(m[1]);
    const mo = Number(m[2]);
    const d = Number(m[3]);
    const dt = new Date(y, mo - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return "";
    return `${String(y).padStart(4, "0")}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  }

  function hasTimeOverlap(startA, endA, startB, endB) {
    const sA = parseMinutes(startA);
    const eA = parseMinutes(endA);
    const sB = parseMinutes(startB);
    const eB = parseMinutes(endB);
    if (sA === null || eA === null || sB === null || eB === null) return false;
    if (eA <= sA || eB <= sB) return false;
    return sA < eB && sB < eA;
  }

  function isActiveBooking(b) {
    const status = String((b && b.status) || "已確認").trim();
    return status !== "已取消" && status.toLowerCase() !== "cancelled";
  }

  function findConflicts(candidateSessions, existingBookings, excludeBookingIds, conflictCheckedRooms) {
    const excludeSet = new Set((excludeBookingIds || []).map((id) => String(id || "").trim()).filter(Boolean));
    const checkedSet = Array.isArray(conflictCheckedRooms) && conflictCheckedRooms.length
      ? new Set(conflictCheckedRooms.map((r) => String(r || "").trim()).filter(Boolean))
      : null;
    const active = (Array.isArray(existingBookings) ? existingBookings : []).filter(
      (b) => b && isActiveBooking(b) && !excludeSet.has(String(b.id || "").trim())
    );
    const candidates = Array.isArray(candidateSessions) ? candidateSessions : [];
    const conflicts = [];

    for (let i = 0; i < candidates.length; i++) {
      const c = candidates[i];
      const cRoom = String((c && c.room) || "").trim();
      const cDate = normalizeIsoDate(c && c.date);
      if (!cRoom || !cDate) continue;
      if (checkedSet && !checkedSet.has(cRoom)) continue;

      for (const ex of active) {
        if (String(ex.room || "").trim() !== cRoom) continue;
        if (normalizeIsoDate(ex.date) !== cDate) continue;
        if (hasTimeOverlap(c.startTime, c.endTime, ex.startTime, ex.endTime)) {
          conflicts.push({
            sessionIndex: i,
            candidate: c,
            existing: ex
          });
        }
      }
    }
    return conflicts;
  }

  function validateBookingPayload(payload, allowedRooms, opts) {
    const errors = [];
    const p = payload || {};
    const o = opts || {};
    const allowCustomVenue = Boolean(o.allowCustomVenue);
    const title = String(p.title || "").trim();
    const staff = String(p.staff || "").trim();
    const rooms = Array.isArray(allowedRooms) && allowedRooms.length ? allowedRooms : [];

    if (!title) errors.push("請填寫活動或借用名稱");
    if (!staff) errors.push("請填寫負責同事姓名");

    const rawSessions = Array.isArray(p.sessions) ? p.sessions : [];
    if (!rawSessions.length) {
      errors.push("請至少加入一個預約時段");
    }

    const normalizedSessions = [];
    for (let i = 0; i < rawSessions.length; i++) {
      const s = rawSessions[i] || {};
      const room = String(s.room || p.room || "").trim();
      const date = normalizeIsoDate(s.date);
      const sMin = parseMinutes(s.startTime);
      const eMin = parseMinutes(s.endTime);

      if (!room) {
        errors.push(`第 ${i + 1} 節：請選擇活動室或輸入活動地點`);
      } else if (!allowCustomVenue && rooms.length && !rooms.includes(room)) {
        errors.push(`第 ${i + 1} 節：無效活動室「${room}」`);
      }
      if (!date) {
        errors.push(`第 ${i + 1} 節：日期格式不正確`);
      }
      if (sMin === null || eMin === null) {
        errors.push(`第 ${i + 1} 節：請選擇有效的開始及結束時間`);
      } else if (eMin <= sMin) {
        errors.push(`第 ${i + 1} 節：結束時間必須遲於開始時間`);
      }

      if (room && date && sMin !== null && eMin !== null && eMin > sMin) {
        normalizedSessions.push({
          room,
          date,
          startTime: formatMinutes(sMin),
          endTime: formatMinutes(eMin),
          note: String(s.note || "").trim()
        });
      }
    }

    // Intra-submission overlap guard (only for conflict-checked indoor rooms when allowCustomVenue is enabled)
    for (let i = 0; i < normalizedSessions.length; i++) {
      for (let j = i + 1; j < normalizedSessions.length; j++) {
        const a = normalizedSessions[i];
        const b = normalizedSessions[j];
        if (allowCustomVenue && rooms.length && !rooms.includes(a.room)) continue;
        if (a.room === b.room && a.date === b.date && hasTimeOverlap(a.startTime, a.endTime, b.startTime, b.endTime)) {
          errors.push(`第 ${i + 1} 節與第 ${j + 1} 節在同一活動室（${a.room} ${a.date}）時段重疊`);
        }
      }
    }

    return {
      ok: errors.length === 0,
      errors,
      normalizedSessions
    };
  }

  function toIsoDate(dt) {
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
  }

  function parseIsoLocal(iso) {
    const clean = normalizeIsoDate(iso);
    if (!clean) return new Date();
    const [y, m, d] = clean.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  function buildWeekDates(anchorIso) {
    const dt = parseIsoLocal(anchorIso);
    const day = dt.getDay(); // 0=Sun..6=Sat
    const mondayOffset = day === 0 ? -6 : 1 - day;
    const monday = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + mondayOffset);
    const out = [];
    for (let i = 0; i < 7; i++) {
      out.push(toIsoDate(new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i)));
    }
    return out;
  }

  function buildMonthGrid(year, month1To12) {
    const first = new Date(year, month1To12 - 1, 1);
    const startDow = first.getDay(); // 0=Sun..6=Sat
    const start = new Date(year, month1To12 - 1, 1 - startDow);
    const cells = [];
    for (let i = 0; i < 42; i++) {
      const cur = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      cells.push({
        iso: toIsoDate(cur),
        inMonth: cur.getMonth() === month1To12 - 1,
        day: cur.getDate()
      });
    }
    return cells;
  }

  function filterBookingsForView(bookings, opts) {
    const list = Array.isArray(bookings) ? bookings : [];
    const o = opts || {};
    const room = String(o.room || "").trim();
    const configuredRooms = Array.isArray(o.configuredRooms) ? o.configuredRooms.map((r) => String(r || "").trim()) : [];
    const query = String(o.query || "").trim().toLowerCase();
    const includeCancelled = Boolean(o.includeCancelled);
    const fromDate = o.fromDate ? normalizeIsoDate(o.fromDate) : "";

    return list
      .filter((b) => {
        if (!b) return false;
        if (!includeCancelled && !isActiveBooking(b)) return false;
        if (room === "__OTHER__") {
          if (configuredRooms.includes(String(b.room || "").trim())) return false;
        } else if (room && room !== "ALL" && String(b.room || "").trim() !== room) {
          return false;
        }
        if (fromDate && normalizeIsoDate(b.date) < fromDate) return false;
        if (query) {
          const hay = `${b.title || ""} ${b.staff || ""} ${b.room || ""} ${b.category || ""} ${b.note || ""}`.toLowerCase();
          if (!hay.includes(query)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const dCmp = String(a.date || "").localeCompare(String(b.date || ""));
        if (dCmp !== 0) return dCmp;
        const tCmp = String(a.startTime || "").localeCompare(String(b.startTime || ""));
        if (tCmp !== 0) return tCmp;
        return String(a.room || "").localeCompare(String(b.room || ""));
      });
  }

  function sanitizeSheetText(value) {
    const s = String(value == null ? "" : value).trim();
    if (!s) return "";
    if (/^[=+\-@\t\r]/.test(s)) {
      return `'${s}`;
    }
    return s;
  }

  function isSafeHttpUrl(url) {
    const s = String(url || "").trim();
    return /^https?:\/\/[^\s]+$/i.test(s);
  }

  function mergeTimeOptions(baseOptions, extraTime) {
    const list = Array.isArray(baseOptions) ? baseOptions.slice() : [];
    const mins = parseMinutes(extraTime);
    if (mins === null) return list;
    const normalized = formatMinutes(mins);
    if (list.includes(normalized)) return list;
    list.push(normalized);
    list.sort((a, b) => (parseMinutes(a) || 0) - (parseMinutes(b) || 0));
    return list;
  }

  function groupBookingsForDashboard(bookings) {
    const list = (Array.isArray(bookings) ? bookings : []).filter(
      (b) => b && isActiveBooking(b) && (b.publishToBoard === true || b.publishToBoard === "是")
    );

    const groups = new Map();
    for (const b of list) {
      const key = String(b.groupId || b.id || `${b.title}_${b.date}_${b.startTime}`).trim();
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(b);
    }

    const rows = [DASHBOARD_HEADERS.slice()];
    const groupedEntries = [];

    for (const [, items] of groups.entries()) {
      items.sort((a, b) => {
        const dCmp = String(a.date || "").localeCompare(String(b.date || ""));
        return dCmp !== 0 ? dCmp : String(a.startTime || "").localeCompare(String(b.startTime || ""));
      });

      const lead = items[0];
      const uniqueRooms = Array.from(new Set(items.map((x) => String(x.room || "").trim()).filter(Boolean)));
      const location = uniqueRooms.join(" / ");

      const times = items.map((x) => `${x.startTime || ""}-${x.endTime || ""}`);
      const allSameTime = times.every((t) => t === times[0]);
      const anyNote = items.some((x) => String(x.note || "").trim() !== "");

      let dateCell = "";
      let timeCell = "";

      if (items.length === 1) {
        dateCell = lead.date || "";
        timeCell = lead.startTime && lead.endTime ? `${lead.startTime} - ${lead.endTime}` : (lead.startTime || "");
      } else if (allSameTime && !anyNote) {
        dateCell = items.map((x) => x.date).filter(Boolean).join(", ");
        timeCell = lead.startTime && lead.endTime ? `${lead.startTime} - ${lead.endTime}` : "";
      } else {
        dateCell = items
          .map((x) => {
            const tPart = x.startTime && x.endTime ? `${x.startTime}-${x.endTime}` : (x.startTime || "");
            const nPart = String(x.note || "").trim();
            return [x.date, tPart, nPart].filter(Boolean).join(" ");
          })
          .join("\n");
        timeCell = "";
      }

      groupedEntries.push({
        sortDate: lead.date || "9999-12-31",
        sortTime: lead.startTime || "99:99",
        row: [
          lead.title || "",
          dateCell,
          timeCell,
          location,
          lead.category || "社區活動",
          lead.capacity != null ? String(lead.capacity) : "",
          lead.registered != null ? String(lead.registered) : "",
          lead.posterUrl || "",
          lead.regUrl || "",
          lead.summary || "",
          "是"
        ]
      });
    }

    groupedEntries.sort((a, b) => {
      const dCmp = a.sortDate.localeCompare(b.sortDate);
      return dCmp !== 0 ? dCmp : a.sortTime.localeCompare(b.sortTime);
    });

    for (const g of groupedEntries) {
      rows.push(g.row);
    }
    return rows;
  }

  function roundHours(val) {
    return Math.round(val * 100) / 100;
  }

  function computeMonthlyStats(bookings, year, month1To12, rooms) {
    const monthKey = `${String(year).padStart(4, "0")}-${String(month1To12).padStart(2, "0")}`;
    const roomOrder = Array.isArray(rooms) && rooms.length ? rooms.slice() : [];
    const allActive = (Array.isArray(bookings) ? bookings : []).filter((b) => b && isActiveBooking(b));
    // Pre-aggregate group headcount/capacity across all sessions (handles cross-month groups where formula lives on month 1!)
    const globalGroupQuota = new Map();
    for (const b of allActive) {
      const gk = String(b.groupId || b.id || `${b.title}_${b.date}_${b.startTime}`).trim();
      const regN = Number(b.registered) > 0 ? Number(b.registered) : 0;
      const capN = Number(b.capacity) > 0 ? Number(b.capacity) : 0;
      if (!globalGroupQuota.has(gk)) {
        globalGroupQuota.set(gk, { registered: regN, capacity: capN });
      } else {
        const q = globalGroupQuota.get(gk);
        if (regN > q.registered) q.registered = regN;
        if (capN > q.capacity) q.capacity = capN;
      }
    }

    const activeInMonth = allActive
      .filter((b) => {
        const iso = normalizeIsoDate(b.date);
        return iso.startsWith(`${monthKey}-`);
      })
      .sort((a, b) => {
        const dCmp = normalizeIsoDate(a.date).localeCompare(normalizeIsoDate(b.date));
        return dCmp !== 0 ? dCmp : String(a.startTime || "").localeCompare(String(b.startTime || ""));
      });

    const roomMap = new Map();
    for (const r of roomOrder) {
      roomMap.set(r, { room: r, sessions: 0, hours: 0, publicSessions: 0, internalSessions: 0, sharePct: 0 });
    }

    const catMap = new Map();
    const staffMap = new Map();
    const seenGroups = new Map(); // groupId -> { publishToBoard, staff, category, registered, capacity }

    let totalHours = 0;
    const eventsList = [];

    for (const b of activeInMonth) {
      const sMin = parseMinutes(b.startTime);
      const eMin = parseMinutes(b.endTime);
      const durHours = (sMin !== null && eMin !== null && eMin > sMin) ? (eMin - sMin) / 60 : 0;
      totalHours += durHours;

      const roomName = String(b.room || "未指定活動室").trim();
      if (!roomMap.has(roomName)) {
        roomMap.set(roomName, { room: roomName, sessions: 0, hours: 0, publicSessions: 0, internalSessions: 0, sharePct: 0 });
      }
      const rEntry = roomMap.get(roomName);
      rEntry.sessions += 1;
      rEntry.hours += durHours;
      if (b.publishToBoard) rEntry.publicSessions += 1;
      else rEntry.internalSessions += 1;

      const catName = String(b.category || "未分類").trim();
      if (!catMap.has(catName)) {
        catMap.set(catName, { category: catName, sessions: 0, hours: 0, events: 0, _groups: new Set() });
      }
      const cEntry = catMap.get(catName);
      cEntry.sessions += 1;
      cEntry.hours += durHours;

      const staffName = String(b.staff || "未填寫").trim();
      if (!staffMap.has(staffName)) {
        staffMap.set(staffName, { staff: staffName, sessions: 0, hours: 0, events: 0, registered: 0, _groups: new Set() });
      }
      const stEntry = staffMap.get(staffName);
      stEntry.sessions += 1;
      stEntry.hours += durHours;

      const gKey = String(b.groupId || b.id || `${b.title}_${b.date}_${b.startTime}`).trim();
      cEntry._groups.add(gKey);
      stEntry._groups.add(gKey);

      const gq = globalGroupQuota.get(gKey) || { registered: 0, capacity: 0 };
      if (!seenGroups.has(gKey)) {
        seenGroups.set(gKey, {
          publishToBoard: Boolean(b.publishToBoard),
          staff: staffName,
          registered: b.publishToBoard ? gq.registered : 0,
          capacity: b.publishToBoard ? gq.capacity : 0
        });
      }

      eventsList.push({
        id: b.id,
        date: b.date,
        startTime: b.startTime,
        endTime: b.endTime,
        hours: roundHours(durHours),
        room: roomName,
        title: b.title,
        staff: staffName,
        category: catName,
        publishToBoard: Boolean(b.publishToBoard),
        registered: b.registered || "",
        capacity: b.capacity || "",
        note: b.note || ""
      });
    }

    let publicEvents = 0;
    let internalEvents = 0;
    let totalRegistered = 0;
    let totalCapacity = 0;
    for (const g of seenGroups.values()) {
      if (g.publishToBoard) publicEvents += 1;
      else internalEvents += 1;
      totalRegistered += g.registered;
      totalCapacity += g.capacity;
      if (staffMap.has(g.staff)) {
        staffMap.get(g.staff).registered += g.registered;
      }
    }

    const byRoom = Array.from(roomMap.values()).map((r) => ({
      ...r,
      hours: roundHours(r.hours),
      sharePct: totalHours > 0 ? Math.round((r.hours / totalHours) * 100) : 0
    }));

    const byCategory = Array.from(catMap.values())
      .map((c) => ({ category: c.category, sessions: c.sessions, hours: roundHours(c.hours), events: c._groups.size }))
      .sort((a, b) => b.hours - a.hours || b.sessions - a.sessions);

    const byStaff = Array.from(staffMap.values())
      .map((s) => ({ staff: s.staff, sessions: s.sessions, hours: roundHours(s.hours), events: s._groups.size, registered: s.registered }))
      .sort((a, b) => b.hours - a.hours || b.sessions - a.sessions);

    return {
      monthKey,
      totalSessions: activeInMonth.length,
      totalHours: roundHours(totalHours),
      totalEvents: seenGroups.size,
      publicEvents,
      internalEvents,
      totalRegistered,
      totalCapacity,
      byRoom,
      byCategory,
      byStaff,
      eventsList
    };
  }

  function csvEscape(cell) {
    const raw = cell == null ? "" : cell;
    const s = typeof raw === "number" ? String(raw) : sanitizeSheetText(raw);
    if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  }

  function buildMonthlyStatsCsv(stats, orgTitle) {
    const lines = [];
    const pushRow = (arr) => lines.push(arr.map(csvEscape).join(","));
    const titlePrefix = orgTitle ? `${orgTitle}・` : "";

    pushRow([`${titlePrefix}活動室月度使用統計報表 (${stats.monthKey})`]);
    pushRow([]);
    pushRow(["總覽項目", "數值"]);
    pushRow(["統計月份", stats.monthKey]);
    pushRow(["總借用場次", stats.totalSessions]);
    pushRow(["總使用時數（小時）", stats.totalHours]);
    pushRow(["獨立活動總數", stats.totalEvents]);
    pushRow(["公開街坊活動數", stats.publicEvents]);
    pushRow(["內部會議／非公開場次組數", stats.internalEvents]);
    pushRow(["總報名人次（已去重）", stats.totalRegistered]);
    pushRow([]);
    pushRow(["活動室統計", "場次", "總時數（小時）", "公開場次", "內部場次", "時數佔比 (%)"]);
    for (const r of stats.byRoom) {
      pushRow([r.room, r.sessions, r.hours, r.publicSessions, r.internalSessions, `${r.sharePct}%`]);
    }
    pushRow([]);
    pushRow(["活動分類", "活動數", "場次", "總時數（小時）"]);
    for (const c of stats.byCategory) {
      pushRow([c.category, c.events, c.sessions, c.hours]);
    }
    pushRow([]);
    pushRow(["負責同事", "活動數", "場次", "總時數（小時）", "累計報名人次"]);
    for (const s of stats.byStaff) {
      pushRow([s.staff, s.events, s.sessions, s.hours, s.registered]);
    }
    pushRow([]);
    pushRow(["日期", "開始時間", "結束時間", "時數", "活動室", "活動名稱", "分類", "負責同事", "公開上看板", "已報名", "總名額", "備註"]);
    for (const ev of stats.eventsList) {
      pushRow([
        ev.date, ev.startTime, ev.endTime, ev.hours, ev.room, ev.title,
        ev.category, ev.staff, ev.publishToBoard ? "是" : "否",
        ev.registered, ev.capacity, ev.note
      ]);
    }

    return "\uFEFF" + lines.join("\r\n");
  }

  function groupBookingsByActivity(bookings) {
    const list = Array.isArray(bookings) ? bookings : [];
    const map = new Map();

    for (const b of list) {
      if (!b) continue;
      const active = isActiveBooking(b);
      const baseKey = String(b.groupId || b.id || `${b.title}_${b.date}_${b.startTime}`).trim();
      const key = `${baseKey}::${active ? "1" : "0"}`;
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(b);
    }

    const groups = [];
    for (const [key, items] of map.entries()) {
      items.sort((a, b) => {
        const dCmp = String(a.date || "").localeCompare(String(b.date || ""));
        return dCmp !== 0 ? dCmp : String(a.startTime || "").localeCompare(String(b.startTime || ""));
      });
      const lead = items[0];
      const rooms = Array.from(new Set(items.map((x) => String(x.room || "").trim()).filter(Boolean)));
      const posterUrl = (items.find((x) => x.posterUrl) || {}).posterUrl || "";
      const regUrl = (items.find((x) => x.regUrl) || {}).regUrl || "";
      const capacity = (items.find((x) => String(x.capacity || "").trim() !== "") || {}).capacity || "";
      const registered = (items.find((x) => String(x.registered || "").trim() !== "") || {}).registered || "";

      groups.push({
        key,
        groupId: lead.groupId || lead.id,
        lead,
        sessions: items,
        rooms,
        posterUrl,
        regUrl,
        capacity,
        registered,
        active: isActiveBooking(lead)
      });
    }

    groups.sort((a, b) => {
      const dCmp = String(a.lead.date || "").localeCompare(String(b.lead.date || ""));
      if (dCmp !== 0) return dCmp;
      return String(a.lead.startTime || "").localeCompare(String(b.lead.startTime || ""));
    });
    return groups;
  }

  return {
    DASHBOARD_HEADERS,
    parseMinutes,
    formatMinutes,
    normalizeIsoDate,
    hasTimeOverlap,
    isActiveBooking,
    findConflicts,
    validateBookingPayload,
    toIsoDate,
    parseIsoLocal,
    buildWeekDates,
    buildMonthGrid,
    filterBookingsForView,
    sanitizeSheetText,
    isSafeHttpUrl,
    mergeTimeOptions,
    groupBookingsForDashboard,
    groupBookingsByActivity,
    computeMonthlyStats,
    buildMonthlyStatsCsv
  };
});
