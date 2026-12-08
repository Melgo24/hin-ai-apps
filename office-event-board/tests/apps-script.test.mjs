import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const codePath = path.resolve(__dirname, "../booking/apps-script/Code.gs");

function createMockSpreadsheetEnv(prepopulateTab1Rows = null) {
  const sheets = new Map();
  let lockAcquired = 0;
  let lockReleased = 0;

  function makeSheet(name) {
    const data = [];
    const sheetObj = {
      _name: name,
      _data: data,
      getName: () => name,
      getLastRow: () => {
        for (let r = data.length - 1; r >= 0; r--) {
          if (data[r] && data[r].some((v) => v !== "" && v != null)) return r + 1;
        }
        return 0;
      },
      getLastColumn: () => {
        let max = 0;
        for (const r of data) if (r && r.length > max) max = r.length;
        return max;
      },
      getRange(row, col, numRows = 1, numCols = 1) {
        return {
          getValues() {
            const out = [];
            for (let r = 0; r < numRows; r++) {
              const line = [];
              for (let c = 0; c < numCols; c++) {
                const rr = row - 1 + r;
                const cc = col - 1 + c;
                line.push(data[rr] && data[rr][cc] !== undefined ? data[rr][cc] : "");
              }
              out.push(line);
            }
            return out;
          },
          getDisplayValues() {
            const out = [];
            for (let r = 0; r < numRows; r++) {
              const line = [];
              for (let c = 0; c < numCols; c++) {
                const rr = row - 1 + r;
                const cc = col - 1 + c;
                const v = data[rr] && data[rr][cc] !== undefined ? data[rr][cc] : "";
                if (v && typeof v === "object" && v.__display) {
                  line.push(v.__display);
                } else {
                  line.push(String(v == null ? "" : v));
                }
              }
              out.push(line);
            }
            return out;
          },
          getFormulas() {
            const out = [];
            for (let r = 0; r < numRows; r++) {
              const line = [];
              for (let c = 0; c < numCols; c++) {
                const rr = row - 1 + r;
                const cc = col - 1 + c;
                const v = data[rr] && data[rr][cc] !== undefined ? String(data[rr][cc]) : "";
                line.push(v.startsWith("=") ? v : "");
              }
              out.push(line);
            }
            return out;
          },
          getValue() {
            const rr = row - 1;
            const cc = col - 1;
            return data[rr] && data[rr][cc] !== undefined ? data[rr][cc] : "";
          },
          getFormula() {
            const rr = row - 1;
            const cc = col - 1;
            const v = data[rr] && data[rr][cc] !== undefined ? String(data[rr][cc]) : "";
            return v.startsWith("=") ? v : "";
          },
          setValues(matrix) {
            for (let r = 0; r < matrix.length; r++) {
              const rr = row - 1 + r;
              if (!data[rr]) data[rr] = [];
              for (let c = 0; c < matrix[r].length; c++) {
                data[rr][col - 1 + c] = matrix[r][c];
              }
            }
            return this;
          },
          setValue(val) {
            const rr = row - 1;
            if (!data[rr]) data[rr] = [];
            data[rr][col - 1] = val;
            return this;
          },
          setFontWeight() { return this; },
          setBackground() { return this; },
          setFontColor() { return this; },
          setWrap() { return this; },
          setNumberFormat() { return this; },
          clearContent() {
            for (let r = 0; r < numRows; r++) {
              const rr = row - 1 + r;
              if (!data[rr]) continue;
              for (let c = 0; c < numCols; c++) {
                data[rr][col - 1 + c] = "";
              }
            }
            return this;
          }
        };
      },
      appendRow(rowVals) {
        const nextRow = sheetObj.getLastRow();
        data[nextRow] = rowVals.slice();
      },
      clearContents() {
        data.length = 0;
      },
      setFrozenRows() {},
      setColumnWidth() {},
      autoResizeColumns() {}
    };
    return sheetObj;
  }

  if (prepopulateTab1Rows) {
    const tab1 = makeSheet("工作表1");
    tab1.getRange(1, 1, prepopulateTab1Rows.length, prepopulateTab1Rows[0].length).setValues(prepopulateTab1Rows);
    sheets.set("工作表1", tab1);
  }

  const ss = {
    getSheets() {
      return Array.from(sheets.values());
    },
    getSheetByName(name) {
      return sheets.get(name) || null;
    },
    getSpreadsheetTimeZone() {
      return "Asia/Hong_Kong";
    },
    insertSheet(name) {
      const sh = makeSheet(name);
      sheets.set(name, sh);
      return sh;
    }
  };

  const sandbox = {
    SpreadsheetApp: {
      getActiveSpreadsheet: () => ss,
      flush: () => {}
    },
    LockService: {
      getScriptLock: () => ({
        waitLock() { lockAcquired++; },
        releaseLock() { lockReleased++; }
      })
    },
    ContentService: {
      MimeType: { JSON: "application/json" },
      createTextOutput(str) {
        return {
          _text: str,
          _mime: "",
          setMimeType(m) { this._mime = m; return this; },
          getContent() { return this._text; }
        };
      }
    },
    Utilities: {
      formatDate(dt, tz, fmt) {
        const pad = (n) => String(n).padStart(2, "0");
        if (fmt === "yyyy-MM-dd") {
          return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
        }
        if (fmt === "HH:mm") {
          return `${pad(dt.getHours())}:${pad(dt.getMinutes())}`;
        }
        return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())} ${pad(dt.getHours())}:${pad(dt.getMinutes())}:${pad(dt.getSeconds())}`;
      }
    },
    Session: {
      getScriptTimeZone: () => "Asia/Hong_Kong"
    },
    console,
    Date,
    Math,
    JSON,
    Array,
    Object,
    String,
    Number,
    Boolean,
    RegExp,
    Error,
    Map,
    Set
  };

  const code = fs.readFileSync(codePath, "utf8");
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);

  return {
    sandbox,
    sheets,
    getLockStats: () => ({ lockAcquired, lockReleased })
  };
}

function parseResp(output) {
  return JSON.parse(output.getContent());
}

test("Apps Script Code.gs: non-destructive sync into existing 活動列表 preserves outdoor rows, enforces conflicts, formulas, and PIN", () => {
  const ROOM_1 = "東華服務站(3座地下)";
  const ROOM_2 = "東華三院社區中心(3座地下)";

  const existingTab1 = [
    ["活動名稱", "日期", "時間", "地點", "分類", "總名額", "已報名", "海報連結", "報名連結", "簡介", "顯示", "", "職員備忘"],
    ["東華三院流動中醫車服務", "2026/12/11, 2026/12/18 09:00 - 13:00", "", "青發街簡約公屋1座對出停車位", "", "", "", "https://drive.google.com/p1", "", "", "是", "", "保留M欄"],
    ["喜動圖書館", "2027/1/26", "11:00 - 20:00", "青發街簡約公屋", "", "50", "=COUNTA('Form'!A:A)-1", "https://drive.google.com/p2", "", "", "是", "", "保留M欄2"]
  ];

  const env = createMockSpreadsheetEnv(existingTab1);
  const { sandbox, sheets, getLockStats } = env;

  // 1. setupWorkbook keeps existing Tab 1 intact and adds 活動室預約 & 設定
  sandbox.setupWorkbook();
  assert.ok(sheets.has("工作表1"));
  assert.ok(sheets.has("活動室預約"));
  assert.ok(sheets.has("設定"));
  assert.equal(sheets.get("工作表1")._data.length, 3); // header + 2 pre-existing manual outdoor rows preserved!
  assert.equal(sheets.get("工作表1")._data[2][6], "=COUNTA('Form'!A:A)-1"); // manual row formula intact!

  // 2. doGet returns the real 2 room names
  const initGet = parseResp(sandbox.doGet({ parameter: {} }));
  assert.equal(initGet.ok, true);
  assert.deepEqual(initGet.config.rooms, [ROOM_1, ROOM_2]);
  assert.equal(initGet.config.pinRequired, false);
  assert.equal(initGet.bookings.length, 0);

  // 3. Create multi-session public booking -> appends 1 merged row AFTER the 2 manual rows in 工作表1
  const createResp = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "create",
          payload: {
            title: "長者手機班",
            staff: "阿文",
            category: "工作坊",
            capacity: "24",
            registered: "10",
            posterUrl: "https://example.com/poster",
            regUrl: "https://forms.gle/phone",
            summary: "歡迎參加",
            publishToBoard: true,
            sessions: [
              { room: ROOM_1, date: "2026-12-10", startTime: "10:00", endTime: "11:30", note: "初階" },
              { room: ROOM_1, date: "2026-12-12", startTime: "14:30", endTime: "16:00", note: "進階" }
            ]
          }
        })
      }
    })
  );
  assert.equal(createResp.ok, true);
  assert.equal(createResp.createdIds.length, 2);

  const boardData = sheets.get("工作表1")._data;
  assert.equal(boardData.length, 4); // header + 2 manual outdoor rows + 1 synced room event!
  assert.equal(boardData[1][0], "東華三院流動中醫車服務");
  assert.equal(boardData[2][0], "喜動圖書館");
  assert.equal(boardData[2][6], "=COUNTA('Form'!A:A)-1");
  assert.equal(boardData[3][0], "長者手機班");
  assert.equal(boardData[3][3], ROOM_1);
  assert.match(boardData[3][1], /2026-12-10 10:00-11:30 初階/);
  assert.match(boardData[3][1], /2026-12-12 14:30-16:00 進階/);
  assert.equal(boardData[3][6], "=IF('活動室預約'!K2=\"\",\"\",'活動室預約'!K2)");
  assert.equal(boardData[3][10], "是");

  // 4. Overlapping booking in same room rejected with CONFLICT
  const conflictResp = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "create",
          payload: {
            title: "撞期測試",
            staff: "阿美",
            publishToBoard: false,
            sessions: [{ room: ROOM_1, date: "2026-12-10", startTime: "11:00", endTime: "12:30" }]
          }
        })
      }
    })
  );
  assert.equal(conflictResp.ok, false);
  assert.equal(conflictResp.code, "CONFLICT");

  // 5. Back-to-back internal meeting (publishToBoard=false) succeeds & stays OFF 工作表1
  const internalResp = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "create",
          payload: {
            title: "職員例會",
            staff: "IC",
            category: "內部會議",
            publishToBoard: false,
            sessions: [{ room: ROOM_1, date: "2026-12-10", startTime: "11:30", endTime: "13:00" }]
          }
        })
      }
    })
  );
  assert.equal(internalResp.ok, true);
  assert.equal(sheets.get("工作表1")._data.length, 4);

  // 6. Update Session 2 -> propagates shared title/summary to Session 1 & updates Tab 1;
  //    AND preserves live Google Form =COUNTA formula even if evaluated count changed while editing!
  const firstId = createResp.createdIds[0];
  const secondId = createResp.createdIds[1];
  sheets.get("活動室預約").getRange(2, 11).setValue("=COUNTA('Form2'!A:A)-1");
  const updResp = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "update",
          bookingId: secondId,
          payload: {
            title: "長者手機班（更新）",
            room: ROOM_1,
            date: "2026-12-12",
            startTime: "15:00",
            endTime: "16:30",
            staff: "阿文",
            category: "工作坊",
            capacity: "24",
            registered: "10",
            registeredDirty: false,
            summary: "- 請自備水樽",
            publishToBoard: true,
            note: "進階"
          }
        })
      }
    })
  );
  assert.equal(updResp.ok, true);
  // Shared title propagated to Session 1 and reflected on Tab 1
  assert.equal(sheets.get("工作表1")._data[3][0], "長者手機班（更新）");
  // Leading "-" summary is re-sanitized when written to Tab 1 so Sheets doesn't turn it into #ERROR!
  assert.equal(sheets.get("工作表1")._data[3][9], "'- 請自備水樽");
  // Formula in 活動室預約!K2 preserved despite stale incoming registered="10"
  assert.equal(sheets.get("活動室預約").getRange(2, 11).getFormula(), "=COUNTA('Form2'!A:A)-1");
  // Extra column M on existing manual rows in 工作表1 must NEVER be wiped!
  assert.equal(sheets.get("工作表1")._data[1][12], "保留M欄");
  assert.equal(sheets.get("工作表1")._data[2][12], "保留M欄2");

  // 6b. Manual row appended directly in 活動室預約 without GRP- ID must NOT duplicate across repeated syncs
  sheets.get("活動室預約").appendRow([
    "", "", "手動新增講座", ROOM_2, "2026-12-20", "14:00", "15:30", "阿強", "講座", "", "", "", "", "", "是", "已確認", "", ""
  ]);
  sandbox.syncDashboardSheet();
  const countAfterSync1 = sheets.get("工作表1")._data.filter((r) => r && r[0] === "手動新增講座").length;
  sandbox.syncDashboardSheet();
  const countAfterSync2 = sheets.get("工作表1")._data.filter((r) => r && r[0] === "手動新增講座").length;
  assert.equal(countAfterSync1, 1);
  assert.equal(countAfterSync2, 1);

  // 7. Cancel both sessions -> removes ONLY synced row while keeping 2 manual outdoor rows + manual booking intact!
  sheets.get("設定").getRange(4, 2).setValue("2026");
  const badPin = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({ action: "cancel", groupId: createResp.groupId, pin: "0000" })
      }
    })
  );
  assert.equal(badPin.ok, false);
  assert.equal(badPin.code, "UNAUTHORIZED");

  const okPin = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({ action: "cancel", groupId: createResp.groupId, pin: "2026" })
      }
    })
  );
  assert.equal(okPin.ok, true);
  assert.equal(sheets.get("工作表1")._data.filter((r) => r && r[0]).length, 4); // header + 2 original manual rows + 1 手動新增講座
  assert.equal(sheets.get("工作表1")._data[1][0], "東華三院流動中醫車服務");
  assert.equal(sheets.get("工作表1")._data[2][0], "喜動圖書館");
  assert.equal(sheets.get("工作表1")._data[1][12], "保留M欄");

  const locks = getLockStats();
  assert.ok(locks.lockAcquired > 0);
  assert.equal(locks.lockAcquired, locks.lockReleased);
});
