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

  function findConflicts(candidateSessions, existingBookings, excludeBookingIds) {
    const excludeSet = new Set((excludeBookingIds || []).map((id) => String(id || "").trim()).filter(Boolean));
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

  function validateBookingPayload(payload, allowedRooms) {
    const errors = [];
    const p = payload || {};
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
        errors.push(`第 ${i + 1} 節：請選擇活動室`);
      } else if (rooms.length && !rooms.includes(room)) {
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

    // Intra-submission overlap guard
    for (let i = 0; i < normalizedSessions.length; i++) {
      for (let j = i + 1; j < normalizedSessions.length; j++) {
        const a = normalizedSessions[i];
        const b = normalizedSessions[j];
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
    const query = String(o.query || "").trim().toLowerCase();
    const includeCancelled = Boolean(o.includeCancelled);
    const fromDate = o.fromDate ? normalizeIsoDate(o.fromDate) : "";

    return list
      .filter((b) => {
        if (!b) return false;
        if (!includeCancelled && !isActiveBooking(b)) return false;
        if (room && room !== "ALL" && String(b.room || "").trim() !== room) return false;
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
    groupBookingsForDashboard
  };
});
