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
