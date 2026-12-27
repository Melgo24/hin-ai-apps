import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const HKHolidays = require("../hk-holidays.js");

test("HKHolidays covers 2025, 2026, and 2027 with 17 gazetted public holidays per year", () => {
  assert.deepEqual(HKHolidays.getHolidayYears(), [2025, 2026, 2027]);
  const all = HKHolidays.getAllHolidays();
  assert.equal(all.length, 51);

  for (const year of [2025, 2026, 2027]) {
    const count = all.filter((h) => h.date.startsWith(`${year}-`)).length;
    assert.equal(count, 17, `Expected 17 HK public holidays in ${year}`);
  }
});

test("getHoliday resolves ISO, slash, and YYYYMMDD formats accurately", () => {
  const xmas = HKHolidays.getHoliday("2026-12-25");
  assert.ok(xmas);
  assert.equal(xmas.zh, "聖誕節");
  assert.equal(xmas.en, "Christmas Day");

  const ny = HKHolidays.getHoliday("2027/1/1");
  assert.ok(ny);
  assert.equal(ny.zh, "一月一日");

  const compact = HKHolidays.getHoliday("20260406");
  assert.ok(compact);
  assert.equal(compact.zh, "清明節翌日");

  assert.equal(HKHolidays.getHoliday("2026-12-27"), null);
  assert.equal(HKHolidays.isPublicHoliday("2026-12-26"), true);
  assert.equal(HKHolidays.isPublicHoliday("2026-12-27"), false);
});

test("getHolidaysInMonth returns all public holidays for a given month", () => {
  const dec2026 = HKHolidays.getHolidaysInMonth(2026, 12);
  assert.equal(dec2026.length, 2);
  assert.deepEqual(dec2026.map((h) => h.date), ["2026-12-25", "2026-12-26"]);

  const apr2026 = HKHolidays.getHolidaysInMonth(2026, 4);
  assert.equal(apr2026.length, 4);
  assert.deepEqual(apr2026.map((h) => h.date), ["2026-04-03", "2026-04-04", "2026-04-06", "2026-04-07"]);

  const mar2026 = HKHolidays.getHolidaysInMonth(2026, 3);
  assert.equal(mar2026.length, 0);
});
