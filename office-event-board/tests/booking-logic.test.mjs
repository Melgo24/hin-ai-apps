import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const boardLogic = require("../logic.js");
const bookingLogic = require("../booking/booking-logic.js");

test("parseMinutes & hasTimeOverlap allow back-to-back slots and reject true overlaps", () => {
  assert.equal(bookingLogic.parseMinutes("09:30"), 570);
  assert.equal(bookingLogic.parseMinutes("23:59"), 1439);
  assert.equal(bookingLogic.parseMinutes("25:00"), null);
  assert.equal(bookingLogic.parseMinutes("bad"), null);

  // Back-to-back is allowed
  assert.equal(bookingLogic.hasTimeOverlap("10:00", "12:00", "12:00", "14:00"), false);
  assert.equal(bookingLogic.hasTimeOverlap("12:00", "14:00", "10:00", "12:00"), false);

  // Overlapping by 1 min or contained inside must be rejected
  assert.equal(bookingLogic.hasTimeOverlap("10:00", "12:00", "11:59", "13:00"), true);
  assert.equal(bookingLogic.hasTimeOverlap("10:00", "14:00", "11:00", "12:00"), true);
  assert.equal(bookingLogic.hasTimeOverlap("10:00", "12:00", "10:00", "12:00"), true);
});

test("findConflicts checks same room & date, ignores cancelled and self-excluded IDs", () => {
  const existing = [
    {
      id: "BK-1",
      title: "長者手機班",
      room: "活動室 A",
      date: "2026-12-10",
      startTime: "10:00",
      endTime: "12:00",
      staff: "阿文",
      status: "已確認"
    },
    {
      id: "BK-2",
      title: "已取消會議",
      room: "活動室 A",
      date: "2026-12-10",
      startTime: "14:00",
      endTime: "16:00",
      staff: "阿美",
      status: "已取消"
    }
  ];

  // Different room on same date & time -> no conflict
  assert.equal(
    bookingLogic.findConflicts(
      [{ room: "活動室 B", date: "2026-12-10", startTime: "10:30", endTime: "11:30" }],
      existing
    ).length,
    0
  );

  // Same room overlapping active booking -> conflict reported
  const conflicts = bookingLogic.findConflicts(
    [{ room: "活動室 A", date: "2026-12-10", startTime: "11:00", endTime: "13:00" }],
    existing
  );
  assert.equal(conflicts.length, 1);
  assert.equal(conflicts[0].existing.id, "BK-1");

  // Editing BK-1 itself excludes BK-1 from conflict
  assert.equal(
    bookingLogic.findConflicts(
      [{ room: "活動室 A", date: "2026-12-10", startTime: "10:30", endTime: "12:30" }],
      existing,
      ["BK-1"]
    ).length,
    0
  );

  // Booking over cancelled slot -> allowed
  assert.equal(
    bookingLogic.findConflicts(
      [{ room: "活動室 A", date: "2026-12-10", startTime: "14:00", endTime: "15:30" }],
      existing
    ).length,
    0
  );
});

test("validateBookingPayload validates required fields, end > start, and intra-submission self-overlap", () => {
  const rooms = ["活動室 A", "活動室 B"];

  const bad = bookingLogic.validateBookingPayload(
    {
      title: "",
      staff: "",
      sessions: [{ room: "活動室 A", date: "2026-12-10", startTime: "14:00", endTime: "13:00" }]
    },
    rooms
  );
  assert.equal(bad.ok, false);
  assert.ok(bad.errors.length >= 3);

  // Intra-submission overlap (two sessions in same room overlapping)
  const selfOverlap = bookingLogic.validateBookingPayload(
    {
      title: "雙節測試",
      staff: "Hin",
      sessions: [
        { room: "活動室 A", date: "2026-12-10", startTime: "10:00", endTime: "12:00" },
        { room: "活動室 A", date: "2026-12-10", startTime: "11:30", endTime: "13:00" }
      ]
    },
    rooms
  );
  assert.equal(selfOverlap.ok, false);
  assert.ok(selfOverlap.errors.some((e) => e.includes("重疊")));

  // Valid multi-session booking
  const good = bookingLogic.validateBookingPayload(
    {
      title: "聖誕手工班",
      staff: "阿明",
      category: "工作坊",
      publishToBoard: true,
      capacity: "20",
      registered: "5",
      sessions: [
        { room: "活動室 A", date: "2026-12-10", startTime: "10:00", endTime: "11:30", note: "第一節" },
        { room: "活動室 A", date: "2026-12-12", startTime: "14:30", endTime: "16:00", note: "第二節" }
      ]
    },
    rooms
  );
  assert.equal(good.ok, true);
  assert.equal(good.normalizedSessions.length, 2);
});

test("buildWeekDates & buildMonthGrid produce accurate ISO date calendars", () => {
  // 2026-12-08 is Tuesday -> week starts Monday 2026-12-07 and ends Sunday 2026-12-13
  const week = bookingLogic.buildWeekDates("2026-12-08");
  assert.deepEqual(week, [
    "2026-12-07",
    "2026-12-08",
    "2026-12-09",
    "2026-12-10",
    "2026-12-11",
    "2026-12-12",
    "2026-12-13"
  ]);

  const month = bookingLogic.buildMonthGrid(2026, 12);
  assert.equal(month.length, 42);
  const dec1 = month.find((c) => c.iso === "2026-12-01");
  const dec31 = month.find((c) => c.iso === "2026-12-31");
  assert.equal(dec1.inMonth, true);
  assert.equal(dec31.inMonth, true);
});

test("groupBookingsForDashboard merges multi-session events and round-trips cleanly into BoardLogic.mapRowsToEvents", () => {
  const bookings = [
    // Two-session public workshop with different times -> should merge into 1 poster row
    {
      id: "BK-1",
      groupId: "GRP-PHONE",
      title: "長者智能手機實用班",
      room: "活動室 A",
      date: "2026-12-10",
      startTime: "10:00",
      endTime: "11:30",
      staff: "阿文",
      category: "工作坊",
      capacity: "24",
      registered: "18",
      posterUrl: "https://example.com/poster-phone",
      regUrl: "https://forms.gle/phone",
      summary: "帶手機出席",
      publishToBoard: true,
      status: "已確認",
      note: "初階班"
    },
    {
      id: "BK-2",
      groupId: "GRP-PHONE",
      title: "長者智能手機實用班",
      room: "活動室 A",
      date: "2026-12-12",
      startTime: "14:30",
      endTime: "16:00",
      staff: "阿文",
      category: "工作坊",
      capacity: "24",
      registered: "18",
      posterUrl: "https://example.com/poster-phone",
      regUrl: "https://forms.gle/phone",
      summary: "帶手機出席",
      publishToBoard: true,
      status: "已確認",
      note: "進階班"
    },
    // Internal meeting (publishToBoard = false) -> excluded from dashboard
    {
      id: "BK-3",
      groupId: "GRP-MEET",
      title: "職員例會",
      room: "活動室 B",
      date: "2026-12-11",
      startTime: "09:30",
      endTime: "11:00",
      staff: "IC",
      category: "內部會議",
      publishToBoard: false,
      status: "已確認"
    },
    // Cancelled public event -> excluded from dashboard
    {
      id: "BK-4",
      groupId: "GRP-CANCEL",
      title: "已取消茶聚",
      room: "活動室 B",
      date: "2026-12-14",
      startTime: "15:00",
      endTime: "16:30",
      staff: "阿美",
      category: "社區活動",
      publishToBoard: true,
      status: "已取消"
    },
    // Multi-day same-time public event -> comma-joined dates + shared time
    {
      id: "BK-5",
      groupId: "GRP-TAICHI",
      title: "太極班",
      room: "活動室 B",
      date: "2026-12-15",
      startTime: "09:00",
      endTime: "10:00",
      staff: "阿強",
      category: "健康生活",
      capacity: "20",
      registered: "12",
      publishToBoard: true,
      status: "已確認"
    },
    {
      id: "BK-6",
      groupId: "GRP-TAICHI",
      title: "太極班",
      room: "活動室 B",
      date: "2026-12-18",
      startTime: "09:00",
      endTime: "10:00",
      staff: "阿強",
      category: "健康生活",
      capacity: "20",
      registered: "12",
      publishToBoard: true,
      status: "已確認"
    }
  ];

  const sheetTable = bookingLogic.groupBookingsForDashboard(bookings);
  // Header + 2 public grouped events
  assert.equal(sheetTable.length, 3);
  assert.deepEqual(sheetTable[0], [
    "活動名稱", "日期", "時間", "地點", "分類", "總名額", "已報名", "海報連結", "報名連結", "簡介", "顯示"
  ]);

  // Round-trip directly through office-event-board's BoardLogic.mapRowsToEvents!
  const parsed = boardLogic.mapRowsToEvents(sheetTable);
  assert.equal(parsed.length, 2);
  assert.equal(parsed[0].title, "長者智能手機實用班");
  assert.deepEqual(parsed[0].dates, ["2026-12-10", "2026-12-12"]);
  assert.equal(parsed[0].sessions[0].time, "10:00-11:30");
  assert.equal(parsed[0].sessions[0].note, "初階班");
  assert.equal(parsed[0].sessions[1].time, "14:30-16:00");
  assert.equal(parsed[0].capacity, 24);
  assert.equal(parsed[0].registered, 18);

  assert.equal(parsed[1].title, "太極班");
  assert.deepEqual(parsed[1].dates, ["2026-12-15", "2026-12-18"]);
  assert.equal(parsed[1].sessions[0].time, "09:00 - 10:00");
});

test("sanitizeSheetText guards against leading formula characters without corrupting normal text", () => {
  assert.equal(bookingLogic.sanitizeSheetText("=HYPERLINK(\"bad\")"), "'=HYPERLINK(\"bad\")");
  assert.equal(bookingLogic.sanitizeSheetText("+cmd"), "'+cmd");
  assert.equal(bookingLogic.sanitizeSheetText("長者茶聚 (活動室 A)"), "長者茶聚 (活動室 A)");
  assert.equal(bookingLogic.sanitizeSheetText("https://forms.gle/abc"), "https://forms.gle/abc");
});

test("isSafeHttpUrl rejects javascript: and data: URIs and accepts http/https only", () => {
  assert.equal(bookingLogic.isSafeHttpUrl("https://forms.gle/demo"), true);
  assert.equal(bookingLogic.isSafeHttpUrl("http://example.com/poster"), true);
  assert.equal(bookingLogic.isSafeHttpUrl("javascript:alert(1)"), false);
  assert.equal(bookingLogic.isSafeHttpUrl("  JAVASCRIPT:alert(1) "), false);
  assert.equal(bookingLogic.isSafeHttpUrl("data:text/html,<script>"), false);
  assert.equal(bookingLogic.isSafeHttpUrl(""), false);
});

test("mergeTimeOptions preserves non-30-min times like 15:40 in sorted order", () => {
  const base = ["14:00", "14:30", "15:00", "15:30", "16:00"];
  assert.deepEqual(bookingLogic.mergeTimeOptions(base, "15:40"), ["14:00", "14:30", "15:00", "15:30", "15:40", "16:00"]);
  assert.deepEqual(bookingLogic.mergeTimeOptions(base, "15:30"), base);
  assert.deepEqual(bookingLogic.mergeTimeOptions(base, "bad"), base);
});

test("computeMonthlyStats calculates room hours, deduplicates multi-session headcount, ignores cancelled & other months, and exports BOM CSV", () => {
  const rooms = ["東華服務站(3座地下)", "東華三院社區中心(3座地下)"];
  const bookings = [
    // 2-session public workshop in Dec (1.5h + 1.5h = 3h), registered=18 counted ONCE per group!
    {
      id: "B1", groupId: "G1", title: "長者手機班", room: rooms[0],
      date: "2026-12-10", startTime: "10:00", endTime: "11:30",
      staff: "阿文", category: "工作坊", capacity: "24", registered: "18",
      publishToBoard: true, status: "已確認"
    },
    {
      id: "B2", groupId: "G1", title: "長者手機班", room: rooms[0],
      date: "2026-12-12", startTime: "14:30", endTime: "16:00",
      staff: "阿文", category: "工作坊", capacity: "24", registered: "18",
      publishToBoard: true, status: "已確認"
    },
    // Internal meeting in Dec (2h)
    {
      id: "B3", groupId: "G2", title: "職員例會", room: rooms[1],
      date: "2026-12-15", startTime: "09:00", endTime: "11:00",
      staff: "IC", category: "內部會議", capacity: "", registered: "",
      publishToBoard: false, status: "已確認"
    },
    // Cancelled booking in Dec -> must be excluded
    {
      id: "B4", groupId: "G3", title: "已取消講座", room: rooms[1],
      date: "2026-12-18", startTime: "14:00", endTime: "16:00",
      staff: "阿美", category: "講座", capacity: "30", registered: "10",
      publishToBoard: true, status: "已取消"
    },
    // Different month (Jan 2027) -> must be excluded from 2026-12
    {
      id: "B5", groupId: "G4", title: "新年茶聚", room: rooms[0],
      date: "2027-01-05", startTime: "10:00", endTime: "12:00",
      staff: "阿文", category: "社區活動", capacity: "40", registered: "25",
      publishToBoard: true, status: "已確認"
    }
  ];

  const stats = bookingLogic.computeMonthlyStats(bookings, 2026, 12, rooms);
  assert.equal(stats.monthKey, "2026-12");
  assert.equal(stats.totalSessions, 3);
  assert.equal(stats.totalHours, 5);
  assert.equal(stats.totalEvents, 2);
  assert.equal(stats.publicEvents, 1);
  assert.equal(stats.internalEvents, 1);
  assert.equal(stats.totalRegistered, 18); // NOT 36!

  assert.equal(stats.byRoom.length, 2);
  assert.equal(stats.byRoom[0].sessions, 2);
  assert.equal(stats.byRoom[0].hours, 3);
  assert.equal(stats.byRoom[0].sharePct, 60);
  assert.equal(stats.byRoom[1].sessions, 1);
  assert.equal(stats.byRoom[1].hours, 2);
  assert.equal(stats.byRoom[1].sharePct, 40);

  assert.equal(stats.byStaff[0].staff, "阿文");
  assert.equal(stats.byStaff[0].registered, 18);

  const csv = bookingLogic.buildMonthlyStatsCsv(stats, "發發發");
  assert.ok(csv.startsWith("\uFEFF"));
  assert.match(csv, /發發發・活動室月度使用統計報表/);
  assert.match(csv, /2026-12/);
  assert.match(csv, /東華服務站\(3座地下\)/);
  assert.match(csv, /長者手機班/);

  // CSV export must neutralize formula injection (leading =, +, -, @)
  const injectStats = bookingLogic.computeMonthlyStats(
    [
      {
        id: "INJ1", groupId: "GI1", title: "=HYPERLINK(\"http://evil\")", room: rooms[0],
        date: "2026-12-20", startTime: "10:00", endTime: "11:00",
        staff: "+cmd", category: "工作坊", publishToBoard: true, status: "已確認", note: "- 請帶水樽"
      }
    ],
    2026,
    12,
    rooms
  );
  const injCsv = bookingLogic.buildMonthlyStatsCsv(injectStats);
  assert.match(injCsv, /'=HYPERLINK/);
  assert.match(injCsv, /'\+cmd/);
  assert.match(injCsv, /'- 請帶水樽/);
});

test("custom outdoor venues skip room conflicts, pass validation with allowCustomVenue, and filter cleanly via __OTHER__", () => {
  const rooms = ["東華服務站(3座地下)", "東華三院社區中心(3座地下)"];
  const existing = [
    { id: "B1", title: "流動中醫車", room: "青發街1座對出停車位", date: "2026-12-11", startTime: "09:00", endTime: "13:00", status: "已確認" },
    { id: "B2", title: "長者班", room: rooms[0], date: "2026-12-11", startTime: "10:00", endTime: "12:00", status: "已確認" }
  ];

  // Outdoor venue at overlapping time should NOT conflict when conflictCheckedRooms is specified
  const outdoorConflicts = bookingLogic.findConflicts(
    [{ room: "青發街1座對出停車位", date: "2026-12-11", startTime: "10:00", endTime: "12:00" }],
    existing,
    [],
    rooms
  );
  assert.equal(outdoorConflicts.length, 0);

  // Indoor room at overlapping time MUST still conflict
  const indoorConflicts = bookingLogic.findConflicts(
    [{ room: rooms[0], date: "2026-12-11", startTime: "11:00", endTime: "12:30" }],
    existing,
    [],
    rooms
  );
  assert.equal(indoorConflicts.length, 1);

  // validateBookingPayload accepts custom outdoor venue when allowCustomVenue is true
  const validOutdoor = bookingLogic.validateBookingPayload(
    {
      title: "社區漫步",
      staff: "Hin",
      publishToBoard: true,
      sessions: [{ room: "屯門新墟街市", date: "2026-12-15", startTime: "10:00", endTime: "12:00" }]
    },
    rooms,
    { allowCustomVenue: true }
  );
  assert.equal(validOutdoor.ok, true);

  // filterBookingsForView supports room: "__OTHER__" with configuredRooms
  const onlyOther = bookingLogic.filterBookingsForView(existing, {
    room: "__OTHER__",
    configuredRooms: rooms
  });
  assert.equal(onlyOther.length, 1);
  assert.equal(onlyOther[0].id, "B1");
});

test("groupBookingsByActivity collapses multi-session posters into 1 activity card sorted by earliest date", () => {
  const bookings = [
    { id: "B1", groupId: "G-XMAS", title: "聖誕裝飾工作坊", room: "東華三院社區中心(3座地下)", date: "2026-12-08", startTime: "15:00", endTime: "17:00", staff: "Hin", publishToBoard: true, status: "已確認", note: "第二場" },
    { id: "B2", groupId: "G-XMAS", title: "聖誕裝飾工作坊", room: "東華三院社區中心(3座地下)", date: "2026-12-04", startTime: "10:00", endTime: "12:00", staff: "Hin", publishToBoard: true, status: "已確認", note: "第一場" },
    { id: "B3", groupId: "G-MOVIE", title: "週末電影樂", room: "東華三院社區中心(3座地下)", date: "2026-12-05", startTime: "14:30", endTime: "16:00", staff: "阿文", publishToBoard: true, status: "已確認", capacity: "30", registered: "12" }
  ];

  const grouped = bookingLogic.groupBookingsByActivity(bookings);
  assert.equal(grouped.length, 2, "Should collapse 3 sessions across 2 posters into 2 activity cards");
  assert.equal(grouped[0].lead.title, "聖誕裝飾工作坊");
  assert.equal(grouped[0].sessions.length, 2);
  assert.equal(grouped[0].sessions[0].date, "2026-12-04", "Sessions inside card sorted chronologically");
  assert.equal(grouped[1].lead.title, "週末電影樂");
  assert.equal(grouped[1].sessions.length, 1);
});



