// Official Hong Kong Public Holidays (2025-2027) sourced from HKSAR Government 1823 / Data.gov.hk (UMD)
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.HKHolidays = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : window, function () {
  "use strict";

  const HOLIDAY_LIST = [
    // 2025
    { date: "2025-01-01", zh: "一月一日", shortZh: "元旦", en: "The first day of January" },
    { date: "2025-01-29", zh: "農曆年初一", shortZh: "年初一", en: "Lunar New Year's Day" },
    { date: "2025-01-30", zh: "農曆年初二", shortZh: "年初二", en: "The second day of Lunar New Year" },
    { date: "2025-01-31", zh: "農曆年初三", shortZh: "年初三", en: "The third day of Lunar New Year" },
    { date: "2025-04-04", zh: "清明節", shortZh: "清明節", en: "Ching Ming Festival" },
    { date: "2025-04-18", zh: "耶穌受難節", shortZh: "受難節", en: "Good Friday" },
    { date: "2025-04-19", zh: "耶穌受難節翌日", shortZh: "受難節翌日", en: "The day following Good Friday" },
    { date: "2025-04-21", zh: "復活節星期一", shortZh: "復活節", en: "Easter Monday" },
    { date: "2025-05-01", zh: "勞動節", shortZh: "勞動節", en: "Labour Day" },
    { date: "2025-05-05", zh: "佛誕", shortZh: "佛誕", en: "The Birthday of the Buddha" },
    { date: "2025-05-31", zh: "端午節", shortZh: "端午節", en: "Tuen Ng Festival" },
    { date: "2025-07-01", zh: "香港特別行政區成立紀念日", shortZh: "特區成立日", en: "HKSAR Establishment Day" },
    { date: "2025-10-01", zh: "國慶日", shortZh: "國慶日", en: "National Day" },
    { date: "2025-10-07", zh: "中秋節翌日", shortZh: "中秋節翌日", en: "The day following Mid-Autumn Festival" },
    { date: "2025-10-29", zh: "重陽節", shortZh: "重陽節", en: "Chung Yeung Festival" },
    { date: "2025-12-25", zh: "聖誕節", shortZh: "聖誕節", en: "Christmas Day" },
    { date: "2025-12-26", zh: "聖誕節後第一個周日", shortZh: "聖誕節翌日", en: "The first weekday after Christmas Day" },

    // 2026
    { date: "2026-01-01", zh: "一月一日", shortZh: "元旦", en: "The first day of January" },
    { date: "2026-02-17", zh: "農曆年初一", shortZh: "年初一", en: "Lunar New Year's Day" },
    { date: "2026-02-18", zh: "農曆年初二", shortZh: "年初二", en: "The second day of Lunar New Year" },
    { date: "2026-02-19", zh: "農曆年初三", shortZh: "年初三", en: "The third day of Lunar New Year" },
    { date: "2026-04-03", zh: "耶穌受難節", shortZh: "受難節", en: "Good Friday" },
    { date: "2026-04-04", zh: "耶穌受難節翌日", shortZh: "受難節翌日", en: "The day following Good Friday" },
    { date: "2026-04-06", zh: "清明節翌日", shortZh: "清明節翌日", en: "The day following Ching Ming Festival" },
    { date: "2026-04-07", zh: "復活節星期一翌日", shortZh: "復活節翌日", en: "The day following Easter Monday" },
    { date: "2026-05-01", zh: "勞動節", shortZh: "勞動節", en: "Labour Day" },
    { date: "2026-05-25", zh: "佛誕翌日", shortZh: "佛誕翌日", en: "The day following the Birthday of the Buddha" },
    { date: "2026-06-19", zh: "端午節", shortZh: "端午節", en: "Tuen Ng Festival" },
    { date: "2026-07-01", zh: "香港特別行政區成立紀念日", shortZh: "特區成立日", en: "HKSAR Establishment Day" },
    { date: "2026-09-26", zh: "中秋節翌日", shortZh: "中秋節翌日", en: "The day following Mid-Autumn Festival" },
    { date: "2026-10-01", zh: "國慶日", shortZh: "國慶日", en: "National Day" },
    { date: "2026-10-19", zh: "重陽節翌日", shortZh: "重陽節翌日", en: "The day following Chung Yeung Festival" },
    { date: "2026-12-25", zh: "聖誕節", shortZh: "聖誕節", en: "Christmas Day" },
    { date: "2026-12-26", zh: "聖誕節後第一個周日", shortZh: "聖誕節翌日", en: "The first weekday after Christmas Day" },

    // 2027
    { date: "2027-01-01", zh: "一月一日", shortZh: "元旦", en: "The first day of January" },
    { date: "2027-02-06", zh: "農曆年初一", shortZh: "年初一", en: "Lunar New Year's Day" },
    { date: "2027-02-08", zh: "農曆年初三", shortZh: "年初三", en: "The third day of Lunar New Year" },
    { date: "2027-02-09", zh: "農曆年初四", shortZh: "年初四", en: "The fourth day of Lunar New Year" },
    { date: "2027-03-26", zh: "耶穌受難節", shortZh: "受難節", en: "Good Friday" },
    { date: "2027-03-27", zh: "耶穌受難節翌日", shortZh: "受難節翌日", en: "The day following Good Friday" },
    { date: "2027-03-29", zh: "復活節星期一", shortZh: "復活節", en: "Easter Monday" },
    { date: "2027-04-05", zh: "清明節", shortZh: "清明節", en: "Ching Ming Festival" },
    { date: "2027-05-01", zh: "勞動節", shortZh: "勞動節", en: "Labour Day" },
    { date: "2027-05-13", zh: "佛誕", shortZh: "佛誕", en: "The Birthday of the Buddha" },
    { date: "2027-06-09", zh: "端午節", shortZh: "端午節", en: "Tuen Ng Festival" },
    { date: "2027-07-01", zh: "香港特別行政區成立紀念日", shortZh: "特區成立日", en: "HKSAR Establishment Day" },
    { date: "2027-09-16", zh: "中秋節翌日", shortZh: "中秋節翌日", en: "The day following Mid-Autumn Festival" },
    { date: "2027-10-01", zh: "國慶日", shortZh: "國慶日", en: "National Day" },
    { date: "2027-10-08", zh: "重陽節", shortZh: "重陽節", en: "Chung Yeung Festival" },
    { date: "2027-12-25", zh: "聖誕節", shortZh: "聖誕節", en: "Christmas Day" },
    { date: "2027-12-27", zh: "聖誕節後第一個周日", shortZh: "聖誕節翌日", en: "The first weekday after Christmas Day" }
  ];

  const HOLIDAY_MAP = new Map(HOLIDAY_LIST.map((h) => [h.date, h]));

  function normalizeDateKey(raw) {
    const s = String(raw || "").trim().replace(/\//g, "-");
    const m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (m) {
      return `${m[1]}-${String(Number(m[2])).padStart(2, "0")}-${String(Number(m[3])).padStart(2, "0")}`;
    }
    const m8 = s.match(/^(\d{4})(\d{2})(\d{2})$/);
    if (m8) {
      return `${m8[1]}-${m8[2]}-${m8[3]}`;
    }
    return "";
  }

  function getHoliday(dateStr) {
    const key = normalizeDateKey(dateStr);
    if (!key) return null;
    const h = HOLIDAY_MAP.get(key);
    return h ? { ...h } : null;
  }

  function isPublicHoliday(dateStr) {
    const key = normalizeDateKey(dateStr);
    return Boolean(key && HOLIDAY_MAP.has(key));
  }

  function getHolidaysInMonth(year, month1To12) {
    const prefix = `${String(Number(year)).padStart(4, "0")}-${String(Number(month1To12)).padStart(2, "0")}-`;
    return HOLIDAY_LIST.filter((h) => h.date.startsWith(prefix)).map((h) => ({ ...h }));
  }

  function getAllHolidays() {
    return HOLIDAY_LIST.map((h) => ({ ...h }));
  }

  function getHolidayYears() {
    return Array.from(new Set(HOLIDAY_LIST.map((h) => Number(h.date.slice(0, 4))))).sort((a, b) => a - b);
  }

  return {
    getHoliday,
    isPublicHoliday,
    getHolidaysInMonth,
    getAllHolidays,
    getHolidayYears
  };
});
