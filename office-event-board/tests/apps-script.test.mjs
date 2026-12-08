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

  // Mock Google Drive folders & files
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

  // Seed mock root Drive folder
  makeDriveFolder("ROOT_POSTER_FOLDER_ID", "For AI tools Hin");

  // Mock Google Forms (FormApp) & Drive file moves
  const forms = new Map();
  let formSeq = 0;
  const movedFormFiles = [];
  function makeMockForm(title) {
    formSeq++;
    const formId = `FORM_${formSeq}`;
    const items = [];
    const responses = [];
    let accepting = true;
    let closedMsg = "";
    let description = "";
    let confirmMsg = "";
    const fObj = {
      _id: formId,
      _title: title,
      _items: items,
      _responses: responses,
      _getDescription: () => description,
      _getClosedMsg: () => closedMsg,
      _addMockResponse(answerPairs) {
        responses.push({
          getItemResponses: () =>
            answerPairs.map(([qTitle, ans]) => ({
              getItem: () => ({ getTitle: () => qTitle }),
              getResponse: () => ans
            }))
        });
      },
      getId: () => formId,
      getPublishedUrl: () => `https://docs.google.com/forms/d/e/${formId}/viewform`,
      getEditUrl: () => `https://docs.google.com/forms/d/${formId}/edit`,
      setDescription(d) { description = d; return fObj; },
      setConfirmationMessage(m) { confirmMsg = m; return fObj; },
      setAcceptingResponses(flag) { accepting = Boolean(flag); return fObj; },
      isAcceptingResponses: () => accepting,
      setCustomClosedFormMessage(m) { closedMsg = m; return fObj; },
      getResponses: () => responses.slice(),
      addTextItem() {
        const it = { type: "text", title: "", required: false };
        items.push(it);
        return {
          setTitle(t) { it.title = t; return this; },
          setRequired(r) { it.required = Boolean(r); return this; }
        };
      },
      addParagraphTextItem() {
        const it = { type: "paragraph", title: "", required: false };
        items.push(it);
        return {
          setTitle(t) { it.title = t; return this; },
          setRequired(r) { it.required = Boolean(r); return this; }
        };
      },
      addMultipleChoiceItem() {
        const it = { type: "mc", title: "", required: false, choices: [] };
        items.push(it);
        return {
          setTitle(t) { it.title = t; return this; },
          setChoiceValues(arr) { it.choices = arr.slice(); return this; },
          setRequired(r) { it.required = Boolean(r); return this; }
        };
      }
    };
    forms.set(formId, fObj);
    return fObj;
  }

  const installedTriggers = [];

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
    DriveApp: {
      Access: { ANYONE_WITH_LINK: "ANYONE_WITH_LINK" },
      Permission: { VIEW: "VIEW" },
      getFolderById(id) {
        if (!driveFolders.has(id)) throw new Error("Folder not found: " + id);
        return driveFolders.get(id);
      },
      getFileById(id) {
        return {
          getId: () => id,
          moveTo(destFolder) {
            movedFormFiles.push({ fileId: id, destFolderId: destFolder.getId() });
          }
        };
      }
    },
    FormApp: {
      create(title) {
        return makeMockForm(title);
      },
      openById(id) {
        if (!forms.has(id)) throw new Error("Form not found: " + id);
        return forms.get(id);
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
    driveFolders,
    forms,
    movedFormFiles,
    installedTriggers,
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

test("Apps Script Code.gs: auto-creates Drive poster folder for public bookings and detects newest poster file into 活動列表", () => {
  const ROOM_1 = "東華服務站(3座地下)";
  const existingTab1 = [
    ["活動名稱", "日期", "時間", "地點", "分類", "總名額", "已報名", "海報連結", "報名連結", "簡介", "顯示"]
  ];
  const env = createMockSpreadsheetEnv(existingTab1);
  const { sandbox, sheets, driveFolders, installedTriggers } = env;

  sandbox.setupWorkbook();

  // Verify 5-min trigger is installed idempotently (calling setupWorkbook twice still leaves 1 trigger)
  sandbox.setupWorkbook();
  assert.equal(installedTriggers.filter((t) => t.getHandlerFunction() === "scanPosterFolders").length, 1);

  // Configure root poster folder URL in 設定!B5
  const settingsSheet = sheets.get("設定");
  settingsSheet.getRange(5, 2).setValue("https://drive.google.com/drive/folders/ROOT_POSTER_FOLDER_ID?usp=sharing");

  const getCfg = parseResp(sandbox.doGet({ parameter: {} }));
  assert.equal(getCfg.config.posterDriveEnabled, true);

  // 1. Internal meeting (publishToBoard=false) must NOT create a poster subfolder
  const internalResp = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "create",
          payload: {
            title: "職員例會",
            staff: "IC",
            publishToBoard: false,
            sessions: [{ room: ROOM_1, date: "2026-12-10", startTime: "09:00", endTime: "10:00" }]
          }
        })
      }
    })
  );
  assert.equal(internalResp.ok, true);
  assert.equal(internalResp.posterFolderUrl || "", "");
  assert.equal(driveFolders.get("ROOT_POSTER_FOLDER_ID")._subFolders.length, 0);

  // 2. Public multi-session booking auto-creates ONE subfolder and returns posterFolderUrl
  const pubResp = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "create",
          payload: {
            title: "冬至湯圓工作坊",
            staff: "阿文",
            publishToBoard: true,
            sessions: [
              { room: ROOM_1, date: "2026-12-18", startTime: "14:00", endTime: "16:00", note: "第一場" },
              { room: ROOM_1, date: "2026-12-19", startTime: "14:00", endTime: "16:00", note: "第二場" }
            ]
          }
        })
      }
    })
  );
  assert.equal(pubResp.ok, true);
  assert.match(pubResp.posterFolderUrl, /^https:\/\/drive\.google\.com\/drive\/folders\/SUBFOLDER_1$/);
  const createdSub = driveFolders.get("SUBFOLDER_1");
  assert.ok(createdSub);
  assert.match(createdSub.getName(), /2026-12-18_冬至湯圓工作坊/);

  // 3. Drop non-poster .txt + older v1 JPG + newer v2 PNG into subfolder -> scanPosterFolders picks newest v2 PNG!
  createdSub._addMockFile({ id: "FILE_TXT", name: "notes.txt", mimeType: "text/plain", lastUpdatedMs: 3000 });
  createdSub._addMockFile({ id: "FILE_V1", name: "poster_v1.jpg", mimeType: "image/jpeg", lastUpdatedMs: 1000 });
  const v2File = createdSub._addMockFile({ id: "FILE_V2", name: "poster_v2.png", mimeType: "image/png", lastUpdatedMs: 2000 });

  const scanResp = parseResp(
    sandbox.doPost({
      postData: { contents: JSON.stringify({ action: "scanPosters" }) }
    })
  );
  assert.equal(scanResp.ok, true);
  assert.equal(scanResp.updatedGroups, 1);
  assert.equal(v2File._getSharingCalls(), 1);

  // Poster URL must now appear in BOTH 活動室預約 rows AND Tab 1 (活動列表) column H (index 7)!
  const boardData = sheets.get("工作表1")._data;
  assert.equal(boardData[1][0], "冬至湯圓工作坊");
  assert.equal(boardData[1][7], "https://drive.google.com/file/d/FILE_V2/view?usp=drivesdk");
  assert.equal(scanResp.bookings.filter((b) => b.title === "冬至湯圓工作坊" && b.posterUrl === "https://drive.google.com/file/d/FILE_V2/view?usp=drivesdk").length, 2);

  // 4. Editing Session 2 must reuse existing folder (no duplicate folder created, posterFolderCreated=false)
  const secondId = pubResp.createdIds[1];
  const editS2Resp = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "update",
          bookingId: secondId,
          payload: {
            title: "冬至湯圓工作坊（改名）",
            room: ROOM_1,
            date: "2026-12-19",
            startTime: "15:00",
            endTime: "17:00",
            staff: "阿文",
            publishToBoard: true,
            note: "第二場"
          }
        })
      }
    })
  );
  assert.equal(editS2Resp.ok, true);
  assert.equal(editS2Resp.posterFolderCreated, false);
  assert.equal(driveFolders.get("ROOT_POSTER_FOLDER_ID")._subFolders.length, 1);

  // 5. Past completed event (2020-01-01) must be skipped during scan to protect Drive quota
  const pastResp = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "create",
          payload: {
            title: "舊活動測試",
            staff: "阿文",
            publishToBoard: true,
            sessions: [{ room: ROOM_1, date: "2020-01-01", startTime: "10:00", endTime: "11:00" }]
          }
        })
      }
    })
  );
  assert.equal(pastResp.ok, true);

  // 6. Trashing all poster files in active event's folder clears stale Drive link from 活動列表
  createdSub._files.length = 0;
  // 7. Team PIN protects scanPosters endpoint
  settingsSheet.getRange(4, 2).setValue("9988");
  const unauthScan = parseResp(
    sandbox.doPost({
      postData: { contents: JSON.stringify({ action: "scanPosters" }) }
    })
  );
  assert.equal(unauthScan.ok, false);
  assert.equal(unauthScan.code, "UNAUTHORIZED");

  const authScan = parseResp(
    sandbox.doPost({
      postData: { contents: JSON.stringify({ action: "scanPosters", pin: "9988" }) }
    })
  );
  assert.equal(authScan.ok, true);
  // Only the 1 upcoming event should be scanned (2020-01-01 past event skipped!)
  assert.equal(authScan.scannedGroups, 1);
  // Stale trashed poster link should be cleared on Tab 1
  const updatedBoard = sheets.get("工作表1")._data;
  const winterRow = updatedBoard.find((r) => r && r[0] === "冬至湯圓工作坊（改名）");
  assert.equal(winterRow[7], "");
});

test("Apps Script Code.gs: auto-creates Google Form with 1-4 headcount, sums responses, auto-closes at capacity, re-opens on capacity increase, and closes on cancel", () => {
  const ROOM_1 = "東華服務站(3座地下)";
  const existingTab1 = [
    ["活動名稱", "日期", "時間", "地點", "分類", "總名額", "已報名", "海報連結", "報名連結", "簡介", "顯示"]
  ];
  const env = createMockSpreadsheetEnv(existingTab1);
  const { sandbox, sheets, forms, movedFormFiles } = env;

  sandbox.setupWorkbook();
  sheets.get("設定").getRange(5, 2).setValue("https://drive.google.com/drive/folders/ROOT_POSTER_FOLDER_ID");

  // 1. Create public event with autoCreateForm=true and capacity=5
  const createResp = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "create",
          payload: {
            title: "親子手工班",
            staff: "Hin",
            category: "工作坊",
            capacity: "5",
            publishToBoard: true,
            autoCreateForm: true,
            summary: "歡迎一家大細參加",
            sessions: [{ room: ROOM_1, date: "2026-12-20", startTime: "14:00", endTime: "16:00" }]
          }
        })
      }
    })
  );
  assert.equal(createResp.ok, true);
  assert.equal(createResp.formCreated, true);
  assert.equal(createResp.formId, "FORM_1");
  assert.equal(createResp.regUrl, "https://docs.google.com/forms/d/e/FORM_1/viewform");
  assert.equal(createResp.formEditUrl, "https://docs.google.com/forms/d/FORM_1/edit");
  // Form file moved into event's Drive subfolder
  assert.equal(movedFormFiles.length, 1);
  assert.equal(movedFormFiles[0].fileId, "FORM_1");
  assert.equal(movedFormFiles[0].destFolderId, "SUBFOLDER_1");

  // Check form has the 1-4 headcount question
  const createdForm = forms.get("FORM_1");
  assert.ok(createdForm._items.some((it) => it.title.includes("參加人數") && it.choices.includes("4人")));

  // Tab 1 (活動列表) immediately has the published registration URL in col I (index 8)
  assert.equal(sheets.get("工作表1")._data[1][8], "https://docs.google.com/forms/d/e/FORM_1/viewform");

  // 2. Family A signs up for 3 people -> headcount = 3 (< 5), form remains OPEN
  createdForm._addMockResponse([
    ["中文姓名／稱呼", "陳太"],
    ["聯絡電話", "91234567"],
    ["座數及單位（例如：3座 1205室）", "3座 1205室"],
    ["參加人數（連同自己在內）", "3人"]
  ]);
  const sync1 = parseResp(
    sandbox.doPost({ postData: { contents: JSON.stringify({ action: "scanPosters" }) } })
  );
  assert.equal(sync1.ok, true);
  assert.equal(sync1.bookings[0].registered, "3");
  assert.equal(createdForm.isAcceptingResponses(), true);

  // 3. Family B signs up for 2 people -> headcount = 5 (>= 5), form AUTO-CLOSES!
  createdForm._addMockResponse([
    ["中文姓名／稱呼", "李生"],
    ["聯絡電話", "98765432"],
    ["座數及單位（例如：3座 1205室）", "2座 0803室"],
    ["參加人數（連同自己在內）", "2人"]
  ]);
  const sync2 = parseResp(
    sandbox.doPost({ postData: { contents: JSON.stringify({ action: "scanPosters" }) } })
  );
  assert.equal(sync2.ok, true);
  assert.equal(sync2.bookings[0].registered, "5");
  assert.equal(createdForm.isAcceptingResponses(), false);
  assert.match(createdForm._getClosedMsg(), /名額已滿/);

  // 4. Staff removes capacity limit ("") on auto-closed form -> form AUTO-REOPENS!
  const clearCapResp = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "update",
          bookingId: createResp.createdIds[0],
          payload: {
            title: "親子手工班",
            room: ROOM_1,
            date: "2026-12-20",
            startTime: "14:00",
            endTime: "16:00",
            staff: "Hin",
            capacity: "",
            publishToBoard: true
          }
        })
      }
    })
  );
  assert.equal(clearCapResp.ok, true);
  assert.equal(createdForm.isAcceptingResponses(), true);

  // 4b. Toggling publishToBoard=false closes the form and 5-min scan does NOT reopen it!
  const unpubResp = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "update",
          bookingId: createResp.createdIds[0],
          payload: {
            title: "親子手工班",
            room: ROOM_1,
            date: "2026-12-20",
            startTime: "14:00",
            endTime: "16:00",
            staff: "Hin",
            capacity: "10",
            publishToBoard: false
          }
        })
      }
    })
  );
  assert.equal(unpubResp.ok, true);
  assert.equal(createdForm.isAcceptingResponses(), false);

  const scanWhileUnpub = parseResp(
    sandbox.doPost({ postData: { contents: JSON.stringify({ action: "scanPosters" }) } })
  );
  assert.equal(scanWhileUnpub.ok, true);
  assert.equal(createdForm.isAcceptingResponses(), false);

  // Re-publishing with capacity=10 reopens the form cleanly
  const repubResp = parseResp(
    sandbox.doPost({
      postData: {
        contents: JSON.stringify({
          action: "update",
          bookingId: createResp.createdIds[0],
          payload: {
            title: "親子手工班",
            room: ROOM_1,
            date: "2026-12-20",
            startTime: "14:00",
            endTime: "16:00",
            staff: "Hin",
            capacity: "10",
            publishToBoard: true
          }
        })
      }
    })
  );
  assert.equal(repubResp.ok, true);
  assert.equal(createdForm.isAcceptingResponses(), true);

  // 5. Cancelling the event group AUTO-CLOSES the registration form!
  const cancelResp = parseResp(
    sandbox.doPost({
      postData: { contents: JSON.stringify({ action: "cancel", groupId: createResp.groupId }) }
    })
  );
  assert.equal(cancelResp.ok, true);
  assert.equal(createdForm.isAcceptingResponses(), false);
});
