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

