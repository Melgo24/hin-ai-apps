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

  const driveFolders = new Map();
  let folderSeq = 0;
  function makeDriveFolder(id, name) {
    const subFolders = [];
    const files = [];
    const fObj = {
      _id: id,
      _name: name,
      _subFolders: subFolders,
      _files: files,
      getId: () => id,
      getName: () => name,
      getUrl: () => `https://drive.google.com/drive/folders/${id}`,
      createFolder(subName) {
        folderSeq++;
        const subId = `SUBFOLDER_${folderSeq}`;
        const sub = makeDriveFolder(subId, subName);
        subFolders.push(sub);
        driveFolders.set(subId, sub);
        return sub;
      },
      getFiles() {
        let idx = 0;
        return {
          hasNext: () => idx < files.length,
          next: () => files[idx++]
        };
      },
      _addMockFile({ id: fId, name: fName, mimeType, lastUpdatedMs, trashed = false }) {
        let sharingCalls = 0;
        const fileObj = {
          getId: () => fId,
          getName: () => fName,
          getMimeType: () => mimeType,
          getLastUpdated: () => new Date(lastUpdatedMs),
          isTrashed: () => trashed,
          getUrl: () => `https://drive.google.com/file/d/${fId}/view?usp=drivesdk`,
          setSharing() { sharingCalls++; },
          _getSharingCalls: () => sharingCalls
        };
        files.push(fileObj);
        return fileObj;
      }
    };
    driveFolders.set(id, fObj);
    return fObj;
  }

  makeDriveFolder("ROOT_POSTER_FOLDER_ID", "For AI tools Hin");
  const installedTriggers = [];

  function makeSheet(name) {
    const data = [];
    const sheetObj = {
      _name: name,
      _data: data,
      getName: () => name,
      getMaxColumns: () => 26,
      insertColumnsAfter() {},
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
                line.push(String(v == null ? "" : v));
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
    getSheets: () => Array.from(sheets.values()),
    getSheetByName: (name) => sheets.get(name) || null,
    getSpreadsheetTimeZone: () => "Asia/Hong_Kong",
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
        tryLock() { lockAcquired++; return true; },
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
    Session: { getScriptTimeZone: () => "Asia/Hong_Kong" },
    DriveApp: {
      Access: { ANYONE_WITH_LINK: "ANYONE_WITH_LINK" },
      Permission: { VIEW: "VIEW" },
      getFolderById(id) {
        if (!driveFolders.has(id)) throw new Error("Folder not found: " + id);
        return driveFolders.get(id);
      }
    },
    ScriptApp: {
      getProjectTriggers: () => installedTriggers.slice(),
      newTrigger(fnName) {
        return {
          timeBased() {
            return {
              everyMinutes(m) {
                return {
                  create() {
                    const t = { getHandlerFunction: () => fnName, _everyMinutes: m };
                    installedTriggers.push(t);
                    return t;
                  }
                };
              }
            };
          }
        };
      }
    },
    console, Date, Math, JSON, Array, Object, String, Number, Boolean, RegExp, Error, Map, Set
  };

  const code = fs.readFileSync(codePath, "utf8");
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);

  return {
    sandbox,
    sheets,
    driveFolders,
    installedTriggers,
    rawCode: code,
    getLockStats: () => ({ lockAcquired, lockReleased })
  };
}

function parseResp(output) {
  return JSON.parse(output.getContent());
}

test("Privacy Guard: Code.gs has ZERO FormApp / resident-PII access and never exposes formId/formEditUrl", () => {
  const code = fs.readFileSync(codePath, "utf8");
  assert.equal(/FormApp/.test(code), false, "Code.gs must not invoke FormApp (zero resident PII access)");
  assert.equal(/formEditUrl/.test(code), false, "Code.gs must never output formEditUrl");
});

test("Apps Script Code.gs: non-destructive sync preserves outdoor rows & formulas, enforces conflicts, and locks doGet behind Team PIN", () => {
  const ROOM_1 = "東華服務站(3座地下)";
  const ROOM_2 = "東華三院社區中心(3座地下)";

  const existingTab1 = [
    ["活動名稱", "日期", "時間", "地點", "分類", "總名額", "已報名", "海報連結", "報名連結", "簡介", "顯示", "", "職員備忘"],
    ["東華三院流動中醫車服務", "2026/12/11, 2026/12/18 09:00 - 13:00", "", "青發街簡約公屋1座對出停車位", "", "", "", "https://drive.google.com/p1", "", "", "是", "", "保留M欄"],
    ["喜動圖書館", "2027/1/26", "11:00 - 20:00", "青發街簡約公屋", "", "50", "=COUNTA('Form'!A:A)-1", "https://drive.google.com/p2", "", "", "是", "", "保留M欄2"]
  ];

  const env = createMockSpreadsheetEnv(existingTab1);
  const { sandbox, sheets, getLockStats } = env;

  sandbox.setupWorkbook();
  assert.ok(sheets.has("工作表1"));
  assert.ok(sheets.has("活動室預約"));
  assert.ok(sheets.has("設定"));
  assert.equal(sheets.get("工作表1")._data.length, 3);
  assert.equal(sheets.get("工作表1")._data[2][6], "=COUNTA('Form'!A:A)-1");

  const initGet = parseResp(sandbox.doGet({ parameter: {} }));
  assert.equal(initGet.ok, true);
  assert.deepEqual(initGet.config.rooms, [ROOM_1, ROOM_2]);
  assert.equal(initGet.config.pinRequired, false);

  // Create multi-session public booking with manual regUrl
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
  assert.equal(createResp.bookings[0].formEditUrl, undefined);

  const boardData = sheets.get("工作表1")._data;
  assert.equal(boardData.length, 4);
  assert.equal(boardData[3][6], "=IF('活動室預約'!K2=\"\",\"\",'活動室預約'!K2)");
  assert.equal(boardData[3][8], "https://forms.gle/phone");

  // Conflict rejected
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

  // Back-to-back internal meeting stays off Tab 1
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

  // Update Session 2 preserves live =COUNTA formula in 活動室預約!K2 & propagates shared metadata & keeps col M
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
  assert.equal(sheets.get("工作表1")._data[3][0], "長者手機班（更新）");
  assert.equal(sheets.get("工作表1")._data[3][9], "'- 請自備水樽");
  assert.equal(sheets.get("活動室預約").getRange(2, 11).getFormula(), "=COUNTA('Form2'!A:A)-1");
  assert.equal(sheets.get("工作表1")._data[1][12], "保留M欄");

  // CRITICAL SECURITY TEST: Once Team PIN is set, unauthenticated doGet must leak ZERO bookings!
  sheets.get("設定").getRange(4, 2).setValue("SecPin2026!");
  const lockedGet = parseResp(sandbox.doGet({ parameter: {} }));
  assert.equal(lockedGet.ok, true);
  assert.equal(lockedGet.config.pinRequired, true);
  assert.equal(lockedGet.locked, true);
  assert.deepEqual(lockedGet.bookings, []);

  // Authenticated list via POST requires exact Team PIN
  const badList = parseResp(
    sandbox.doPost({ postData: { contents: JSON.stringify({ action: "list", pin: "wrong" }) } })
  );
  assert.equal(badList.ok, false);
  assert.equal(badList.code, "UNAUTHORIZED");

  const okList = parseResp(
    sandbox.doPost({ postData: { contents: JSON.stringify({ action: "list", pin: "SecPin2026!" }) } })
  );
  assert.equal(okList.ok, true);
  assert.equal(okList.bookings.length, 3);
  assert.deepEqual(okList.config.rooms, [ROOM_1, ROOM_2]);

  // Save boardCsvUrl via authenticated POST (unwraps ?sheet=...), hidden from locked doGet, returned in authenticated list
  const saveCsvResp = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "saveBoardCsvUrl",
          pin: "SecPin2026!",
          boardCsvUrl: "https://melgo24.github.io/hin-ai-apps/office-event-board/?sheet=https%3A%2F%2Fdocs.google.com%2Fspreadsheets%2Fd%2Fe%2F2PACX-MOCK%2Fpub%3Fgid%3D0%26output%3Dcsv"
        })
      }
    })
  );
  assert.equal(saveCsvResp.ok, true);
  assert.equal(saveCsvResp.boardCsvUrl, "https://docs.google.com/spreadsheets/d/e/2PACX-MOCK/pub?gid=0&output=csv");
  const lockedGetAfterCsv = parseResp(sandbox.doGet({ parameter: {} }));
  assert.equal(lockedGetAfterCsv.config.boardCsvUrl, undefined, "Locked doGet must not leak boardCsvUrl");
  const okListAfterCsv = parseResp(
    sandbox.doPost({ postData: { contents: JSON.stringify({ action: "list", pin: "SecPin2026!" }) } })
  );
  assert.equal(okListAfterCsv.config.boardCsvUrl, "https://docs.google.com/spreadsheets/d/e/2PACX-MOCK/pub?gid=0&output=csv");

  // Cancel with PIN removes synced row while preserving manual outdoor rows
  const okPin = parseResp(
    sandbox.doPost({
      postData: { contents: JSON.stringify({ action: "cancel", groupId: createResp.groupId, pin: "SecPin2026!" }) }
    })
  );
  assert.equal(okPin.ok, true);
  assert.equal(sheets.get("工作表1")._data.filter((r) => r && r[0]).length, 3);

  const locks = getLockStats();
  assert.ok(locks.lockAcquired > 0);
  assert.equal(locks.lockAcquired, locks.lockReleased);
});

test("Apps Script Code.gs: poster-only Drive subfolder automation works cleanly without touching resident PII", () => {
  const ROOM_1 = "東華服務站(3座地下)";
  const existingTab1 = [
    ["活動名稱", "日期", "時間", "地點", "分類", "總名額", "已報名", "海報連結", "報名連結", "簡介", "顯示"]
  ];
  const env = createMockSpreadsheetEnv(existingTab1);
  const { sandbox, sheets, driveFolders, installedTriggers } = env;

  sandbox.setupWorkbook();
  sandbox.setupWorkbook();
  assert.equal(installedTriggers.filter((t) => t.getHandlerFunction() === "scanPosterFolders").length, 1);

  const settingsSheet = sheets.get("設定");
  settingsSheet.getRange(5, 2).setValue("https://drive.google.com/drive/folders/ROOT_POSTER_FOLDER_ID?usp=sharing");

  const pubResp = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "create",
          payload: {
            title: "冬至湯圓工作坊",
            staff: "阿文",
            publishToBoard: true,
            regUrl: "https://forms.gle/manual-link",
            sessions: [{ room: ROOM_1, date: "2026-12-18", startTime: "14:00", endTime: "16:00" }]
          }
        })
      }
    })
  );
  assert.equal(pubResp.ok, true);
  assert.equal(pubResp.posterFolderCreated, true);
  const createdSub = driveFolders.get("SUBFOLDER_1");
  createdSub._addMockFile({ id: "FILE_V2", name: "poster_v2.png", mimeType: "image/png", lastUpdatedMs: 2000 });

  const scanResp = parseResp(
    sandbox.doPost({ postData: { contents: JSON.stringify({ action: "scanPosters" }) } })
  );
  assert.equal(scanResp.ok, true);
  assert.equal(scanResp.updatedGroups, 1);
  assert.equal(sheets.get("工作表1")._data[1][7], "https://drive.google.com/file/d/FILE_V2/view?usp=drivesdk");
  assert.equal(sheets.get("工作表1")._data[1][8], "https://forms.gle/manual-link");
});

test("Apps Script Code.gs: importExistingBoardRoomEvents imports real multi-line room events idempotently without duplicating outdoor rows", () => {
  const ROOM_2 = "東華三院社區中心(3座地下)";
  const existingTab1 = [
    ["活動名稱", "日期", "時間", "地點", "分類", "總名額", "已報名", "海報連結", "報名連結", "簡介", "顯示"],
    ["屯門社區漫步", "2026/12/03", "10:00 - 11:30", "屯門新墟街市", "", "", "", "https://drive.google.com/file/d/P1/view", "", "", "是"],
    [
      "聖誕裝飾工作坊",
      "2026/12/04 10:00 - 12:00 (聖誕松果裝飾或扭扭棒聖誕樹/花圈)\n15:00 - 17:00 (紙環/紙巾聖誕樹或聖誕罐頭星)\n2026/12/08 10:00 - 12:00 (聖誕松果裝飾或扭扭棒聖誕樹/花圈)\n15:00 - 17:00 (紙環/紙巾聖誕樹或聖誕罐頭星)\n2026/12/05 10:00 - 12:00 (紙環/紙巾聖誕樹或聖誕罐頭星)",
      "",
      ROOM_2,
      "",
      "",
      "",
      "https://drive.google.com/file/d/P2/view",
      "",
      "",
      "是"
    ],
    ["週末電影樂", "2026/12/05", "14:30 - 16:00", ROOM_2, "", "30", "", "https://drive.google.com/file/d/P3/view", "https://forms.gle/movie", "", "是"],
    [
      "安全家居・樂活人生 - 職業治療工作坊",
      "2026/12/10 14:00 - 15:40 (第一批)\n15:50 - 17:30 (第二批)",
      "",
      `${ROOM_2} 及第一座示範單位`,
      "",
      "20",
      "",
      "https://drive.google.com/file/d/P4/view",
      "https://forms.gle/ot",
      "",
      "是"
    ],
    [
      "聖誕裝飾工作坊",
      "2026/12/10 10:00 - 12:00 (聖誕松果裝飾或扭扭棒聖誕樹/花圈\n或紙環/紙巾聖誕樹或聖誕罐頭星)\n2026/12/11 10:00 - 12:00 (聖誕松果裝飾或扭扭棒聖誕樹/花圈\n或紙環/紙巾聖誕樹或聖誕罐頭星)",
      "",
      ROOM_2,
      "",
      "",
      "",
      "https://drive.google.com/file/d/P5/view",
      "",
      "",
      "是"
    ],
    ["東華三院流動中醫車服務", "2026/12/11, 2026/12/18 09:00 - 13:00", "", "青發街簡約公屋1座對出停車位", "", "", "", "https://drive.google.com/file/d/P6/view", "", "", "是"],
    [
      "黃金第二屆 - 肩頸保健物理治療活動",
      "2026/12/16 14:00 - 15:30\n諮詢物理治療師時間: 15:30 - 17:00",
      "",
      ROOM_2,
      "",
      "",
      "",
      "https://drive.google.com/file/d/P7/view",
      "https://forms.gle/physio",
      "",
      "是"
    ],
    ["喜動圖書館", "2027/1/25", "11:00 - 20:00", "青發街簡約公屋", "", "", "", "https://drive.google.com/file/d/P8/view", "", "", "是"]
  ];

  const { sandbox, sheets } = createMockSpreadsheetEnv(existingTab1);
  sandbox.setupWorkbook();

  const res1 = sandbox.importExistingBoardRoomEvents();
  assert.equal(res1.ok, true);
  assert.equal(res1.importedEvents, 5, "Should import the 5 room-based events");
  assert.equal(res1.importedSessions, 12, "5 + 1 + 2 + 2 + 2 = 12 room sessions");
  assert.equal(res1.skippedNonRoom, 3, "Should leave 3 outdoor events untouched");

  const getResp = parseResp(sandbox.doGet({ parameter: {} }));
  assert.equal(getResp.bookings.length, 12);

  // Verify specific parsed sessions
  const movie = getResp.bookings.find((b) => b.title === "週末電影樂");
  assert.equal(movie.date, "2026-12-05");
  assert.equal(movie.startTime, "14:30");
  assert.equal(movie.endTime, "16:00");
  assert.equal(movie.capacity, "30");
  assert.equal(movie.regUrl, "https://forms.gle/movie");

  const otSessions = getResp.bookings.filter((b) => b.title.includes("安全家居"));
  assert.equal(otSessions.length, 2);
  assert.equal(otSessions[0].date, "2026-12-10");
  assert.equal(otSessions[0].startTime, "14:00");
  assert.equal(otSessions[0].endTime, "15:40");
  assert.equal(otSessions[1].date, "2026-12-10");
  assert.equal(otSessions[1].startTime, "15:50");
  assert.equal(otSessions[1].endTime, "17:30");
  assert.equal(otSessions[0].room, ROOM_2);

  const physio = getResp.bookings.filter((b) => b.title.includes("肩頸保健"));
  assert.equal(physio.length, 2);
  assert.equal(physio[0].date, "2026-12-16");
  assert.equal(physio[0].startTime, "14:00");
  assert.equal(physio[0].endTime, "15:30");
  assert.equal(physio[1].date, "2026-12-16");
  assert.equal(physio[1].startTime, "15:30");
  assert.equal(physio[1].endTime, "17:00");
  assert.ok(physio[1].note.includes("諮詢物理治療師時間"));

  // Board tab must NOT have duplicate rows (3 outdoor + 5 synced = 8 data rows + 1 header = 9)
  const boardRows = sheets.get("工作表1")._data.filter((r) => r && r[0]);
  assert.equal(boardRows.length, 9, "Board tab should have 1 header + 3 outdoor + 5 synced = 9 rows (zero duplicates)");

  // Running import a second time must be 100% idempotent (0 new rows!)
  const res2 = sandbox.importExistingBoardRoomEvents();
  assert.equal(res2.ok, true);
  assert.equal(res2.importedEvents, 0);
  assert.equal(res2.importedSessions, 0);
  assert.equal(parseResp(sandbox.doGet({ parameter: {} })).bookings.length, 12);
});

test("Apps Script Code.gs: outdoor/custom venues create without false room conflicts, sync to Tab 1, and importAllExistingBoardEvents pulls all 8 events", () => {
  const ROOM_1 = "東華服務站(3座地下)";
  const existingTab1 = [
    ["活動名稱", "日期", "時間", "地點", "分類", "總名額", "已報名", "海報連結", "報名連結", "簡介", "顯示"],
    ["屯門社區漫步", "2026/12/03", "10:00 - 11:30", "屯門新墟街市", "", "", "", "https://drive.google.com/file/d/P1/view", "", "", "是"],
    ["週末電影樂", "2026/12/05", "14:30 - 16:00", ROOM_1, "", "30", "", "https://drive.google.com/file/d/P2/view", "", "", "是"],
    ["東華三院流動中醫車服務", "2026/12/11, 2026/12/18 09:00 - 13:00", "", "青發街簡約公屋1座對出停車位", "", "", "", "https://drive.google.com/file/d/P3/view", "", "", "是"]
  ];

  const { sandbox, sheets } = createMockSpreadsheetEnv(existingTab1);
  sandbox.setupWorkbook();

  const imp = sandbox.importAllExistingBoardEvents();
  assert.equal(imp.ok, true);
  assert.equal(imp.importedEvents, 3, "Should import BOTH indoor and outdoor events");
  assert.equal(imp.importedSessions, 4, "1 + 1 + 2 = 4 sessions");

  // Board tab should still have exact 4 rows (1 header + 3 synced, 0 duplicates)
  assert.equal(sheets.get("工作表1")._data.filter((r) => r && r[0]).length, 4);

  // Creating another overlapping outdoor activity at the same venue/time must succeed (outdoor does not block rooms)
  const outResp = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "create",
          payload: {
            title: "社區健康檢查攤位",
            staff: "阿明",
            category: "健康生活",
            publishToBoard: true,
            sessions: [{ room: "青發街簡約公屋1座對出停車位", date: "2026-12-11", startTime: "10:00", endTime: "12:00" }]
          }
        })
      }
    })
  );
  assert.equal(outResp.ok, true);
  assert.equal(sheets.get("工作表1")._data.filter((r) => r && r[0]).length, 5);
});

test("Apps Script Code.gs: updateGroup updates, adds, soft-cancels sessions, preserves =COUNTA formula, and prevents conflicts", () => {
  const ROOM_1 = "東華服務站(3座地下)";
  const ROOM_2 = "東華三院社區中心(3座地下)";
  const env = createMockSpreadsheetEnv([
    ["活動名稱", "日期", "時間", "地點", "分類", "總名額", "已報名", "海報連結", "報名連結", "簡介", "顯示"]
  ]);
  const { sandbox, sheets } = env;
  sandbox.setupWorkbook();

  // Create an unrelated booking to test conflict detection during group edit
  parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "create",
          payload: {
            title: "撞期參考活動",
            staff: "同事Z",
            publishToBoard: false,
            sessions: [{ room: ROOM_2, date: "2026-12-20", startTime: "10:00", endTime: "12:00" }]
          }
        })
      }
    })
  );

  // Create a 2-session series
  const created = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "create",
          payload: {
            title: "智能手機班",
            staff: "職員甲",
            category: "工作坊",
            capacity: "20",
            registered: "5",
            publishToBoard: true,
            sessions: [
              { room: ROOM_1, date: "2026-12-10", startTime: "10:00", endTime: "11:30", note: "第一堂" },
              { room: ROOM_1, date: "2026-12-12", startTime: "14:00", endTime: "15:30", note: "第二堂" }
            ]
          }
        })
      }
    })
  );
  assert.equal(created.ok, true);
  const [id1, id2] = created.createdIds;

  // Put a live =COUNTA formula on session 1 (row 3 in 活動室預約)
  sheets.get("活動室預約").getRange(3, 11).setValue("=COUNTA('FormLive'!A:A)-1");

  // Conflict check rejects moving a session onto existing ROOM_2 booking
  const conflictRes = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "updateGroup",
          groupId: created.groupId,
          payload: {
            title: "智能手機班",
            staff: "職員甲",
            publishToBoard: true,
            sessions: [
              { id: id1, room: ROOM_1, date: "2026-12-10", startTime: "10:00", endTime: "11:30", note: "第一堂" },
              { id: id2, room: ROOM_2, date: "2026-12-20", startTime: "11:00", endTime: "12:30", note: "改期撞期" }
            ]
          }
        })
      }
    })
  );
  assert.equal(conflictRes.ok, false);
  assert.equal(conflictRes.code, "CONFLICT");

  // Now remove session 1 (which held the =COUNTA formula!), modify session 2, and add a new session 3
  const updRes = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "updateGroup",
          groupId: created.groupId,
          payload: {
            title: "智能手機班（升級版）",
            staff: "職員乙",
            category: "工作坊",
            capacity: "25",
            registered: "5",
            registeredDirty: false,
            posterUrl: "https://example.com/p-new",
            regUrl: "https://example.com/r-new",
            summary: "一次過更新全部場次",
            publishToBoard: true,
            sessions: [
              { id: id2, room: ROOM_2, date: "2026-12-15", startTime: "15:00", endTime: "17:00", note: "改期場" },
              { room: ROOM_1, date: "2026-12-18", startTime: "10:00", endTime: "12:00", note: "加開場" }
            ]
          }
        })
      }
    })
  );
  assert.equal(updRes.ok, true);

  const activeSeries = updRes.bookings.filter((b) => b.groupId === created.groupId && b.status === "已確認");
  assert.equal(activeSeries.length, 2);
  assert.equal(activeSeries[0].id, id2);
  assert.equal(activeSeries[0].date, "2026-12-15");
  assert.equal(activeSeries[0].room, ROOM_2);
  assert.equal(activeSeries[1].date, "2026-12-18");
  assert.equal(activeSeries[1].note, "加開場");

  const cancelledRow = updRes.bookings.find((b) => b.id === id1);
  assert.equal(cancelledRow.status, "已取消");

  // Formula from removed row 3 must have migrated cleanly to row 4 (id2)!
  assert.equal(sheets.get("活動室預約").getRange(4, 11).getFormula(), "=COUNTA('FormLive'!A:A)-1");

  // Board tab must contain exact 1 synced row for this series (no duplicates)
  const boardRows = sheets.get("工作表1")._data.filter((r) => r && r[0]);
  assert.equal(boardRows.length, 2);
  assert.equal(boardRows[1][0], "智能手機班（升級版）");
  assert.ok(boardRows[1][1].includes("2026-12-15 15:00-17:00 改期場"));
  assert.ok(boardRows[1][1].includes("2026-12-18 10:00-12:00 加開場"));
});

test("Apps Script Code.gs: feedback box, boardStatus, and boardData obey Team PIN / Board PIN security", () => {
  const env = createMockSpreadsheetEnv([
    ["活動名稱", "日期", "時間", "地點", "分類", "總名額", "已報名", "海報連結", "報名連結", "簡介", "顯示"],
    ["公開測試活動", "2026-12-22", "10:00 - 11:30", "示範室", "社區活動", "20", "8", "https://example.com/p", "https://example.com/r", "測試", "是"]
  ]);
  const { sandbox, sheets } = env;
  sandbox.setupWorkbook();

  // Set Team PIN
  sheets.get("設定").getRange(4, 2).setValue("TeamSecret99");

  // Locked doGet must NOT leak boardTitle, busStopName, boardStatus, or feedback
  const lockedGet = parseResp(sandbox.doGet({ parameter: {} }));
  assert.equal(lockedGet.locked, true);
  assert.equal(lockedGet.config.boardTitle, undefined);
  assert.equal(lockedGet.config.boardStatus, undefined);
  assert.deepEqual(lockedGet.bookings, []);

  // Feedback requires valid PIN, non-empty staff (name) & content, and sanitizes formulas
  const badFbPin = parseResp(
    sandbox.doPost({ postData: { contents: JSON.stringify({ action: "submitFeedback", pin: "wrong", staff: "A", content: "B" }) } })
  );
  assert.equal(badFbPin.ok, false);
  assert.equal(badFbPin.code, "UNAUTHORIZED");

  const missingName = parseResp(
    sandbox.doPost({ postData: { contents: JSON.stringify({ action: "submitFeedback", pin: "TeamSecret99", staff: "", content: "建議" }) } })
  );
  assert.equal(missingName.ok, false);
  assert.equal(missingName.code, "INVALID_INPUT");

  const okFb = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "submitFeedback",
          pin: "TeamSecret99",
          staff: "職員丙",
          category: "系統功能建議",
          content: "=SUM(1,2) 希望日曆今日更顯眼"
        })
      }
    })
  );
  assert.equal(okFb.ok, true);
  assert.equal(okFb.feedback.length, 1);
  assert.equal(okFb.feedback[0].staff, "職員丙");
  assert.equal(okFb.feedback[0].content, "'=SUM(1,2) 希望日曆今日更顯眼");

  // Save board status via authenticated POST
  const statusRes = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "saveBoardStatus",
          pin: "TeamSecret99",
          text: "會議進行中，如有查詢請稍候",
          tone: "busy"
        })
      }
    })
  );
  assert.equal(statusRes.ok, true);
  assert.equal(statusRes.boardStatus.text, "會議進行中，如有查詢請稍候");

  // boardData falls back to Team PIN when boardPin is blank
  const badBoard = parseResp(
    sandbox.doPost({ postData: { contents: JSON.stringify({ action: "boardData", pin: "wrong" }) } })
  );
  assert.equal(badBoard.ok, false);
  assert.equal(badBoard.code, "UNAUTHORIZED");

  const okBoard = parseResp(
    sandbox.doPost({ postData: { contents: JSON.stringify({ action: "boardData", pin: "TeamSecret99" }) } })
  );
  assert.equal(okBoard.ok, true);
  assert.equal(okBoard.config.boardTitle, "青發街簡約公屋活動公佈欄");
  assert.equal(okBoard.config.busStopName, "青發街簡約公屋總站");
  assert.equal(okBoard.config.boardStatus.text, "會議進行中，如有查詢請稍候");
  assert.equal(okBoard.boardRows.length, 2);
  assert.equal(okBoard.boardRows[1][0], "公開測試活動");

  // When optional separate boardPin is set on row 7, boardData enforces boardPin specifically
  sheets.get("設定").getRange(7, 2).setValue("BoardPin888");
  const rejectOldPinOnBoard = parseResp(
    sandbox.doPost({ postData: { contents: JSON.stringify({ action: "boardData", pin: "TeamSecret99" }) } })
  );
  assert.equal(rejectOldPinOnBoard.ok, false);
  const okSeparateBoard = parseResp(
    sandbox.doPost({ postData: { contents: JSON.stringify({ action: "boardData", pin: "BoardPin888" }) } })
  );
  assert.equal(okSeparateBoard.ok, true);
});

test("Apps Script Code.gs: bilingual EN columns write manual text or auto =GOOGLETRANSLATE() formulas & boardStatus EN fallback", () => {
  const ROOM_1 = "東華服務站(3座地下)";
  const env = createMockSpreadsheetEnv([
    ["活動名稱", "日期", "時間", "地點", "分類", "總名額", "已報名", "海報連結", "報名連結", "簡介", "顯示"]
  ]);
  const { sandbox, sheets } = env;
  sandbox.setupWorkbook();

  // Verify headers added to Tab 1 (cols M-O -> indices 12-14) and Bookings (22 cols)
  assert.equal(sheets.get("工作表1")._data[0][12], "英文活動名稱");
  assert.equal(sheets.get("工作表1")._data[0][13], "英文地點");
  assert.equal(sheets.get("工作表1")._data[0][14], "英文簡介");
  assert.equal(sheets.get("活動室預約")._data[0].length, 22);

  // 1. Booking with blank EN fields -> writes Google Sheets =IF(..., GOOGLETRANSLATE(...)) formulas
  const autoRes = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "create",
          payload: {
            title: "長者太極班",
            staff: "職員甲",
            category: "健康生活",
            summary: "歡迎參加",
            publishToBoard: true,
            sessions: [{ room: ROOM_1, date: "2026-12-20", startTime: "09:00", endTime: "10:00" }]
          }
        })
      }
    })
  );
  assert.equal(autoRes.ok, true);
  const tab1Row2 = sheets.get("工作表1")._data[1];
  assert.ok(String(tab1Row2[12]).includes('GOOGLETRANSLATE(A2,"zh-TW","en")'));
  assert.ok(String(tab1Row2[13]).includes('GOOGLETRANSLATE(D2,"zh-TW","en")'));
  assert.ok(String(tab1Row2[14]).includes('GOOGLETRANSLATE(J2,"zh-TW","en")'));

  // 2. Booking with manual EN fields -> writes exact staff English text instead of formula
  const manualRes = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "create",
          payload: {
            title: "數碼防騙講座",
            titleEn: "Digital Anti-Scam Seminar",
            staff: "職員乙",
            category: "講座",
            locationEn: "TWGHs Community Hall",
            summary: "保障長者財產安全",
            summaryEn: "Protect seniors from phone scams.",
            publishToBoard: true,
            sessions: [{ room: ROOM_1, date: "2026-12-21", startTime: "14:00", endTime: "15:30" }]
          }
        })
      }
    })
  );
  assert.equal(manualRes.ok, true);
  const tab1Row3 = sheets.get("工作表1")._data[2];
  assert.equal(tab1Row3[12], "Digital Anti-Scam Seminar");
  assert.equal(tab1Row3[13], "TWGHs Community Hall");
  assert.equal(tab1Row3[14], "Protect seniors from phone scams.");

  // 3. saveBoardStatus with blank textEn -> sets GOOGLETRANSLATE formula; manual textEn -> preserves text
  const stAuto = parseResp(
    sandbox.doPost({
      postData: { contents: JSON.stringify({ action: "saveBoardStatus", text: "午膳時間，下午兩點繼續", tone: "busy" }) }
    })
  );
  assert.equal(stAuto.ok, true);
  assert.ok(stAuto.boardStatus.textEn.includes('GOOGLETRANSLATE('));

  const stManual = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "saveBoardStatus",
          text: "會議進行中",
          textEn: "Meeting in progress",
          tone: "busy"
        })
      }
    })
  );
  assert.equal(stManual.ok, true);
  assert.equal(stManual.boardStatus.textEn, "Meeting in progress");

  const boardResp = parseResp(sandbox.doPost({ postData: { contents: JSON.stringify({ action: "boardData" }) } }));
  assert.equal(boardResp.ok, true);
  assert.equal(boardResp.config.boardTitleEn, "Ching Fat Street Light Public Housing Event Board");
  assert.equal(boardResp.config.busStopNameEn, "Ching Fat Street LPH Bus Terminus");
  assert.equal(boardResp.config.boardStatus.textEn, "Meeting in progress");
  assert.equal(boardResp.boardRows[2][12], "Digital Anti-Scam Seminar");
});
