(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.BoardLogic = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : window, function () {
  "use strict";

  const HKO_DESC = {
    50: "陽光充沛",
    51: "間有陽光",
    52: "短暫陽光",
    53: "間有陽光 · 幾陣驟雨",
    54: "短暫陽光 · 有驟雨",
    60: "多雲",
    61: "密雲",
    62: "微雨",
    63: "有雨",
    64: "大雨",
    65: "雷暴",
    70: "天色良好",
    71: "天色良好",
    72: "天色良好",
    73: "天色良好",
    74: "天色良好",
    75: "天色良好",
    76: "大致多雲",
    77: "天色大致良好",
    80: "大風",
    81: "乾燥",
    82: "潮濕",
    83: "有霧",
    84: "薄霧",
    85: "煙霞",
    90: "天氣炎熱",
    91: "天氣和暖",
    92: "天氣清涼",
    93: "天氣寒冷"
  };

  const HKO_DESC_EN = {
    50: "Sunny",
    51: "Sunny Periods",
    52: "Sunny Intervals",
    53: "Sunny & Showers",
    54: "Sunny Intervals & Showers",
    60: "Cloudy",
    61: "Overcast",
    62: "Light Rain",
    63: "Rain",
    64: "Heavy Rain",
    65: "Thunderstorms",
    70: "Fine",
    71: "Fine",
    72: "Fine",
    73: "Fine",
    74: "Fine",
    75: "Fine",
    76: "Mainly Cloudy",
    77: "Mainly Fine",
    80: "Windy",
    81: "Dry",
    82: "Humid",
    83: "Fog",
    84: "Mist",
    85: "Haze",
    90: "Hot",
    91: "Warm",
    92: "Cool",
    93: "Cold"
  };

  const HKO_DISTRICT_EN = {
    "屯門": "Tuen Mun",
    "香港天文台": "HK Observatory",
    "元朗公園": "Yuen Long",
    "天水圍": "Tin Shui Wai",
    "荃灣城門谷": "Tsuen Wan",
    "沙田": "Sha Tin",
    "大埔": "Tai Po",
    "將軍澳": "Tseung Kwan O",
    "黃大仙": "Wong Tai Sin",
    "深水埗": "Sham Shui Po",
    "赤鱲角": "Chek Lap Kok"
  };

  const CATEGORY_EN = {
    "社區活動": "Community",
    "工作坊": "Workshop",
    "健康生活": "Wellness",
    "講座": "Talk",
    "節日活動": "Festival",
    "內部會議": "Internal",
    "其他": "Other"
  };

  const WEEKDAY_EN_FROM_ZH = {
    "週日": "Sun",
    "週一": "Mon",
    "週二": "Tue",
    "週三": "Wed",
    "週四": "Thu",
    "週五": "Fri",
    "週六": "Sat"
  };

  function translateCategoryEn(cat) {
    const clean = String(cat || "").trim();
    if (!clean) return "Community";
    if (CATEGORY_EN[clean]) return CATEGORY_EN[clean];
    if (/工作坊|培訓|班|workshop/i.test(clean)) return "Workshop";
    if (/健康|運動|太極|瑜伽|養生|wellness/i.test(clean)) return "Wellness";
    if (/講座|分享|talk|seminar/i.test(clean)) return "Talk";
    if (/節日|同樂|festival|carnival/i.test(clean)) return "Festival";
    if (/社區|community/i.test(clean)) return "Community";
    if (/^[\x20-\x7E]+$/.test(clean)) return clean;
    return "Event";
  }

  function formatKmbDestEn(raw) {
    const s = String(raw || "").trim();
    if (!s) return "";
    return s
      .toLowerCase()
      .replace(/\b([a-z])/g, (ch) => ch.toUpperCase())
      .replace(/\bBbi\b/g, "BBI")
      .replace(/\bMtr\b/g, "MTR")
      .replace(/\bLph\b/g, "LPH")
      .replace(/\s+/g, " ");
  }

  function normalizeGoogleSheetCsvUrl(input) {
    let s = String(input || "").trim();
    if (!s) return "";
    // If someone pasted a full board URL containing ?sheet=..., unwrap the inner sheet URL first
    const sheetParamMatch = s.match(/[?&]sheet=([^&#]+)/i);
    if (sheetParamMatch && !/docs\.google\.com\/spreadsheets/i.test(s.split("?")[0])) {
      try {
        s = decodeURIComponent(sheetParamMatch[1]).trim();
      } catch {
        s = sheetParamMatch[1].trim();
      }
    }
    if (/output=csv/i.test(s) || /format=csv/i.test(s)) return s;

    // Separate hash fragment (#gid=...) before rewriting /pubhtml or /pub URLs
    const hashIdx = s.indexOf("#");
    const noHash = hashIdx >= 0 ? s.slice(0, hashIdx) : s;
    const hashPart = hashIdx >= 0 ? s.slice(hashIdx + 1) : "";
    const hashGidMatch = hashPart.match(/(?:^|&)gid=(\d+)/);

    if (/\/pubhtml(\?|$)/i.test(noHash) || /\/spreadsheets\/d\/e\/[a-zA-Z0-9_-]+\/pub(\?|$)/i.test(noHash)) {
      let base = noHash.replace(/\/pubhtml(\?|$)/i, "/pub$1");
      if (hashGidMatch && !/[?&]gid=\d+/.test(base)) {
        base += (base.includes("?") ? "&" : "?") + `gid=${hashGidMatch[1]}`;
      }
      if (/[?&]output=[^&]+/i.test(base)) {
        return base.replace(/([?&])output=[^&]+/i, "$1output=csv");
      }
      return base.includes("?") ? `${base}&output=csv` : `${base}?output=csv`;
    }
    if (/^[a-zA-Z0-9_-]{20,}$/.test(s)) {
      return `https://docs.google.com/spreadsheets/d/${s}/export?format=csv&gid=0`;
    }
    const m = s.match(/\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/);
    if (m && m[1] !== "e") {
      const gidMatch = s.match(/[#&?]gid=(\d+)/);
      const gid = gidMatch ? gidMatch[1] : "0";
      return `https://docs.google.com/spreadsheets/d/${m[1]}/export?format=csv&gid=${gid}`;
    }
    return s;
  }

  function parseCsv(text) {
    const clean = String(text || "").replace(/^\uFEFF/, "");
    const rows = [];
    let row = [];
    let field = "";
    let inQuotes = false;

    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if (inQuotes) {
        if (ch === '"') {
          if (clean[i + 1] === '"') {
            field += '"';
            i++;
          } else {
            inQuotes = false;
          }
        } else {
          field += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(field.trim());
        field = "";
      } else if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && clean[i + 1] === "\n") i++;
        row.push(field.trim());
        if (row.some((cell) => cell !== "")) rows.push(row);
        row = [];
        field = "";
      } else {
        field += ch;
      }
    }
    if (field !== "" || row.length) {
      row.push(field.trim());
      if (row.some((cell) => cell !== "")) rows.push(row);
    }
    return rows;
  }

  function normalizeDateStr(raw, fallbackYear) {
    const s = String(raw || "").trim().replace(/\//g, "-");
    const full = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (full) {
      return `${full[1]}-${full[2].padStart(2, "0")}-${full[3].padStart(2, "0")}`;
    }
    const shortMd = s.match(/^(\d{1,2})[-月](\d{1,2})日?/);
    if (shortMd) {
      const yr = fallbackYear || new Date().getFullYear();
      return `${yr}-${shortMd[1].padStart(2, "0")}-${shortMd[2].padStart(2, "0")}`;
    }
    return "";
  }

  function expandDateRange(startIso, endIso) {
    const out = [startIso];
    if (!endIso || endIso <= startIso) return out;
    const [sy, sm, sd] = startIso.split("-").map(Number);
    const [ey, em, ed] = endIso.split("-").map(Number);
    const startDt = new Date(sy, sm - 1, sd);
    const endDt = new Date(ey, em - 1, ed);
    const diffDays = Math.min(31, Math.round((endDt - startDt) / 86400000));
    for (let i = 1; i <= diffDays; i++) {
      const cur = new Date(sy, sm - 1, sd + i);
      out.push(
        `${cur.getFullYear()}-${String(cur.getMonth() + 1).padStart(2, "0")}-${String(cur.getDate()).padStart(2, "0")}`
      );
    }
    return out;
  }

  function parseEventSessions(rawDate, rawTime) {
    const dateStr = String(rawDate || "").trim();
    const timeStr = String(rawTime || "").trim();
    if (!dateStr) return { dates: [], sessions: [] };

    const rawTokens = dateStr
      .split(/[\r\n,，、;；]+/)
      .map((t) => t.trim())
      .filter(Boolean);

    const timeTokens = timeStr
      ? timeStr.split(/[\r\n,，;；]+/).map((t) => t.trim()).filter(Boolean)
      : [];

    const sessions = [];
    const dateSet = new Set();
    let lastYear = new Date().getFullYear();

    for (let idx = 0; idx < rawTokens.length; idx++) {
      const tok = rawTokens[idx];

      // 1. 檢查連續日期區間：2026-12-10 ~ 2026-12-12 / 至 / 到
      const rangeM = tok.match(
        /^(\d{4}[\/-]\d{1,2}[\/-]\d{1,2}|\d{1,2}[\/-月]\d{1,2}日?)\s*(?:~|～|至|到|–|—|\s-\s)\s*(\d{4}[\/-]\d{1,2}[\/-]\d{1,2}|\d{1,2}[\/-月]\d{1,2}日?)(.*)$/
      );
      if (rangeM) {
        const startIso = normalizeDateStr(rangeM[1], lastYear);
        if (!startIso) continue;
        lastYear = Number(startIso.slice(0, 4));
        const endIso = normalizeDateStr(rangeM[2], lastYear) || startIso;
        const rest = String(rangeM[3] || "").trim();
        const { time: inlineTime, note } = splitInlineTimeAndNote(rest);
        const fallbackTime = timeTokens.length === rawTokens.length ? timeTokens[idx] : timeStr;
        for (const d of expandDateRange(startIso, endIso)) dateSet.add(d);
        sessions.push({
          date: startIso,
          endDate: endIso > startIso ? endIso : "",
          time: inlineTime || fallbackTime || "待定",
          note
        });
        continue;
      }

      // 2. 單一日期（可連帶同行時間同場次備註，如 "2026-12-10 10:00-11:30 上午場"）
      const singleM = tok.match(
        /^(\d{4}[\/-]\d{1,2}[\/-]\d{1,2}|\d{1,2}[\/-月]\d{1,2}日?)(?:\s*(.*))?$/
      );
      if (!singleM) continue;
      const iso = normalizeDateStr(singleM[1], lastYear);
      if (!iso) continue;
      lastYear = Number(iso.slice(0, 4));
      const rest = String(singleM[2] || "").trim();
      const { time: inlineTime, note } = splitInlineTimeAndNote(rest);
      const fallbackTime = timeTokens.length === rawTokens.length ? timeTokens[idx] : timeStr;
      dateSet.add(iso);
      sessions.push({
        date: iso,
        endDate: "",
        time: inlineTime || fallbackTime || "待定",
        note
      });
    }

    sessions.sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
    const dates = Array.from(dateSet).sort();
    return { dates, sessions };
  }

  function splitInlineTimeAndNote(rest) {
    if (!rest) return { time: "", note: "" };
    const tm = rest.match(/^(\d{1,2}:\d{2}(?:\s*[-~～至–—]\s*\d{1,2}:\d{2})?)\s*(.*)$/);
    if (tm) {
      return {
        time: tm[1].trim(),
        note: String(tm[2] || "").replace(/^[\s(（]+|[\s)）]+$/g, "").trim()
      };
    }
    return { time: "", note: rest.replace(/^[\s(（]+|[\s)）]+$/g, "").trim() };
  }

  function getEventDates(ev) {
    if (!ev) return [];
    if (Array.isArray(ev.dates) && ev.dates.length) return ev.dates;
    return ev.date ? [ev.date] : [];
  }

  function getNextUpcomingDate(ev, todayIso) {
    const dates = getEventDates(ev);
    if (!dates.length) return "";
    const next = dates.find((d) => d >= todayIso);
    return next || dates[dates.length - 1];
  }

  function mapRowsToEvents(rows) {
    if (!Array.isArray(rows) || rows.length < 2) return [];
    const headers = rows[0].map((h) => String(h || "").toLowerCase().trim());
    const findCol = (excludeSet, ...keys) => {
      for (const k of keys) {
        const idx = headers.findIndex((h, i) => !excludeSet.has(i) && h.includes(k));
        if (idx >= 0) return idx;
      }
      return -1;
    };

    const empty = new Set();
    const iTitleEn = findCol(empty, "英文活動名稱", "title_en", "title en");
    const iLocEn = findCol(empty, "英文地點", "location_en", "location en");
    const iDescEn = findCol(empty, "英文簡介", "summary_en", "desc_en", "description_en");
    const enColsSet = new Set([iTitleEn, iLocEn, iDescEn].filter((i) => i >= 0));

    const iTitle = findCol(enColsSet, "活動名稱", "名稱", "title", "name");
    const iDate = findCol(enColsSet, "日期", "date");
    const iTime = findCol(enColsSet, "時間", "time");
    const iLoc = findCol(enColsSet, "地點", "location", "place");
    const iCat = findCol(enColsSet, "分類", "類別", "category", "type");
    const iCap = findCol(enColsSet, "總名額", "名額上限", "capacity", "total");
    const iReg = findCol(enColsSet, "已報名", "報名人數", "registered");
    const iRem = findCol(enColsSet, "尚餘", "剩餘", "remaining");
    const iPoster = findCol(enColsSet, "海報連結", "海報網址", "海報", "poster_url", "poster", "詳情連結");
    const iUrl = findCol(new Set([iPoster, iReg, ...enColsSet]), "報名連結", "報名網址", "報名表", "連結", "qr", "url", "link");
    const iDesc = findCol(enColsSet, "簡介", "備註", "說明", "desc", "note");
    const iShow = findCol(enColsSet, "顯示", "狀態", "show", "active");

    const list = [];
    for (let r = 1; r < rows.length; r++) {
      const cols = rows[r];
      const get = (idx) => (idx >= 0 && idx < cols.length ? String(cols[idx] || "").trim() : "");
      const showVal = get(iShow).toLowerCase();
      if (showVal === "false" || showVal === "0" || showVal === "否" || showVal === "隱藏") {
        continue;
      }
      const title = get(iTitle);
      const rawDateVal = get(iDate);
      const rawTimeVal = get(iTime);
      const { dates, sessions } = parseEventSessions(rawDateVal, rawTimeVal);
      if (!title || !dates.length) continue;

      const capRaw = get(iCap);
      const regRaw = get(iReg);
      const remRawStr = get(iRem);
      const capNum = capRaw !== "" ? parseInt(capRaw, 10) : NaN;
      const regNum = regRaw !== "" ? parseInt(regRaw, 10) : NaN;
      const remNum = remRawStr !== "" ? parseInt(remRawStr, 10) : NaN;

      const hasQuota = (!isNaN(capNum) && capNum > 0) || !isNaN(remNum);
      let capacity = !isNaN(capNum) && capNum > 0 ? capNum : null;
      let registered = !isNaN(regNum) && regNum >= 0 ? regNum : 0;
      const remainingOverride = !isNaN(remNum) ? Math.max(0, remNum) : null;

      if (hasQuota && isNaN(regNum) && remainingOverride !== null && capacity !== null) {
        registered = Math.max(0, capacity - remainingOverride);
      }

      list.push({
        title,
        titleEn: get(iTitleEn),
        date: dates[0],
        dates,
        sessions,
        time: rawTimeVal || (sessions[0] && sessions[0].time) || "待定",
        location: get(iLoc) || "活動室",
        locationEn: get(iLocEn),
        category: get(iCat) || "社區活動",
        hasQuota,
        capacity,
        registered,
        remainingOverride,
        posterUrl: get(iPoster),
        url: get(iUrl),
        description: get(iDesc),
        descriptionEn: get(iDescEn)
      });
    }

    list.sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
    return list;
  }

  function getRemaining(ev) {
    if (!ev || !ev.hasQuota) return null;
    if (typeof ev.remainingOverride === "number") return ev.remainingOverride;
    if (typeof ev.capacity === "number") return Math.max(0, ev.capacity - (ev.registered || 0));
    return null;
  }

  function selectDisplayEvents(events, todayIso, includePast) {
    if (!Array.isArray(events) || !events.length) return [];
    const sortByNext = (arr) =>
      [...arr].sort((a, b) => {
        const da = getNextUpcomingDate(a, todayIso);
        const db = getNextUpcomingDate(b, todayIso);
        return da.localeCompare(db) || String(a.time || "").localeCompare(String(b.time || ""));
      });

    if (includePast) return sortByNext(events);
    const upcoming = events.filter((e) => {
      const dates = getEventDates(e);
      return dates.some((d) => d >= todayIso);
    });
    return sortByNext(upcoming.length ? upcoming : events);
  }

  function paginateEvents(events, page, perPage) {
    const safePerPage = Math.max(1, Number(perPage) || 3);
    const list = Array.isArray(events) ? events : [];
    const totalPages = Math.max(1, Math.ceil(list.length / safePerPage));
    const safePage = Math.max(0, Math.min(totalPages - 1, Number(page) || 0));
    const startIdx = safePage * safePerPage;
    return {
      items: list.slice(startIdx, startIdx + safePerPage),
      page: safePage,
      totalPages,
      startIdx
    };
  }

  function extractWeatherSummary(rhr, fnd, warn, district, warnEn) {
    const target = district || "屯門";
    const tempList = (rhr && rhr.temperature && Array.isArray(rhr.temperature.data))
      ? rhr.temperature.data
      : [];
    const matched =
      tempList.find((d) => d.place === target) ||
      tempList.find((d) => d.place === "香港天文台") ||
      tempList[0] ||
      null;

    const iconCode = (rhr && Array.isArray(rhr.icon) && rhr.icon.length) ? Number(rhr.icon[0]) : 60;
    const humVal = rhr && rhr.humidity && Array.isArray(rhr.humidity.data) && rhr.humidity.data[0]
      ? `${rhr.humidity.data[0].value}%`
      : "--%";

    const warnValues = warn && typeof warn === "object" ? Object.values(warn) : [];
    const warnings = warnValues
      .map((w) => (w && (w.type || w.name)) || "")
      .filter(Boolean);

    const warnEnValues = warnEn && typeof warnEn === "object" ? Object.values(warnEn) : [];
    const warningsEn = warnEnValues.length
      ? warnEnValues.map((w) => (w && (w.type || w.name)) || "").filter(Boolean)
      : warnings;

    const fList = (fnd && Array.isArray(fnd.weatherForecast)) ? fnd.weatherForecast : [];
    const forecast = fList.slice(0, 9).map((d, idx) => {
      const shortWk = String(d.week || "").replace("星期", "週");
      const weekEn = WEEKDAY_EN_FROM_ZH[shortWk] || "";
      const dayLabel = idx === 0 ? "明日" : idx === 1 ? "後日" : shortWk || `第${idx + 1}日`;
      const dayLabelEn = idx === 0 ? "Tmr" : idx === 1 ? "Day 2" : weekEn || `D${idx + 1}`;
      const rawD = String(d.forecastDate || "");
      const iso = /^\d{8}$/.test(rawD)
        ? `${rawD.slice(0, 4)}-${rawD.slice(4, 6)}-${rawD.slice(6, 8)}`
        : "";
      const dateLabel = /^\d{8}$/.test(rawD)
        ? `${Number(rawD.slice(4, 6))}/${Number(rawD.slice(6, 8))}`
        : "";
      return {
        iso,
        dayLabel,
        dayLabelEn,
        dateLabel,
        week: shortWk,
        weekEn,
        icon: Number(d.ForecastIcon) || 60,
        min: d.forecastMintemp ? d.forecastMintemp.value : "--",
        max: d.forecastMaxtemp ? d.forecastMaxtemp.value : "--",
        weather: d.forecastWeather || ""
      };
    });

    const placeZh = matched ? matched.place : target;
    return {
      place: placeZh,
      placeEn: HKO_DISTRICT_EN[placeZh] || placeZh,
      temp: matched ? matched.value : "--",
      humidity: humVal,
      iconCode,
      desc: HKO_DESC[iconCode] || "香港即時天氣",
      descEn: HKO_DESC_EN[iconCode] || "HK Weather",
      warnings,
      warningsEn,
      forecast
    };
  }

  function formatHm(ms) {
    return new Intl.DateTimeFormat("zh-HK", {
      timeZone: "Asia/Hong_Kong",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).format(new Date(ms));
  }

  function extractKmbRouteEta(etaRows, route, nowMs, fallbackNote, zeroLabel, fallbackNoteEn, zeroLabelEn) {
    const targetRoute = String(route || "").toUpperCase();
    const list = Array.isArray(etaRows) ? etaRows : [];
    const matched = list.filter(
      (r) => String(r.route || "").toUpperCase() === targetRoute && String(r.dir || "").toUpperCase() === "O"
    );

    const dest = (matched[0] && matched[0].dest_tc) || "";
    const destEn = formatKmbDestEn(matched[0] && matched[0].dest_en);
    const validEtas = [];
    const seenTs = new Set();
    const zeroText = zeroLabel || "即將開出";
    const zeroTextEn = zeroLabelEn || "Departing";

    for (const r of matched) {
      if (!r.eta) continue;
      const ts = Date.parse(r.eta);
      if (isNaN(ts)) continue;
      const diffMins = Math.round((ts - nowMs) / 60000);
      if (diffMins < -1) continue;
      const key = `${diffMins}_${formatHm(ts)}`;
      if (seenTs.has(key)) continue;
      seenTs.add(key);
      const mins = Math.max(0, diffMins);
      validEtas.push({
        mins,
        hm: formatHm(ts),
        text: mins <= 0 ? zeroText : `${mins}分`,
        textEn: mins <= 0 ? zeroTextEn : `${mins}m`,
        rmk: r.rmk_tc || "",
        rmkEn: r.rmk_en || ""
      });
    }

    validEtas.sort((a, b) => a.mins - b.mins);
    const top = validEtas.slice(0, 3);
    const note = fallbackNote ? `（${fallbackNote}）` : "";
    const statusText = top.length ? "" : `暫無班次${note}`;
    const noteEn = fallbackNoteEn ? ` (${fallbackNoteEn})` : "";
    const statusTextEn = top.length ? "" : `No service${noteEn}`;

    return {
      operator: "KMB",
      route: targetRoute,
      dest,
      destEn,
      etas: top,
      statusText,
      statusTextEn
    };
  }

  function extractMtrK51Eta(scheduleJson, stopId, destLabel, destLabelEn) {
    const stops = (scheduleJson && Array.isArray(scheduleJson.busStop)) ? scheduleJson.busStop : [];
    const found = stops.find((s) => s.busStopId === stopId);
    const buses = (found && Array.isArray(found.bus)) ? found.bus : [];

    const etas = [];
    for (const b of buses) {
      const raw = String(b.arrivalTimeText || b.departureTimeText || "").trim();
      if (!raw) continue;
      let text = raw.replace(/\s+/g, "");
      let textEn = "";
      if (text.includes("即將到站") || text.includes("已離開") || /arriving|departing/i.test(raw)) {
        text = "即將到站";
        textEn = "Arriving";
      } else {
        text = text.replace("分鐘", "分");
        const numMatch = raw.match(/(\d+)/);
        textEn = numMatch ? `${numMatch[1]}m` : text;
      }
      etas.push({ text, textEn, mins: null, hm: "" });
      if (etas.length >= 2) break;
    }

    return {
      operator: "MTR",
      route: "K51",
      dest: destLabel || "",
      destEn: destLabelEn || "",
      etas,
      statusText: etas.length ? "" : "暫無班次",
      statusTextEn: etas.length ? "" : "No service"
    };
  }

  function resolveSyncFailureEvents(prevEvents, isLiveSheet, fallbackDemoEvents) {
    if (isLiveSheet && Array.isArray(prevEvents) && prevEvents.length > 0) {
      return { keptLive: true, events: prevEvents };
    }
    return { keptLive: false, events: Array.isArray(fallbackDemoEvents) ? fallbackDemoEvents : [] };
  }

  function buildQrSvgMarkup(url, qrcodeFn) {
    const cleanUrl = String(url || "").trim();
    if (!cleanUrl) return "";
    if (typeof qrcodeFn === "function") {
      try {
        const qr = qrcodeFn(0, "L");
        qr.addData(cleanUrl);
        qr.make();
        const rawSvg = qr.createSvgTag({ cellSize: 4, margin: 16, scalable: true });
        return rawSvg.replace("<svg ", '<svg shape-rendering="crispEdges" ');
      } catch {
        // fallback below
      }
    }
    return `<img src="https://api.qrserver.com/v1/create-qr-code/?size=280x280&ecc=L&qzone=4&data=${encodeURIComponent(cleanUrl)}" alt="QR Code" />`;
  }

  return {
    HKO_DESC,
    HKO_DESC_EN,
    HKO_DISTRICT_EN,
    CATEGORY_EN,
    translateCategoryEn,
    normalizeGoogleSheetCsvUrl,
    parseCsv,
    normalizeDateStr,
    parseEventSessions,
    getEventDates,
    getNextUpcomingDate,
    mapRowsToEvents,
    getRemaining,
    selectDisplayEvents,
    paginateEvents,
    extractWeatherSummary,
    extractKmbRouteEta,
    extractMtrK51Eta,
    resolveSyncFailureEvents,
    buildQrSvgMarkup
  };
});
