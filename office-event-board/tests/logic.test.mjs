import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const logic = require("../logic.js");

test("normalizeGoogleSheetCsvUrl handles IDs, edit URLs, and CSV URLs", () => {
  assert.equal(logic.normalizeGoogleSheetCsvUrl(""), "");
  assert.equal(
    logic.normalizeGoogleSheetCsvUrl("https://docs.google.com/spreadsheets/d/e/2PACX-abc/pub?output=csv"),
    "https://docs.google.com/spreadsheets/d/e/2PACX-abc/pub?output=csv"
  );
  assert.equal(
    logic.normalizeGoogleSheetCsvUrl("1AbCdEfGhIjKlMnOpQrStUvWxYz123456"),
    "https://docs.google.com/spreadsheets/d/1AbCdEfGhIjKlMnOpQrStUvWxYz123456/export?format=csv&gid=0"
  );
  assert.equal(
    logic.normalizeGoogleSheetCsvUrl("https://docs.google.com/spreadsheets/d/1AbCdEfGhIjKlMnOpQrStUv/edit#gid=9988"),
    "https://docs.google.com/spreadsheets/d/1AbCdEfGhIjKlMnOpQrStUv/export?format=csv&gid=9988"
  );
  assert.equal(
    logic.normalizeGoogleSheetCsvUrl("https://docs.google.com/spreadsheets/d/e/2PACX-abc123/pubhtml?gid=12345&single=true"),
    "https://docs.google.com/spreadsheets/d/e/2PACX-abc123/pub?gid=12345&single=true&output=csv"
  );
  assert.equal(
    logic.normalizeGoogleSheetCsvUrl("https://docs.google.com/spreadsheets/d/e/2PACX-abc123/pubhtml"),
    "https://docs.google.com/spreadsheets/d/e/2PACX-abc123/pub?output=csv"
  );
  assert.equal(
    logic.normalizeGoogleSheetCsvUrl("https://docs.google.com/spreadsheets/d/e/2PACX-abc123/pubhtml#gid=123"),
    "https://docs.google.com/spreadsheets/d/e/2PACX-abc123/pub?gid=123&output=csv"
  );
  assert.equal(
    logic.normalizeGoogleSheetCsvUrl("https://docs.google.com/spreadsheets/d/e/2PACX-abc123/pubhtml?gid=123&single=true#gid=123"),
    "https://docs.google.com/spreadsheets/d/e/2PACX-abc123/pub?gid=123&single=true&output=csv"
  );
  assert.equal(
    logic.normalizeGoogleSheetCsvUrl("https://docs.google.com/spreadsheets/d/e/2PACX-abc123/pub?output=html&gid=5"),
    "https://docs.google.com/spreadsheets/d/e/2PACX-abc123/pub?output=csv&gid=5"
  );
  assert.equal(
    logic.normalizeGoogleSheetCsvUrl(
      "https://melgo24.github.io/hin-ai-apps/office-event-board/?sheet=https%3A%2F%2Fdocs.google.com%2Fspreadsheets%2Fd%2Fe%2F2PACX-abc%2Fpub%3Fgid%3D0%26single%3Dtrue%26output%3Dcsv"
    ),
    "https://docs.google.com/spreadsheets/d/e/2PACX-abc/pub?gid=0&single=true&output=csv"
  );
});

test("mapRowsToEvents parses Poster URL, optional quota, legacy sheets, and hidden rows", () => {
  const csvWithPoster = [
    "活動名稱,日期,時間,地點,分類,總名額,已報名,海報連結,報名連結,簡介,顯示",
    "長者手機班,2026-12-10,10:00 - 11:30,地下活動室,工作坊,20,15,https://drive.google.com/poster1,https://forms.gle/reg1,歡迎帶手機參加,是",
    "社區茶聚,2026-12-12,14:30 - 16:00,多用途室,社區活動,,,,https://forms.gle/reg2,免報名名額限制,是",
    "隱藏活動,2026-12-13,15:00,活動室,其他,10,0,https://example.com/p,https://example.com/r,,否"
  ].join("\n");

  const rows = logic.parseCsv(csvWithPoster);
  const events = logic.mapRowsToEvents(rows);

  assert.equal(events.length, 2);
  assert.equal(events[0].title, "長者手機班");
  assert.equal(events[0].posterUrl, "https://drive.google.com/poster1");
  assert.equal(events[0].url, "https://forms.gle/reg1");
  assert.equal(events[0].hasQuota, true);
  assert.equal(events[0].capacity, 20);
  assert.equal(events[0].registered, 15);
  assert.equal(logic.getRemaining(events[0]), 5);

  // Blank quota + blank poster URL must cleanly disable quota badge & poster QR
  assert.equal(events[1].title, "社區茶聚");
  assert.equal(events[1].posterUrl, "");
  assert.equal(events[1].url, "https://forms.gle/reg2");
  assert.equal(events[1].hasQuota, false);
  assert.equal(events[1].capacity, null);
  assert.equal(logic.getRemaining(events[1]), null);

  // Legacy sheet without 海報連結 column must remain backward-compatible
  const legacyCsv = [
    "活動名稱,日期,時間,地點,分類,總名額,已報名,報名連結,簡介,顯示",
    "舊格式活動,2026/12/20,15:00,會議室,工作坊,30,30,https://forms.gle/legacy,測試,是"
  ].join("\n");
  const legacyEvents = logic.mapRowsToEvents(logic.parseCsv(legacyCsv));
  assert.equal(legacyEvents.length, 1);
  assert.equal(legacyEvents[0].date, "2026-12-20");
  assert.equal(legacyEvents[0].posterUrl, "");
  assert.equal(legacyEvents[0].hasQuota, true);
  assert.equal(logic.getRemaining(legacyEvents[0]), 0);
});

test("selectDisplayEvents filters past events and falls back when all events are past", () => {
  const list = [
    { title: "Past", date: "2026-12-01" },
    { title: "Today", date: "2026-12-07" },
    { title: "Future", date: "2026-12-15" }
  ];
  const upcoming = logic.selectDisplayEvents(list, "2026-12-07", false);
  assert.deepEqual(upcoming.map((e) => e.title), ["Today", "Future"]);

  const withPast = logic.selectDisplayEvents(list, "2026-12-07", true);
  assert.equal(withPast.length, 3);

  const allPastFallback = logic.selectDisplayEvents(
    [{ title: "Old 1", date: "2026-11-01" }, { title: "Old 2", date: "2026-11-05" }],
    "2026-12-07",
    false
  );
  assert.equal(allPastFallback.length, 2);
});

test("paginateEvents slices pages safely and wraps out-of-range page numbers", () => {
  const items = [1, 2, 3, 4, 5, 6, 7];
  const p0 = logic.paginateEvents(items, 0, 3);
  assert.deepEqual(p0.items, [1, 2, 3]);
  assert.equal(p0.page, 0);
  assert.equal(p0.totalPages, 3);

  const p2 = logic.paginateEvents(items, 2, 3);
  assert.deepEqual(p2.items, [7]);
  assert.equal(p2.startIdx, 6);

  const wrapped = logic.paginateEvents(items, 5, 3);
  assert.equal(wrapped.page, 2);
});

test("extractWeatherSummary prefers 屯門, falls back gracefully, and parses up to 9-day forecast + warnings", () => {
  const rhr = {
    icon: [51],
    temperature: { data: [{ place: "香港天文台", value: 23 }, { place: "屯門", value: 24 }] },
    humidity: { data: [{ value: 68 }] }
  };
  const fnd = {
    weatherForecast: [
      { forecastDate: "20261208", week: "星期二", ForecastIcon: 51, forecastMintemp: { value: 19 }, forecastMaxtemp: { value: 24 }, forecastWeather: "部分時間有陽光" },
      { forecastDate: "20261209", week: "星期三", ForecastIcon: 62, forecastMintemp: { value: 18 }, forecastMaxtemp: { value: 22 }, forecastWeather: "有微雨" },
      { forecastDate: "20261210", week: "星期四", ForecastIcon: 50, forecastMintemp: { value: 17 }, forecastMaxtemp: { value: 23 }, forecastWeather: "天晴乾燥" },
      { forecastDate: "20261211", week: "星期五", ForecastIcon: 60, forecastMintemp: { value: 18 }, forecastMaxtemp: { value: 23 }, forecastWeather: "多雲" },
      { forecastDate: "20261212", week: "星期六", ForecastIcon: 50, forecastMintemp: { value: 18 }, forecastMaxtemp: { value: 24 }, forecastWeather: "天晴" },
      { forecastDate: "20261213", week: "星期日", ForecastIcon: 51, forecastMintemp: { value: 19 }, forecastMaxtemp: { value: 24 }, forecastWeather: "間有陽光" },
      { forecastDate: "20261214", week: "星期一", ForecastIcon: 60, forecastMintemp: { value: 17 }, forecastMaxtemp: { value: 21 }, forecastWeather: "多雲" },
      { forecastDate: "20261215", week: "星期二", ForecastIcon: 62, forecastMintemp: { value: 16 }, forecastMaxtemp: { value: 20 }, forecastWeather: "微雨" },
      { forecastDate: "20261216", week: "星期三", ForecastIcon: 50, forecastMintemp: { value: 15 }, forecastMaxtemp: { value: 21 }, forecastWeather: "乾燥" }
    ]
  };

  const summary = logic.extractWeatherSummary(rhr, fnd, {}, "屯門");
  assert.equal(summary.place, "屯門");
  assert.equal(summary.temp, 24);
  assert.equal(summary.humidity, "68%");
  assert.equal(summary.warnings.length, 0);
  assert.equal(summary.forecast.length, 9);
  assert.equal(summary.forecast[0].dayLabel, "明日");
  assert.equal(summary.forecast[0].dateLabel, "12/8");
  assert.equal(summary.forecast[0].min, 19);
  assert.equal(summary.forecast[0].max, 24);
  assert.equal(summary.forecast[8].dayLabel, "週三");
  assert.equal(summary.forecast[8].dateLabel, "12/16");

  // Fallback when target district missing + active warning present
  const rhrNoTm = {
    icon: [64],
    temperature: { data: [{ place: "香港天文台", value: 21 }] },
    humidity: { data: [{ value: 89 }] }
  };
  const warn = { WRAIN: { name: "暴雨警告信號", type: "黃色暴雨警告信號" } };
  const fallback = logic.extractWeatherSummary(rhrNoTm, fnd, warn, "屯門");
  assert.equal(fallback.place, "香港天文台");
  assert.equal(fallback.temp, 21);
  assert.deepEqual(fallback.warnings, ["黃色暴雨警告信號"]);
});

test("extractKmbRouteEta filters outbound direction, computes minutes, and handles off-peak null eta cleanly", () => {
  const nowMs = Date.parse("2026-12-07T10:00:00+08:00");
  const rows253 = [
    { route: "253", dir: "O", dest_tc: "屯門公路轉車站(循環線)", eta: "2026-12-07T10:05:00+08:00", rmk_tc: "原定班次" },
    { route: "253", dir: "O", dest_tc: "屯門公路轉車站(循環線)", eta: "2026-12-07T10:20:30+08:00", rmk_tc: "" },
    { route: "253", dir: "I", dest_tc: "青發街簡約公屋", eta: "2026-12-07T10:02:00+08:00", rmk_tc: "" }
  ];
  const res253 = logic.extractKmbRouteEta(rows253, "253", nowMs, "全日服務");
  assert.equal(res253.route, "253");
  assert.equal(res253.dest, "屯門公路轉車站(循環線)");
  assert.equal(res253.etas.length, 2);
  assert.equal(res253.etas[0].mins, 5);
  assert.equal(res253.etas[0].text, "5分");
  assert.equal(res253.etas[1].mins, 21);

  // Off-peak route returning eta: null must never output NaN
  const rows52p = [
    { route: "52P", dir: "O", dest_tc: "旺角(柏景灣)", eta: null, rmk_tc: "" }
  ];
  const res52p = logic.extractKmbRouteEta(rows52p, "52P", nowMs, "平日早繁");
  assert.equal(res52p.etas.length, 0);
  assert.equal(res52p.statusText, "暫無班次（平日早繁）");

  // Intermediate stop zero-minute label supports custom text ("即將到站")
  const rows52x = [
    { route: "52X", dir: "O", dest_tc: "旺角(柏景灣)", eta: "2026-12-07T10:00:10+08:00", rmk_tc: "" }
  ];
  const res52x = logic.extractKmbRouteEta(rows52x, "52X", nowMs, "", "即將到站");
  assert.equal(res52x.etas[0].text, "即將到站");
});

test("extractMtrK51Eta extracts K51 arrival texts for specific stopId", () => {
  const schedule = {
    busStop: [
      {
        busStopId: "K51-D060",
        bus: [
          { arrivalTimeText: "即將到站/已離開", departureTimeText: "" },
          { arrivalTimeText: "11 分鐘", departureTimeText: "" }
        ]
      }
    ]
  };
  const res = logic.extractMtrK51Eta(schedule, "K51-D060", "富泰 (經屯門/兆康站)");
  assert.equal(res.route, "K51");
  assert.equal(res.operator, "MTR");
  assert.deepEqual(res.etas.map((e) => e.text), ["即將到站", "11分"]);
});

test("resolveSyncFailureEvents preserves existing live sheet events on transient network failure", () => {
  const liveEvents = [{ title: "真實社區活動", date: "2026-12-20" }];
  const demoEvents = [{ title: "示範活動", date: "2026-12-10" }];

  const kept = logic.resolveSyncFailureEvents(liveEvents, true, demoEvents);
  assert.equal(kept.keptLive, true);
  assert.deepEqual(kept.events, liveEvents);

  const initialFail = logic.resolveSyncFailureEvents([], false, demoEvents);
  assert.equal(initialFail.keptLive, false);
  assert.deepEqual(initialFail.events, demoEvents);
});

test("parseEventSessions supports multi-date shared time, inline date+time lines, paired lists, and date ranges", () => {
  // 1. Multiple dates sharing one time
  const multiShared = logic.parseEventSessions("2026-12-08, 2026-12-15、2026-12-22", "09:00 - 10:00");
  assert.deepEqual(multiShared.dates, ["2026-12-08", "2026-12-15", "2026-12-22"]);
  assert.equal(multiShared.sessions.length, 3);
  assert.equal(multiShared.sessions[1].time, "09:00 - 10:00");

  // 2. Inline date + different times (multiline cell inside one poster row)
  const inlineMulti = logic.parseEventSessions(
    "2026-12-10 10:00-11:30 上午場\n2026-12-12 14:30-16:00 下午場",
    ""
  );
  assert.deepEqual(inlineMulti.dates, ["2026-12-10", "2026-12-12"]);
  assert.equal(inlineMulti.sessions.length, 2);
  assert.equal(inlineMulti.sessions[0].time, "10:00-11:30");
  assert.equal(inlineMulti.sessions[0].note, "上午場");
  assert.equal(inlineMulti.sessions[1].time, "14:30-16:00");
  assert.equal(inlineMulti.sessions[1].note, "下午場");

  // 3. Paired multi-date and multi-time columns
  const paired = logic.parseEventSessions("2026-12-10; 2026-12-14", "10:00-11:00; 15:00-16:30");
  assert.deepEqual(paired.dates, ["2026-12-10", "2026-12-14"]);
  assert.equal(paired.sessions[0].time, "10:00-11:00");
  assert.equal(paired.sessions[1].time, "15:00-16:30");

  // 4. Date range expands all calendar dates cleanly
  const ranged = logic.parseEventSessions("2026-12-10 ~ 2026-12-12", "11:00 - 17:00");
  assert.deepEqual(ranged.dates, ["2026-12-10", "2026-12-11", "2026-12-12"]);
  assert.equal(ranged.sessions.length, 1);
  assert.equal(ranged.sessions[0].date, "2026-12-10");
  assert.equal(ranged.sessions[0].endDate, "2026-12-12");
});

test("selectDisplayEvents keeps partially past multi-date poster and sorts by next upcoming date", () => {
  const csv = [
    "活動名稱,日期,時間,地點,分類,總名額,已報名,海報連結,報名連結,簡介,顯示",
    '"多場太極海報","2026-12-01 09:00-10:00\n2026-12-15 09:00-10:00","",平台花園,健康生活,20,10,https://example.com/p1,https://example.com/r1,兩堂,是',
    '"單場較早活動","2026-12-10","14:00-15:00",活動室,工作坊,15,5,https://example.com/p2,https://example.com/r2,單場,是',
    '"全過期海報","2026-11-20, 2026-11-25","10:00-11:00",活動室,社區活動,,,https://example.com/p3,https://example.com/r3,已完,是'
  ].join("\n");

  const events = logic.mapRowsToEvents(logic.parseCsv(csv));
  const shown = logic.selectDisplayEvents(events, "2026-12-07", false);

  assert.equal(shown.length, 2);
  assert.equal(shown[0].title, "單場較早活動");
  assert.equal(shown[1].title, "多場太極海報");
  assert.equal(logic.getNextUpcomingDate(shown[1], "2026-12-07"), "2026-12-15");
});

test("buildQrSvgMarkup uses L error correction, 4-module ISO quiet zone (margin=16), and crispEdges", () => {
  let capturedEcc = "";
  let capturedOpts = null;
  const fakeQrcode = (_type, ecc) => {
    capturedEcc = ecc;
    return {
      addData() {},
      make() {},
      createSvgTag(opts) {
        capturedOpts = opts;
        return '<svg viewBox="0 0 148 148"><rect width="100%" height="100%" fill="white"/><path d="M16,16l4,0" fill="black"/></svg>';
      }
    };
  };

  const svg = logic.buildQrSvgMarkup("https://forms.gle/demo-senior-phone", fakeQrcode);
  assert.equal(capturedEcc, "L");
  assert.equal(capturedOpts.cellSize, 4);
  assert.equal(capturedOpts.margin, 16);
  assert.equal(capturedOpts.scalable, true);
  assert.ok(svg.includes('shape-rendering="crispEdges"'));
});

test("bilingual support: mapRowsToEvents parses EN cols without hijacking ZH cols, and weather/bus helpers emit EN fields", () => {
  const csv = [
    "活動名稱,日期,時間,地點,分類,總名額,已報名,海報連結,報名連結,簡介,顯示,英文活動名稱,英文地點,英文簡介",
    '"社區健康檢查日","2026-12-20","10:00 - 12:00","社區中心","健康生活",40,12,https://example.com/p,https://example.com/r,"免費量血壓",是,"Community Health Check Day","Community Centre","Free BP screening"'
  ].join("\n");

  const events = logic.mapRowsToEvents(logic.parseCsv(csv));
  assert.equal(events.length, 1);
  assert.equal(events[0].title, "社區健康檢查日");
  assert.equal(events[0].titleEn, "Community Health Check Day");
  assert.equal(events[0].location, "社區中心");
  assert.equal(events[0].locationEn, "Community Centre");
  assert.equal(events[0].description, "免費量血壓");
  assert.equal(events[0].descriptionEn, "Free BP screening");
  assert.equal(logic.translateCategoryEn(events[0].category), "Wellness");

  // Weather bilingual check
  const wSum = logic.extractWeatherSummary(
    { icon: [50], temperature: { data: [{ place: "屯門", value: 25 }] }, humidity: { data: [{ value: 65 }] } },
    { weatherForecast: [{ forecastDate: "20261215", week: "星期二", ForecastIcon: 50, forecastMintemp: { value: 18 }, forecastMaxtemp: { value: 24 } }] },
    { WTCPRE8: { name: "熱帶氣旋警告", type: "八號風球" } },
    "屯門",
    { WTCPRE8: { name: "Tropical Cyclone Warning", type: "Signal No. 8" } }
  );
  assert.equal(wSum.placeEn, "Tuen Mun");
  assert.equal(wSum.descEn, "Sunny");
  assert.deepEqual(wSum.warningsEn, ["Signal No. 8"]);
  assert.equal(wSum.forecast[0].dayLabelEn, "Tmr");

  // Bus bilingual check (KMB dest_en + MTR K51)
  const nowMs = Date.parse("2026-12-07T10:00:00+08:00");
  const kmb = logic.extractKmbRouteEta(
    [{ route: "253", dir: "O", dest_tc: "屯門公路轉車站(循環線)", dest_en: "TUEN MUN ROAD BBI (CIRCULAR)", eta: "2026-12-07T10:04:00+08:00", rmk_tc: "", rmk_en: "Scheduled" }],
    "253",
    nowMs,
    "全日循環線",
    "即將開出",
    "Daily Circular",
    "Departing"
  );
  assert.equal(kmb.destEn, "Tuen Mun Road BBI (Circular)");
  assert.equal(kmb.etas[0].textEn, "4m");
  assert.equal(kmb.etas[0].rmkEn, "Scheduled");

  const mtr = logic.extractMtrK51Eta(
    { busStop: [{ busStopId: "K51-D055", bus: [{ arrivalTimeText: "即將到站/已離開" }, { arrivalTimeText: "9 分鐘" }] }] },
    "K51-D055",
    "富泰",
    "Fu Tai"
  );
  assert.equal(mtr.destEn, "Fu Tai");
  assert.deepEqual(mtr.etas.map((e) => e.textEn), ["Arriving", "9m"]);
});
