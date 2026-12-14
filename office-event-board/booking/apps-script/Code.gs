/**
 * 青發街簡約公屋 — 活動室預約及活動看板一體化後台 (Google Apps Script — 零街坊私隱強化版)
 * ----------------------------------------------------------------------
 * 私隱設計原則（PDPO 資料最小化）：
 * - 本腳本絕不接觸 Google Forms 街坊個人資料（不申請任何表單讀取權限，只處理純數字名額及公開海報連結）。
 * - 街坊報名表由職員自行於私密 Google 帳戶建立，只將公開報名連結貼入預約表，
 *   並於「活動室預約」第 K 欄（已報名）放入純數字公式（如 =COUNTA(...) / =SUM(...) / =IMPORTRANGE(...)）自動更新名額。
 * - 一旦於「設定」分頁填入團隊存取碼 (Team PIN)，doGet 絕不回傳任何預約、同事姓名、內部會議或資料夾連結；
 *   必須經 POST 驗證 Team PIN 先可載入日程及進行讀寫。
 */

var SHEET_BOOKINGS = "活動室預約";
var SHEET_BOARD = "看板公開表";
var SHEET_SETTINGS = "設定";
var SHEET_FEEDBACK = "意見收集箱";

var BOOKING_HEADERS = [
  "預約編號", "活動群組編號", "活動名稱", "活動室", "日期",
  "開始時間", "結束時間", "負責同事", "分類", "總名額",
  "已報名", "海報連結", "報名連結", "簡介", "上活動看板",
  "狀態", "備註", "更新時間", "海報資料夾",
  "英文活動名稱", "英文地點", "英文簡介"
];

var BOARD_HEADERS = [
  "活動名稱", "日期", "時間", "地點", "分類",
  "總名額", "已報名", "海報連結", "報名連結", "簡介", "顯示"
];

var BOARD_EN_HEADERS = [
  "英文活動名稱", "英文地點", "英文簡介"
];

var FEEDBACK_HEADERS = [
  "編號", "提交時間", "提交同事", "類別", "意見內容", "狀態", "跟進備註"
];

var DEFAULT_ROOMS = ["東華服務站(3座地下)", "東華三院社區中心(3座地下)"];
var DEFAULT_CATEGORIES = ["社區活動", "工作坊", "健康生活", "講座", "節日活動", "內部會議", "其他"];
var DEFAULT_BOARD_TITLE = "青發街簡約公屋活動公佈欄";
var DEFAULT_BOARD_TITLE_EN = "Ching Fat Street Light Public Housing Event Board";
var DEFAULT_BUS_STOP_NAME = "青發街簡約公屋總站";
var DEFAULT_BUS_STOP_NAME_EN = "Ching Fat Street LPH Bus Terminus";
var BOARD_SYNC_COL = 12; // Column L: trailing sync marker ignored by Event Dashboard CSV parser
var BOARD_SYNC_HEADER = "系統同步編號";
var BOARD_SYNC_PREFIX = "SYS:";

function onOpen() {
  try {
    SpreadsheetApp.getUi()
      .createMenu("🏢 活動室預約系統")
      .addItem("1. 初始化 / 檢查工作表", "setupWorkbook")
      .addItem("2. 立即同步至活動看板分頁", "syncDashboardSheet")
      .addItem("3. 立即掃描海報資料夾並更新連結", "scanPosterFolders")
      .addItem("4. 啟用每 5 分鐘自動偵測海報", "installPosterScanTrigger")
      .addItem("5. 匯入「活動列表」全部現有活動（室內＋戶外）至預約月曆", "importAllExistingBoardEvents")
      .addToUi();
  } catch (err) {
    // Non-UI execution context
  }
}

function ensureSheetColumns_(sheet, minCols) {
  try {
    if (typeof sheet.getMaxColumns === "function" && typeof sheet.insertColumnsAfter === "function") {
      var maxC = sheet.getMaxColumns();
      if (maxC < minCols) {
        sheet.insertColumnsAfter(maxC, minCols - maxC);
      }
    }
  } catch (e) {}
}

function getDashboardSheet_(ss) {
  var namedPreferred = ss.getSheetByName("活動列表") || ss.getSheetByName(SHEET_BOARD);
  if (namedPreferred) return namedPreferred;

  var allSheets = (typeof ss.getSheets === "function") ? ss.getSheets() : [];
  for (var i = 0; i < allSheets.length; i++) {
    var sh = allSheets[i];
    var name = sh.getName();
    if (name === SHEET_BOOKINGS || name === SHEET_SETTINGS) continue;
    var a1 = sh.getLastRow() > 0 ? String(sh.getRange(1, 1).getValue() || "").trim() : "";
    if (a1 === "活動名稱") return sh;
  }

  for (var j = 0; j < allSheets.length; j++) {
    var sh2 = allSheets[j];
    var name2 = sh2.getName();
    if (name2 === SHEET_BOOKINGS || name2 === SHEET_SETTINGS) continue;
    if (sh2.getLastRow() === 0) return sh2;
  }

  return ss.insertSheet(SHEET_BOARD);
}

function ensureBoardBilingualCols_(boardSheet) {
  ensureSheetColumns_(boardSheet, BOARD_SYNC_COL + BOARD_EN_HEADERS.length);
  var lastRow = boardSheet.getLastRow();
  var lastCol = Math.max(BOARD_SYNC_COL, boardSheet.getLastColumn());
  var curHdr = lastRow >= 1
    ? boardSheet.getRange(1, 1, 1, lastCol).getValues()[0].map(function (h) { return String(h || "").trim(); })
    : [];

  var findHeaderIdx = function (name) {
    for (var i = 0; i < curHdr.length; i++) {
      if (curHdr[i] === name) return i;
    }
    return -1;
  };

  var nextFreeIdx = BOARD_SYNC_COL;
  while (nextFreeIdx < curHdr.length && curHdr[nextFreeIdx] !== "" && BOARD_EN_HEADERS.indexOf(curHdr[nextFreeIdx]) === -1) {
    nextFreeIdx++;
  }

  var allocIdx = function (name) {
    var existing = findHeaderIdx(name);
    if (existing >= 0) return existing;
    while (nextFreeIdx < curHdr.length && curHdr[nextFreeIdx] !== "") {
      nextFreeIdx++;
    }
    var targetIdx = nextFreeIdx;
    curHdr[targetIdx] = name;
    nextFreeIdx++;
    return targetIdx;
  };

  var titleIdx = allocIdx(BOARD_EN_HEADERS[0]);
  var locIdx = allocIdx(BOARD_EN_HEADERS[1]);
  var summaryIdx = allocIdx(BOARD_EN_HEADERS[2]);
  var totalCols = Math.max(BOARD_SYNC_COL, titleIdx + 1, locIdx + 1, summaryIdx + 1);
  ensureSheetColumns_(boardSheet, totalCols);

  if (lastRow >= 1) {
    var colsToWrite = [
      { idx: titleIdx, name: BOARD_EN_HEADERS[0] },
      { idx: locIdx, name: BOARD_EN_HEADERS[1] },
      { idx: summaryIdx, name: BOARD_EN_HEADERS[2] }
    ];
    for (var c = 0; c < colsToWrite.length; c++) {
      var cell = boardSheet.getRange(1, colsToWrite[c].idx + 1);
      if (String(cell.getValue() || "").trim() !== colsToWrite[c].name) {
        cell.setValue(colsToWrite[c].name);
        cell.setFontWeight("bold");
        cell.setBackground("#0F766E");
        cell.setFontColor("#FFFFFF");
      }
    }
  }

  return {
    titleIdx: titleIdx,
    locIdx: locIdx,
    summaryIdx: summaryIdx,
    totalCols: totalCols
  };
}

function setupWorkbook() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  // 1. 看板工作表（優先沿用現有「活動列表」分頁，完全保留原有戶外及手動活動！）
  var boardSheet = getDashboardSheet_(ss);
  ensureSheetColumns_(boardSheet, BOARD_SYNC_COL);
  if (boardSheet.getLastRow() === 0) {
    var initHeaders = BOARD_HEADERS.concat([BOARD_SYNC_HEADER]).concat(BOARD_EN_HEADERS);
    ensureSheetColumns_(boardSheet, initHeaders.length);
    boardSheet.getRange(1, 1, 1, initHeaders.length).setValues([initHeaders]);
    styleHeaderRow_(boardSheet, initHeaders.length, "#0F766E");
    boardSheet.setFrozenRows(1);
  } else {
    var syncHdr = String(boardSheet.getRange(1, BOARD_SYNC_COL).getValue() || "").trim();
    if (!syncHdr) {
      boardSheet.getRange(1, BOARD_SYNC_COL).setValue(BOARD_SYNC_HEADER);
    }
    ensureBoardBilingualCols_(boardSheet);
  }

  // 2. 活動室預約
  var bookingSheet = ss.getSheetByName(SHEET_BOOKINGS);
  if (!bookingSheet) {
    bookingSheet = ss.insertSheet(SHEET_BOOKINGS);
  }
  ensureSheetColumns_(bookingSheet, BOOKING_HEADERS.length);
  if (bookingSheet.getLastRow() === 0) {
    bookingSheet.getRange(1, 1, 1, BOOKING_HEADERS.length).setValues([BOOKING_HEADERS]);
    styleHeaderRow_(bookingSheet, BOOKING_HEADERS.length, "#1E3A5F");
    bookingSheet.setFrozenRows(1);
    bookingSheet.setColumnWidth(1, 145);
    bookingSheet.setColumnWidth(2, 130);
    bookingSheet.setColumnWidth(3, 210);
    bookingSheet.setColumnWidth(4, 210);
    bookingSheet.setColumnWidth(5, 110);
    bookingSheet.setColumnWidth(6, 85);
    bookingSheet.setColumnWidth(7, 85);
    bookingSheet.setColumnWidth(8, 100);
    try {
      bookingSheet.getRange(2, 5, 500, 3).setNumberFormat("@");
    } catch (e) {}
  } else {
    for (var bhCol = 19; bhCol <= BOOKING_HEADERS.length; bhCol++) {
      var curHdrVal = String(bookingSheet.getRange(1, bhCol).getValue() || "").trim();
      if (!curHdrVal) {
        var hdrCell = bookingSheet.getRange(1, bhCol);
        hdrCell.setValue(BOOKING_HEADERS[bhCol - 1]);
        hdrCell.setFontWeight("bold");
        hdrCell.setBackground("#1E3A5F");
        hdrCell.setFontColor("#FFFFFF");
      }
    }
  }

  // 3. 設定
  var settingsSheet = ss.getSheetByName(SHEET_SETTINGS);
  if (!settingsSheet) {
    settingsSheet = ss.insertSheet(SHEET_SETTINGS);
  }
  if (settingsSheet.getLastRow() === 0) {
    var defaultRows = [
      ["項目", "設定值", "說明"],
      ["活動室名稱（逗號分隔）", DEFAULT_ROOMS.join(", "), "可自由改名，系統會自動套用"],
      ["活動分類（逗號分隔）", DEFAULT_CATEGORIES.join(", "), "預約表單下拉分類選項"],
      ["團隊存取碼（強烈建議填寫）", "", "填入密碼後，同事打開預約頁及修改／預約皆須先驗證此碼，防止外人查閱內部日程"],
      ["海報主資料夾（貼上 Drive 連結或 ID，留空停用）", "", "只放公開宣傳海報，切勿放街坊報名表單；主資料夾請設為「受限制」，只加授權職員電郵"],
      ["活動看板公開 CSV 連結（貼上看板公開表 CSV）", "", "填寫後所有同事於預約系統按「📺 活動看板」會自動連去正式看板，不再顯示示範版"],
      ["活動看板密碼（留空則與團隊存取碼相同）", "", "填寫後看板會驗證此碼；留空則自動共用上方團隊存取碼"],
      ["活動看板真實標題", DEFAULT_BOARD_TITLE, "解鎖後於公眾／電視活動看板顯示之標題"],
      ["實時巴士站顯示名稱", DEFAULT_BUS_STOP_NAME, "解鎖後於活動看板實時巴士專區顯示之站名"],
      ["看板即時狀態文字", "", "例如：會議進行中，如有查詢請稍候（可於預約系統「📢 看板狀態」即時修改）"],
      ["看板即時狀態樣式", "busy", "可選：busy（橙）/ alert（紅）/ open（綠）/ info（藍）"],
      ["看板即時狀態更新時間", "", "系統自動紀錄最後更新狀態時間"],
      ["使用提示", "請確保本試算表共用權限為「受限制」，只將第 1 個活動看板分頁「發佈到網絡 (CSV)」！", "已報名人數請於活動室預約第 K 欄填純數字公式（如 =COUNTA(...) 或 =IMPORTRANGE(...)）"],
      ["活動看板英文標題", DEFAULT_BOARD_TITLE_EN, "雙語或英文模式下活動看板頂部英文標題"],
      ["實時巴士站英文名稱", DEFAULT_BUS_STOP_NAME_EN, "雙語或英文模式下實時巴士專區英文站名"],
      ["看板即時狀態英文", "", "留空時由 Google 試算表公式自動翻譯上方中文即時狀態"]
    ];
    settingsSheet.getRange(1, 1, defaultRows.length, 3).setValues(defaultRows);
    styleHeaderRow_(settingsSheet, 3, "#334155");
    settingsSheet.setFrozenRows(1);
    settingsSheet.setColumnWidth(1, 240);
    settingsSheet.setColumnWidth(2, 340);
    settingsSheet.setColumnWidth(3, 420);
    try {
      settingsSheet.getRange(4, 2).setNumberFormat("@");
      settingsSheet.getRange(7, 2).setNumberFormat("@");
    } catch (e) {}
  } else {
    var existingSettingKeys = settingsSheet.getRange(1, 1, settingsSheet.getLastRow(), 1).getValues();
    var hasPosterSetting = false;
    var hasBoardCsvSetting = false;
    var hasBoardPinSetting = false;
    var hasBoardTitleSetting = false;
    var hasBusStopSetting = false;
    var hasStatusTextSetting = false;
    var hasStatusToneSetting = false;
    var hasStatusTimeSetting = false;
    var hasBoardTitleEnSetting = false;
    var hasBusStopEnSetting = false;
    var hasStatusTextEnSetting = false;
    for (var sk = 0; sk < existingSettingKeys.length; sk++) {
      var kTxt = String(existingSettingKeys[sk][0] || "");
      if (kTxt.indexOf("海報主資料夾") !== -1) hasPosterSetting = true;
      if (kTxt.indexOf("活動看板公開 CSV") !== -1 || kTxt.indexOf("看板 CSV") !== -1) hasBoardCsvSetting = true;
      if (kTxt.indexOf("活動看板密碼") !== -1) hasBoardPinSetting = true;
      if (kTxt.indexOf("活動看板真實標題") !== -1) hasBoardTitleSetting = true;
      if (kTxt.indexOf("實時巴士站顯示名稱") !== -1) hasBusStopSetting = true;
      if (kTxt.indexOf("看板即時狀態文字") !== -1) hasStatusTextSetting = true;
      if (kTxt.indexOf("看板即時狀態樣式") !== -1) hasStatusToneSetting = true;
      if (kTxt.indexOf("看板即時狀態更新時間") !== -1) hasStatusTimeSetting = true;
      if (kTxt.indexOf("活動看板英文標題") !== -1) hasBoardTitleEnSetting = true;
      if (kTxt.indexOf("實時巴士站英文名稱") !== -1) hasBusStopEnSetting = true;
      if (kTxt.indexOf("看板即時狀態英文") !== -1) hasStatusTextEnSetting = true;
    }
    if (!hasPosterSetting) {
      settingsSheet.appendRow([
        "海報主資料夾（貼上 Drive 連結或 ID，留空停用）",
        "",
        "只放公開宣傳海報，切勿放街坊報名表單；主資料夾請設為「受限制」，只加授權職員電郵"
      ]);
    }
    if (!hasBoardCsvSetting) {
      settingsSheet.appendRow([
        "活動看板公開 CSV 連結（貼上看板公開表 CSV）",
        "",
        "填寫後所有同事於預約系統按「📺 活動看板」會自動連去正式看板，不再顯示示範版"
      ]);
    }
    if (!hasBoardPinSetting) {
      settingsSheet.appendRow([
        "活動看板密碼（留空則與團隊存取碼相同）",
        "",
        "填寫後看板會驗證此碼；留空則自動共用上方團隊存取碼"
      ]);
    }
    if (!hasBoardTitleSetting) {
      settingsSheet.appendRow([
        "活動看板真實標題",
        DEFAULT_BOARD_TITLE,
        "解鎖後於公眾／電視活動看板顯示之標題"
      ]);
    }
    if (!hasBusStopSetting) {
      settingsSheet.appendRow([
        "實時巴士站顯示名稱",
        DEFAULT_BUS_STOP_NAME,
        "解鎖後於活動看板實時巴士專區顯示之站名"
      ]);
    }
    if (!hasStatusTextSetting) {
      settingsSheet.appendRow([
        "看板即時狀態文字",
        "",
        "例如：會議進行中，如有查詢請稍候（可於預約系統「📢 看板狀態」即時修改）"
      ]);
    }
    if (!hasStatusToneSetting) {
      settingsSheet.appendRow([
        "看板即時狀態樣式",
        "busy",
        "可選：busy（橙）/ alert（紅）/ open（綠）/ info（藍）"
      ]);
    }
    if (!hasStatusTimeSetting) {
      settingsSheet.appendRow([
        "看板即時狀態更新時間",
        "",
        "系統自動紀錄最後更新狀態時間"
      ]);
    }
    if (!hasBoardTitleEnSetting) {
      settingsSheet.appendRow([
        "活動看板英文標題",
        DEFAULT_BOARD_TITLE_EN,
        "雙語或英文模式下活動看板頂部英文標題"
      ]);
    }
    if (!hasBusStopEnSetting) {
      settingsSheet.appendRow([
        "實時巴士站英文名稱",
        DEFAULT_BUS_STOP_NAME_EN,
        "雙語或英文模式下實時巴士專區英文站名"
      ]);
    }
    if (!hasStatusTextEnSetting) {
      settingsSheet.appendRow([
        "看板即時狀態英文",
        "",
        "留空時由 Google 試算表公式自動翻譯上方中文即時狀態"
      ]);
    }
  }

  // 4. 意見收集箱
  ensureFeedbackSheet_(ss);

  installPosterScanTrigger();
  syncDashboardSheet();
  return { ok: true };
}

function ensureFeedbackSheet_(ss) {
  var fbSheet = ss.getSheetByName(SHEET_FEEDBACK);
  if (!fbSheet) {
    fbSheet = ss.insertSheet(SHEET_FEEDBACK);
  }
  ensureSheetColumns_(fbSheet, FEEDBACK_HEADERS.length);
  if (fbSheet.getLastRow() === 0) {
    fbSheet.getRange(1, 1, 1, FEEDBACK_HEADERS.length).setValues([FEEDBACK_HEADERS]);
    styleHeaderRow_(fbSheet, FEEDBACK_HEADERS.length, "#0F766E");
    fbSheet.setFrozenRows(1);
    fbSheet.setColumnWidth(1, 145);
    fbSheet.setColumnWidth(2, 150);
    fbSheet.setColumnWidth(3, 110);
    fbSheet.setColumnWidth(4, 115);
    fbSheet.setColumnWidth(5, 380);
    fbSheet.setColumnWidth(6, 95);
    fbSheet.setColumnWidth(7, 220);
  }
  return fbSheet;
}

function readFeedback_(ss) {
  var sh = ss.getSheetByName(SHEET_FEEDBACK);
  if (!sh || sh.getLastRow() < 2) return [];
  ensureSheetColumns_(sh, FEEDBACK_HEADERS.length);
  var tz = getTz_(ss);
  var numRows = sh.getLastRow() - 1;
  var range = sh.getRange(2, 1, numRows, FEEDBACK_HEADERS.length);
  var vals = range.getValues();
  var dispVals = (typeof range.getDisplayValues === "function") ? range.getDisplayValues() : vals;
  var list = [];
  for (var i = vals.length - 1; i >= 0; i--) {
    var r = vals[i];
    var d = dispVals[i] || r;
    var content = String(d[4] != null && d[4] !== "" ? d[4] : (r[4] || "")).trim();
    var staff = String(d[2] != null && d[2] !== "" ? d[2] : (r[2] || "")).trim();
    if (!content && !staff) continue;
    var createdAt = (r[1] instanceof Date)
      ? Utilities.formatDate(r[1], tz, "yyyy-MM-dd HH:mm:ss")
      : String(d[1] || r[1] || "").trim();
    list.push({
      id: String(d[0] || r[0] || ("FB-" + (i + 2))).trim(),
      createdAt: createdAt,
      staff: staff,
      category: String(d[3] || r[3] || "其他").trim(),
      content: content,
      status: String(d[5] || r[5] || "待處理").trim(),
      reply: String(d[6] || r[6] || "").trim()
    });
  }
  return list;
}

function upsertSettingRow_(ss, matchKeywords, defaultLabel, value, defaultDesc) {
  var setSheet = ss.getSheetByName(SHEET_SETTINGS);
  if (!setSheet) {
    setSheet = ss.insertSheet(SHEET_SETTINGS);
  }
  var lastS = setSheet.getLastRow();
  var updatedRowIdx = -1;
  if (lastS >= 2) {
    var sKeys = setSheet.getRange(1, 1, lastS, 1).getValues();
    for (var si = 1; si < sKeys.length; si++) {
      var skStr = String(sKeys[si][0] || "");
      for (var ki = 0; ki < matchKeywords.length; ki++) {
        if (skStr.indexOf(matchKeywords[ki]) !== -1) {
          updatedRowIdx = si + 1;
          break;
        }
      }
      if (updatedRowIdx > 0) break;
    }
  }
  if (updatedRowIdx > 0) {
    setSheet.getRange(updatedRowIdx, 2).setValue(value);
    return updatedRowIdx;
  }
  setSheet.appendRow([defaultLabel, value, defaultDesc || ""]);
  return setSheet.getLastRow();
}

function styleHeaderRow_(sheet, colCount, bgHex) {
  var r = sheet.getRange(1, 1, 1, colCount);
  r.setFontWeight("bold");
  r.setBackground(bgHex);
  r.setFontColor("#FFFFFF");
}

function getTz_(ss) {
  try {
    if (ss && typeof ss.getSpreadsheetTimeZone === "function") {
      var tz = ss.getSpreadsheetTimeZone();
      if (tz) return tz;
    }
    return Session.getScriptTimeZone() || "Asia/Hong_Kong";
  } catch (e) {
    return "Asia/Hong_Kong";
  }
}

function pad2_(n) {
  var s = String(n);
  return s.length < 2 ? "0" + s : s;
}

function formatDateCell_(val, displayVal, tz) {
  var disp = String(displayVal == null ? "" : displayVal).trim().replace(/\//g, "-");
  var dm = disp.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (dm) return dm[1] + "-" + pad2_(dm[2]) + "-" + pad2_(dm[3]);
  if (val instanceof Date) return Utilities.formatDate(val, tz || "Asia/Hong_Kong", "yyyy-MM-dd");
  var s = String(val == null ? "" : val).trim().replace(/\//g, "-");
  var m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (!m) return s;
  return m[1] + "-" + pad2_(m[2]) + "-" + pad2_(m[3]);
}

function formatTimeCell_(val, displayVal, tz) {
  var disp = String(displayVal == null ? "" : displayVal).trim();
  var dm = disp.match(/^(\d{1,2}):(\d{2})/);
  if (dm) return pad2_(dm[1]) + ":" + dm[2];
  if (val instanceof Date) return Utilities.formatDate(val, tz || "Asia/Hong_Kong", "HH:mm");
  var s = String(val == null ? "" : val).trim();
  var m = s.match(/^(\d{1,2}):(\d{2})/);
  if (!m) return s;
  return pad2_(m[1]) + ":" + m[2];
}

function parseMinutes_(hhmm) {
  var s = formatTimeCell_(hhmm, hhmm, "Asia/Hong_Kong");
  var m = s.match(/^(\d{2}):(\d{2})$/);
  if (!m) return null;
  var hh = Number(m[1]);
  var mm = Number(m[2]);
  if (hh < 0 || hh > 23 || mm < 0 || mm > 59) return null;
  return hh * 60 + mm;
}

function hasOverlap_(startA, endA, startB, endB) {
  var sA = parseMinutes_(startA);
  var eA = parseMinutes_(endA);
  var sB = parseMinutes_(startB);
  var eB = parseMinutes_(endB);
  if (sA === null || eA === null || sB === null || eB === null) return false;
  if (eA <= sA || eB <= sB) return false;
  return sA < eB && sB < eA;
}

function sanitizeText_(val) {
  var s = String(val == null ? "" : val).trim();
  if (!s) return "";
  if (/^[=+\-@\t\r]/.test(s)) return "'" + s;
  return s;
}

function sanitizeSafeUrl_(val) {
  var s = String(val == null ? "" : val).trim();
  if (!s) return "";
  if (!/^https?:\/\/[^\s]+$/i.test(s)) return "";
  return s;
}

function sanitizeNumericCell_(val) {
  var s = String(val == null ? "" : val).trim();
  if (!s) return "";
  if (/^\d+(\.\d+)?$/.test(s)) return s;
  return sanitizeText_(s);
}

function extractDriveFolderId_(input) {
  var s = String(input == null ? "" : input).trim();
  if (!s) return "";
  var m = s.match(/\/folders\/([a-zA-Z0-9_-]+)/);
  if (m) return m[1];
  var q = s.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (q) return q[1];
  if (/^[a-zA-Z0-9_-]{10,}$/.test(s)) return s;
  return "";
}

function normalizeBoardCsvSetting_(raw) {
  var s = sanitizeSafeUrl_(raw);
  if (!s) return "";
  var m = s.match(/[?&]sheet=([^&#]+)/i);
  if (m && s.split("?")[0].indexOf("docs.google.com/spreadsheets") === -1) {
    try {
      s = sanitizeSafeUrl_(decodeURIComponent(m[1]));
    } catch (e) {
      s = sanitizeSafeUrl_(m[1]);
    }
  }
  return s;
}

function readSettings_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_SETTINGS);
  if (!sh || sh.getLastRow() < 2) {
    return {
      rooms: DEFAULT_ROOMS.slice(),
      categories: DEFAULT_CATEGORIES.slice(),
      pin: "",
      boardPin: "",
      posterRootFolderId: "",
      boardCsvUrl: "",
      boardTitle: DEFAULT_BOARD_TITLE,
      boardTitleEn: DEFAULT_BOARD_TITLE_EN,
      busStopName: DEFAULT_BUS_STOP_NAME,
      busStopNameEn: DEFAULT_BUS_STOP_NAME_EN,
      boardStatusText: "",
      boardStatusTextEn: "",
      boardStatusTone: "busy",
      boardStatusUpdatedAt: ""
    };
  }
  var range = sh.getRange(1, 1, sh.getLastRow(), 2);
  var vals = (typeof range.getDisplayValues === "function") ? range.getDisplayValues() : range.getValues();
  var rooms = DEFAULT_ROOMS.slice();
  var categories = DEFAULT_CATEGORIES.slice();
  var pin = "";
  var boardPin = "";
  var posterRootFolderId = "";
  var boardCsvUrl = "";
  var boardTitle = DEFAULT_BOARD_TITLE;
  var boardTitleEn = DEFAULT_BOARD_TITLE_EN;
  var busStopName = DEFAULT_BUS_STOP_NAME;
  var busStopNameEn = DEFAULT_BUS_STOP_NAME_EN;
  var boardStatusText = "";
  var boardStatusTextEn = "";
  var boardStatusTone = "busy";
  var boardStatusUpdatedAt = "";

  for (var i = 1; i < vals.length; i++) {
    var key = String(vals[i][0] || "").trim();
    var v = String(vals[i][1] == null ? "" : vals[i][1]).trim();
    if (key.indexOf("活動室") !== -1 && v) {
      var parsedRooms = v.split(/[,，、]+/).map(function (x) { return x.trim(); }).filter(Boolean);
      if (parsedRooms.length) rooms = parsedRooms;
    } else if (key.indexOf("分類") !== -1 && v) {
      var parsedCats = v.split(/[,，、]+/).map(function (x) { return x.trim(); }).filter(Boolean);
      if (parsedCats.length) categories = parsedCats;
    } else if (key.indexOf("活動看板密碼") !== -1) {
      boardPin = v;
    } else if (key.indexOf("存取碼") !== -1) {
      pin = v;
    } else if (key.indexOf("海報主資料夾") !== -1 && v) {
      posterRootFolderId = extractDriveFolderId_(v);
    } else if ((key.indexOf("活動看板公開 CSV") !== -1 || key.indexOf("看板 CSV") !== -1) && v) {
      boardCsvUrl = normalizeBoardCsvSetting_(v);
    } else if (key.indexOf("活動看板真實標題") !== -1 && v) {
      boardTitle = v;
    } else if (key.indexOf("活動看板英文標題") !== -1 && v) {
      boardTitleEn = v;
    } else if (key.indexOf("實時巴士站顯示名稱") !== -1 && v) {
      busStopName = v;
    } else if (key.indexOf("實時巴士站英文名稱") !== -1 && v) {
      busStopNameEn = v;
    } else if (key.indexOf("看板即時狀態文字") !== -1) {
      boardStatusText = v;
    } else if (key.indexOf("看板即時狀態英文") !== -1) {
      boardStatusTextEn = v;
    } else if (key.indexOf("看板即時狀態樣式") !== -1 && v) {
      boardStatusTone = v;
    } else if (key.indexOf("看板即時狀態更新時間") !== -1) {
      boardStatusUpdatedAt = v;
    }
  }
  return {
    rooms: rooms,
    categories: categories,
    pin: pin,
    boardPin: boardPin,
    posterRootFolderId: posterRootFolderId,
    boardCsvUrl: boardCsvUrl,
    boardTitle: boardTitle,
    boardTitleEn: boardTitleEn,
    busStopName: busStopName,
    busStopNameEn: busStopNameEn,
    boardStatusText: boardStatusText,
    boardStatusTextEn: boardStatusTextEn,
    boardStatusTone: boardStatusTone,
    boardStatusUpdatedAt: boardStatusUpdatedAt
  };
}

function readBookings_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_BOOKINGS);
  if (!sh || sh.getLastRow() < 2) return [];
  ensureSheetColumns_(sh, BOOKING_HEADERS.length);

  var tz = getTz_(ss);
  var numRows = sh.getLastRow() - 1;
  var range = sh.getRange(2, 1, numRows, BOOKING_HEADERS.length);
  var vals = range.getValues();
  var dispVals = (typeof range.getDisplayValues === "function") ? range.getDisplayValues() : vals;
  var formulas = (typeof range.getFormulas === "function") ? range.getFormulas() : null;

  var list = [];
  for (var i = 0; i < vals.length; i++) {
    var r = vals[i];
    var d = dispVals[i] || r;
    var f = formulas ? formulas[i] : null;
    var id = String(r[0] || "").trim();
    var title = String(r[2] || "").trim();
    if (!id && !title) continue;
    var regFormula = (f && f[10]) ? String(f[10]).trim() : "";

    list.push({
      rowNumber: i + 2,
      id: id || ("ROW-" + (i + 2)),
      groupId: String(r[1] || "").trim() || id || ("ROW-" + (i + 2)),
      title: title,
      titleEn: String(r[19] || "").trim(),
      room: String(r[3] || "").trim(),
      locationEn: String(r[20] || "").trim(),
      date: formatDateCell_(r[4], d[4], tz),
      startTime: formatTimeCell_(r[5], d[5], tz),
      endTime: formatTimeCell_(r[6], d[6], tz),
      staff: String(r[7] || "").trim(),
      category: String(r[8] || "").trim() || "社區活動",
      capacity: r[9] === "" || r[9] == null ? "" : String(r[9]).trim(),
      registered: r[10] === "" || r[10] == null ? "" : String(r[10]).trim(),
      hasRegisteredFormula: Boolean(regFormula && regFormula.indexOf("=") === 0),
      posterUrl: String(r[11] || "").trim(),
      regUrl: String(r[12] || "").trim(),
      summary: String(r[13] || "").trim(),
      summaryEn: String(r[21] || "").trim(),
      publishToBoard: String(r[14] || "").trim() === "是",
      status: String(r[15] || "").trim() || "已確認",
      note: String(r[16] || "").trim(),
      updatedAt: r[17] instanceof Date ? Utilities.formatDate(r[17], tz, "yyyy-MM-dd HH:mm:ss") : String(r[17] || "").trim(),
      posterFolderUrl: sanitizeSafeUrl_(r[18])
    });
  }
  return list;
}

function isActiveStatus_(status) {
  var s = String(status || "已確認").trim();
  return s !== "已取消" && s.toLowerCase() !== "cancelled";
}

function findServerConflicts_(candidates, existingBookings, excludeIds, checkedRooms) {
  var exMap = {};
  (excludeIds || []).forEach(function (id) { exMap[String(id)] = true; });
  var checkedMap = null;
  if (Array.isArray(checkedRooms) && checkedRooms.length) {
    checkedMap = {};
    for (var r = 0; r < checkedRooms.length; r++) {
      checkedMap[String(checkedRooms[r] || "").trim()] = true;
    }
  }
  var conflicts = [];

  for (var i = 0; i < candidates.length; i++) {
    var c = candidates[i];
    if (checkedMap && !checkedMap[String(c.room || "").trim()]) continue;
    for (var j = 0; j < existingBookings.length; j++) {
      var b = existingBookings[j];
      if (!isActiveStatus_(b.status)) continue;
      if (exMap[String(b.id)]) continue;
      if (b.room === c.room && b.date === c.date && hasOverlap_(c.startTime, c.endTime, b.startTime, b.endTime)) {
        conflicts.push({
          sessionIndex: i,
          room: b.room,
          date: b.date,
          startTime: b.startTime,
          endTime: b.endTime,
          title: b.title,
          staff: b.staff,
          bookingId: b.id
        });
      }
    }
  }
  return conflicts;
}

function isSystemSyncMarker_(marker, knownGroupMap) {
  if (!marker) return false;
  if (marker.indexOf(BOARD_SYNC_PREFIX) === 0) return true;
  if (marker.indexOf("GRP-") === 0 || marker.indexOf("BK-") === 0 || marker.indexOf("ROW-") === 0) return true;
  if (knownGroupMap && knownGroupMap[marker]) return true;
  return false;
}

function syncDashboardSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var boardSheet = getDashboardSheet_(ss);
  var enCols = ensureBoardBilingualCols_(boardSheet);
  var outWidth = Math.max(BOARD_SYNC_COL, enCols.totalCols);
  ensureSheetColumns_(boardSheet, outWidth);

  var allBookings = readBookings_();
  var knownGroupMap = {};
  for (var a = 0; a < allBookings.length; a++) {
    if (allBookings[a].groupId) knownGroupMap[allBookings[a].groupId] = true;
    if (allBookings[a].id) knownGroupMap[allBookings[a].id] = true;
  }

  var bookings = allBookings.filter(function (b) {
    return isActiveStatus_(b.status) && b.publishToBoard;
  });

  var groupOrder = [];
  var groups = {};
  for (var i = 0; i < bookings.length; i++) {
    var b = bookings[i];
    var key = b.groupId || b.id;
    if (!groups[key]) {
      groups[key] = [];
      groupOrder.push(key);
    }
    groups[key].push(b);
  }

  var entries = [];
  for (var g = 0; g < groupOrder.length; g++) {
    var gKey = groupOrder[g];
    var items = groups[gKey];
    items.sort(function (x, y) {
      var dCmp = x.date.localeCompare(y.date);
      return dCmp !== 0 ? dCmp : x.startTime.localeCompare(y.startTime);
    });

    var lead = items[0];
    var quotaSource = lead;
    for (var q = 0; q < items.length; q++) {
      if (items[q].hasRegisteredFormula) { quotaSource = items[q]; break; }
    }
    if (quotaSource === lead && !lead.registered) {
      for (var q2 = 0; q2 < items.length; q2++) {
        if (items[q2].registered !== "") { quotaSource = items[q2]; break; }
      }
    }

    var roomSeen = {};
    var uniqueRooms = [];
    for (var r = 0; r < items.length; r++) {
      if (items[r].room && !roomSeen[items[r].room]) {
        roomSeen[items[r].room] = true;
        uniqueRooms.push(items[r].room);
      }
    }

    var firstTimeKey = lead.startTime + "-" + lead.endTime;
    var allSameTime = true;
    var anyNote = false;
    for (var k = 0; k < items.length; k++) {
      if ((items[k].startTime + "-" + items[k].endTime) !== firstTimeKey) allSameTime = false;
      if (items[k].note) anyNote = true;
    }

    var dateCell = "";
    var timeCell = "";
    if (items.length === 1) {
      dateCell = lead.date;
      timeCell = lead.startTime && lead.endTime ? (lead.startTime + " - " + lead.endTime) : lead.startTime;
    } else if (allSameTime && !anyNote) {
      dateCell = items.map(function (x) { return x.date; }).join(", ");
      timeCell = lead.startTime && lead.endTime ? (lead.startTime + " - " + lead.endTime) : "";
    } else {
      dateCell = items.map(function (x) {
        var t = x.startTime && x.endTime ? (x.startTime + "-" + x.endTime) : x.startTime;
        var cleanNote = String(x.note || "").replace(/[,，;；]+/g, " ").trim();
        return [x.date, t, cleanNote].filter(Boolean).join(" ");
      }).join("\n");
      timeCell = "";
    }

    // Pull pure quota numbers via live formula reference to 活動室預約 (zero resident PII!)
    var quotaRow = quotaSource.rowNumber;
    var capFormula = "=IF('" + SHEET_BOOKINGS + "'!J" + quotaRow + "=\"\",\"\",'" + SHEET_BOOKINGS + "'!J" + quotaRow + ")";
    var regFormula = "=IF('" + SHEET_BOOKINGS + "'!K" + quotaRow + "=\"\",\"\",'" + SHEET_BOOKINGS + "'!K" + quotaRow + ")";

    entries.push({
      sortKey: lead.date + "_" + lead.startTime,
      lead: lead,
      core: [
        sanitizeText_(lead.title),
        dateCell,
        timeCell,
        sanitizeText_(uniqueRooms.join(" / ")),
        sanitizeText_(lead.category || "社區活動"),
        capFormula,
        regFormula,
        sanitizeSafeUrl_(lead.posterUrl),
        sanitizeSafeUrl_(lead.regUrl),
        sanitizeText_(lead.summary),
        "是",
        BOARD_SYNC_PREFIX + gKey
      ]
    });
  }

  entries.sort(function (x, y) {
    return x.sortKey.localeCompare(y.sortKey);
  });

  var manualRows = [];
  var oldLastRow = boardSheet.getLastRow();

  if (oldLastRow >= 2) {
    var existingRange = boardSheet.getRange(2, 1, oldLastRow - 1, outWidth);
    var existingVals = existingRange.getValues();
    var existingFormulas = (typeof existingRange.getFormulas === "function") ? existingRange.getFormulas() : null;

    for (var m = 0; m < existingVals.length; m++) {
      var rowVals = existingVals[m];
      var syncMarker = String(rowVals[BOARD_SYNC_COL - 1] || "").trim();
      var hasAnyContent = rowVals.some(function (cell) { return cell !== "" && cell != null; });
      if (!hasAnyContent) continue;
      if (isSystemSyncMarker_(syncMarker, knownGroupMap)) {
        continue;
      }
      var preserved = [];
      for (var colIdx = 0; colIdx < outWidth; colIdx++) {
        var fStr = existingFormulas && existingFormulas[m] ? existingFormulas[m][colIdx] : "";
        preserved.push(fStr ? fStr : rowVals[colIdx]);
      }
      manualRows.push(preserved);
    }
  }

  var headerRow = [];
  for (var hPad = 0; hPad < outWidth; hPad++) headerRow.push("");
  for (var bh = 0; bh < BOARD_HEADERS.length; bh++) headerRow[bh] = BOARD_HEADERS[bh];
  headerRow[BOARD_SYNC_COL - 1] = BOARD_SYNC_HEADER;
  if (oldLastRow >= 1) {
    var curHdr = boardSheet.getRange(1, 1, 1, outWidth).getValues()[0];
    if (String(curHdr[0] || "").trim() === "活動名稱") {
      for (var hi = 0; hi < outWidth; hi++) {
        if (String(curHdr[hi] || "").trim()) headerRow[hi] = curHdr[hi];
      }
      if (!String(headerRow[BOARD_SYNC_COL - 1] || "").trim()) {
        headerRow[BOARD_SYNC_COL - 1] = BOARD_SYNC_HEADER;
      }
    }
  }
  headerRow[enCols.titleIdx] = BOARD_EN_HEADERS[0];
  headerRow[enCols.locIdx] = BOARD_EN_HEADERS[1];
  headerRow[enCols.summaryIdx] = BOARD_EN_HEADERS[2];

  var syncedOutRows = [];
  for (var eIdx = 0; eIdx < entries.length; eIdx++) {
    var ent = entries[eIdx];
    var rowNum = 1 + manualRows.length + eIdx + 1;
    var rowArr = [];
    for (var pad = 0; pad < outWidth; pad++) rowArr.push("");
    for (var ci = 0; ci < ent.core.length; ci++) rowArr[ci] = ent.core[ci];
    rowArr[enCols.titleIdx] = ent.lead.titleEn
      ? sanitizeText_(ent.lead.titleEn)
      : '=IF(A' + rowNum + '="","",GOOGLETRANSLATE(A' + rowNum + ',"zh-TW","en"))';
    rowArr[enCols.locIdx] = ent.lead.locationEn
      ? sanitizeText_(ent.lead.locationEn)
      : '=IF(D' + rowNum + '="","",GOOGLETRANSLATE(D' + rowNum + ',"zh-TW","en"))';
    rowArr[enCols.summaryIdx] = ent.lead.summaryEn
      ? sanitizeText_(ent.lead.summaryEn)
      : '=IF(J' + rowNum + '="","",GOOGLETRANSLATE(J' + rowNum + ',"zh-TW","en"))';
    syncedOutRows.push(rowArr);
  }

  var outRows = [headerRow].concat(manualRows).concat(syncedOutRows);
  boardSheet.getRange(1, 1, outRows.length, outWidth).setValues(outRows);
  if (oldLastRow > outRows.length) {
    boardSheet.getRange(outRows.length + 1, 1, oldLastRow - outRows.length, outWidth).clearContent();
  }
  styleHeaderRow_(boardSheet, outWidth, "#0F766E");
  boardSheet.setFrozenRows(1);
  SpreadsheetApp.flush();
}

function onEdit(e) {
  var lock = null;
  try {
    if (!e || !e.source) return;
    var active = e.source.getActiveSheet();
    if (!active || active.getName() !== SHEET_BOOKINGS) return;
    lock = LockService.getScriptLock();
    if (typeof lock.tryLock === "function") {
      if (!lock.tryLock(5000)) return;
    } else {
      lock.waitLock(5000);
    }
    syncDashboardSheet();
  } catch (err) {
    // Non-fatal in simple trigger
  } finally {
    if (lock) {
      try { lock.releaseLock(); } catch (e2) {}
    }
  }
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function makeId_(prefix, tz) {
  var nowStr = Utilities.formatDate(new Date(), tz || "Asia/Hong_Kong", "yyyyMMddHHmmss");
  var rand = Math.floor(1000 + Math.random() * 9000);
  return prefix + "-" + nowStr + "-" + rand;
}

function installPosterScanTrigger() {
  try {
    if (typeof ScriptApp === "undefined") return false;
    var triggers = ScriptApp.getProjectTriggers();
    for (var i = 0; i < triggers.length; i++) {
      if (triggers[i].getHandlerFunction() === "scanPosterFolders") {
        return true;
      }
    }
    ScriptApp.newTrigger("scanPosterFolders").timeBased().everyMinutes(5).create();
    return true;
  } catch (err) {
    return false;
  }
}

function createEventPosterFolder_(rootFolderId, earliestDate, title, staff) {
  if (!rootFolderId || typeof DriveApp === "undefined") {
    return { ok: false, url: "", error: "" };
  }
  try {
    var rootFolder = DriveApp.getFolderById(rootFolderId);
    var cleanTitle = String(title || "").replace(/^'+/, "").replace(/[\\/:*?"<>|\r\n]+/g, " ").trim().slice(0, 48) || "活動";
    var cleanStaff = String(staff || "").replace(/^'+/, "").replace(/[\\/:*?"<>|\r\n]+/g, " ").trim().slice(0, 20);
    var folderName = (earliestDate || "") + "_" + cleanTitle + (cleanStaff ? ("（" + cleanStaff + "）") : "");
    var sub = rootFolder.createFolder(folderName);
    return { ok: true, url: sub.getUrl(), error: "" };
  } catch (err) {
    return { ok: false, url: "", error: String(err && err.message || err) };
  }
}

function isPosterFile_(file) {
  try {
    if (typeof file.isTrashed === "function" && file.isTrashed()) return false;
    var mime = String(file.getMimeType() || "").toLowerCase();
    if (mime === "image/jpeg" || mime === "image/png" || mime === "image/webp" || mime === "image/gif" || mime === "application/pdf") {
      return true;
    }
    var name = String(file.getName() || "").toLowerCase();
    return /\.(jpe?g|png|webp|gif|pdf)$/.test(name);
  } catch (err) {
    return false;
  }
}

function scanPosterFoldersInternal_(ss) {
  if (typeof DriveApp === "undefined") {
    return { scannedGroups: 0, updatedGroups: 0, warnings: [] };
  }
  var bookingSheet = ss.getSheetByName(SHEET_BOOKINGS);
  if (!bookingSheet || bookingSheet.getLastRow() < 2) {
    return { scannedGroups: 0, updatedGroups: 0, warnings: [] };
  }
  var tz = getTz_(ss);
  var nowDt = new Date();
  var nowStamp = Utilities.formatDate(nowDt, tz, "yyyy-MM-dd HH:mm:ss");
  var cutoffIso = Utilities.formatDate(new Date(nowDt.getTime() - 24 * 60 * 60 * 1000), tz, "yyyy-MM-dd");

  var all = readBookings_().filter(function (b) {
    return isActiveStatus_(b.status) && b.publishToBoard;
  });

  var groupOrder = [];
  var groups = {};
  for (var i = 0; i < all.length; i++) {
    var b = all[i];
    var key = b.groupId || b.id;
    if (!groups[key]) {
      groups[key] = [];
      groupOrder.push(key);
    }
    groups[key].push(b);
  }

  var scannedGroups = 0;
  var updatedGroups = 0;
  var warnings = [];

  for (var g = 0; g < groupOrder.length; g++) {
    var items = groups[groupOrder[g]];
    var folderUrl = "";
    var latestDate = "";
    var currentPoster = "";
    for (var m = 0; m < items.length; m++) {
      if (!folderUrl && items[m].posterFolderUrl) folderUrl = items[m].posterFolderUrl;
      if (items[m].date && items[m].date > latestDate) latestDate = items[m].date;
      if (!currentPoster && items[m].posterUrl) currentPoster = items[m].posterUrl;
    }

    if (!folderUrl) continue;
    if (latestDate && latestDate < cutoffIso) continue;

    var folderId = extractDriveFolderId_(folderUrl);
    if (!folderId) continue;

    var isExternalManualPoster = Boolean(currentPoster && currentPoster.indexOf("drive.google.com") === -1);
    if (isExternalManualPoster) continue;

    scannedGroups++;
    try {
      var folder = DriveApp.getFolderById(folderId);
      var filesIter = folder.getFiles();
      var newestFile = null;
      var newestTime = -1;

      while (filesIter.hasNext()) {
        var f = filesIter.next();
        if (!isPosterFile_(f)) continue;
        var updatedMs = f.getLastUpdated() ? f.getLastUpdated().getTime() : 0;
        if (updatedMs >= newestTime) {
          newestTime = updatedMs;
          newestFile = f;
        }
      }

      if (!newestFile) {
        if (currentPoster && currentPoster.indexOf("drive.google.com") !== -1) {
          for (var cIdx = 0; cIdx < items.length; cIdx++) {
            bookingSheet.getRange(items[cIdx].rowNumber, 12).setValue("");
            bookingSheet.getRange(items[cIdx].rowNumber, 18).setValue(nowStamp);
          }
          updatedGroups++;
        }
        continue;
      }

      var foundUrl = sanitizeSafeUrl_(newestFile.getUrl());
      if (!foundUrl) continue;

      var needsWrite = false;
      for (var ck = 0; ck < items.length; ck++) {
        if (items[ck].posterUrl !== foundUrl || items[ck].posterFolderUrl !== folderUrl) {
          needsWrite = true;
          break;
        }
      }
      if (!needsWrite) continue;

      // Grant VIEW-only link access strictly to the individual poster image/PDF (NOT the folder!)
      try {
        newestFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      } catch (shareErr) {
        warnings.push("無法自動設定海報公開檢視權限（" + items[0].title + "）：請手動將該海報圖片設為「任何知道連結的人可檢視」");
      }

      for (var k = 0; k < items.length; k++) {
        bookingSheet.getRange(items[k].rowNumber, 12).setValue(foundUrl);
        bookingSheet.getRange(items[k].rowNumber, 18).setValue(nowStamp);
        if (!items[k].posterFolderUrl) {
          bookingSheet.getRange(items[k].rowNumber, 19).setValue(folderUrl);
        }
      }
      updatedGroups++;
    } catch (folderErr) {
      warnings.push("掃描資料夾失敗（" + items[0].title + "）：" + String(folderErr && folderErr.message || folderErr));
    }
  }

  if (updatedGroups > 0) {
    syncDashboardSheet();
  }

  return { scannedGroups: scannedGroups, updatedGroups: updatedGroups, warnings: warnings };
}

function scanPosterFolders() {
  var lock = LockService.getScriptLock();
  var locked = false;
  try {
    if (typeof lock.tryLock === "function") {
      if (!lock.tryLock(10000)) return { ok: false, message: "系統正忙，請稍後再試" };
      locked = true;
    } else {
      lock.waitLock(10000);
      locked = true;
    }
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var posterRes = scanPosterFoldersInternal_(ss);
    return {
      ok: true,
      scannedGroups: posterRes.scannedGroups,
      updatedGroups: posterRes.updatedGroups,
      warnings: posterRes.warnings || []
    };
  } finally {
    if (locked) {
      try { lock.releaseLock(); } catch (e) {}
    }
  }
}

function normalizeRoomKey_(s) {
  return String(s || "")
    .replace(/（/g, "(")
    .replace(/）/g, ")")
    .replace(/\s+/g, "")
    .trim();
}

function matchConfiguredRoom_(locationRaw, rooms) {
  var raw = String(locationRaw || "").trim();
  if (!raw) return null;
  var normLoc = normalizeRoomKey_(raw);
  for (var i = 0; i < rooms.length; i++) {
    var roomName = String(rooms[i] || "").trim();
    if (!roomName) continue;
    var normRoom = normalizeRoomKey_(roomName);
    if (normRoom && normLoc.indexOf(normRoom) !== -1) {
      var extra = raw
        .replace(/（/g, "(")
        .replace(/）/g, ")")
        .replace(roomName.replace(/（/g, "(").replace(/）/g, ")"), "")
        .trim();
      return { room: roomName, extraLocationNote: extra };
    }
  }
  return null;
}

function extractTimeRange_(text) {
  var s = String(text || "");
  var m = s.match(/(\d{1,2})\s*[:：]\s*(\d{2})\s*[-–—~～至到]\s*(\d{1,2})\s*[:：]\s*(\d{2})/);
  if (!m) return null;
  return {
    startTime: pad2_(parseInt(m[1], 10)) + ":" + m[2],
    endTime: pad2_(parseInt(m[3], 10)) + ":" + m[4],
    fullMatch: m[0]
  };
}

function extractIsoDates_(text) {
  var s = String(text || "");
  var re = /(\d{4})\s*[\/\-]\s*(\d{1,2})\s*[\/\-]\s*(\d{1,2})/g;
  var out = [];
  var m;
  while ((m = re.exec(s)) !== null) {
    out.push(m[1] + "-" + pad2_(parseInt(m[2], 10)) + "-" + pad2_(parseInt(m[3], 10)));
  }
  return out;
}

function cleanLegacyNote_(text) {
  return String(text || "")
    .replace(/^[\s,，、:：\-–—(（]+/, "")
    .replace(/[\s,，、:：\-–—)）]+$/, "")
    .replace(/\s+/g, " ")
    .trim();
}

function parseLegacyBoardSessions_(dateRaw, timeRaw, extraLocNote) {
  var rawDateText = String(dateRaw || "").trim();
  var rawTimeText = String(timeRaw || "").trim();
  if (!rawDateText) return [];

  var sharedTime = extractTimeRange_(rawTimeText);
  var lines = rawDateText.split(/\r?\n/);
  var sessions = [];
  var lastDate = "";

  for (var i = 0; i < lines.length; i++) {
    var line = String(lines[i] || "").trim();
    if (!line) continue;

    var lineDates = extractIsoDates_(line);
    var lineTime = extractTimeRange_(line);

    if (lineDates.length > 0) {
      lastDate = lineDates[lineDates.length - 1];
      var t = lineTime || sharedTime || { startTime: "09:00", endTime: "18:00" };
      var remainder = line.replace(/\d{4}\s*[\/\-]\s*\d{1,2}\s*[\/\-]\s*\d{1,2}/g, " ");
      if (lineTime) remainder = remainder.replace(lineTime.fullMatch, " ");
      var note = cleanLegacyNote_(remainder);
      for (var d = 0; d < lineDates.length; d++) {
        sessions.push({
          date: lineDates[d],
          startTime: t.startTime,
          endTime: t.endTime,
          note: note
        });
      }
    } else if (lineTime && lastDate) {
      var note2 = cleanLegacyNote_(line.replace(lineTime.fullMatch, " "));
      sessions.push({
        date: lastDate,
        startTime: lineTime.startTime,
        endTime: lineTime.endTime,
        note: note2
      });
    } else if (sessions.length > 0) {
      var cont = cleanLegacyNote_(line);
      if (cont) {
        var prev = sessions[sessions.length - 1];
        prev.note = prev.note ? (prev.note + " " + cont) : cont;
      }
    }
  }

  if (extraLocNote) {
    for (var s = 0; s < sessions.length; s++) {
      sessions[s].note = sessions[s].note
        ? (sessions[s].note + "（" + extraLocNote + "）")
        : extraLocNote;
    }
  }

  return sessions;
}

function importExistingBoardRoomEventsInternal_(ss, includeAllVenues) {
  var tz = getTz_(ss);
  var settings = readSettings_();
  var boardSheet = getDashboardSheet_(ss);
  var bookingSheet = ss.getSheetByName(SHEET_BOOKINGS);
  if (!boardSheet || !bookingSheet) {
    setupWorkbook();
    boardSheet = getDashboardSheet_(ss);
    bookingSheet = ss.getSheetByName(SHEET_BOOKINGS);
  }

  var lastRow = boardSheet.getLastRow();
  if (lastRow <= 1) {
    return { ok: true, importedEvents: 0, importedSessions: 0, skippedAlreadySynced: 0, skippedNonRoom: 0 };
  }

  var enCols = ensureBoardBilingualCols_(boardSheet);
  var readCols = Math.max(BOARD_SYNC_COL, enCols.totalCols, boardSheet.getLastColumn());
  var rawVals = boardSheet.getRange(2, 1, lastRow - 1, readCols).getValues();
  var dispVals = (typeof boardSheet.getRange(2, 1, lastRow - 1, readCols).getDisplayValues === "function")
    ? boardSheet.getRange(2, 1, lastRow - 1, readCols).getDisplayValues()
    : rawVals;

  var nowStamp = Utilities.formatDate(new Date(), tz, "yyyy-MM-dd HH:mm");
  var newBookingRows = [];
  var importedEvents = 0;
  var importedSessions = 0;
  var skippedAlreadySynced = 0;
  var skippedNonRoom = 0;

  for (var i = 0; i < rawVals.length; i++) {
    var r = rawVals[i];
    var dRow = dispVals[i] || r;
    var rowNum = i + 2;
    var title = sanitizeText_(dRow[0] || r[0]);
    if (!title) continue;

    var syncMarker = String(r[BOARD_SYNC_COL - 1] || "").trim();
    if (syncMarker.indexOf(BOARD_SYNC_PREFIX) === 0) {
      skippedAlreadySynced++;
      continue;
    }

    var showFlag = String(dRow[10] || r[10] || "").trim().toLowerCase();
    if (showFlag === "否" || showFlag === "false" || showFlag === "0" || showFlag === "hidden") {
      skippedNonRoom++;
      continue;
    }

    var rawLocation = String(dRow[3] || r[3] || "").trim();
    var roomMatch = matchConfiguredRoom_(rawLocation, settings.rooms);
    if (!roomMatch && !includeAllVenues) {
      skippedNonRoom++;
      continue;
    }

    var targetVenue = roomMatch ? roomMatch.room : (rawLocation || "其他場地");
    var extraLocNote = roomMatch ? roomMatch.extraLocationNote : "";

    var dateText = (r[1] instanceof Date) ? formatDateCell_(r[1], dRow[1], tz) : String(dRow[1] || r[1] || "").trim();
    var timeText = String(dRow[2] || r[2] || "").trim();
    var parsedSessions = parseLegacyBoardSessions_(dateText, timeText, extraLocNote);
    if (!parsedSessions.length) {
      skippedNonRoom++;
      continue;
    }

    var category = sanitizeText_(dRow[4] || r[4]) || "社區活動";
    var capacity = sanitizeNumericCell_(dRow[5] !== undefined && dRow[5] !== "" ? dRow[5] : r[5]);
    var regCellRange = boardSheet.getRange(rowNum, 7);
    var regFormula = (typeof regCellRange.getFormula === "function") ? regCellRange.getFormula() : "";
    var regValue = regFormula || sanitizeNumericCell_(dRow[6] !== undefined && dRow[6] !== "" ? dRow[6] : r[6]);
    var posterUrl = sanitizeSafeUrl_(dRow[7] || r[7]);
    var regUrl = sanitizeSafeUrl_(dRow[8] || r[8]);
    var summary = sanitizeText_(dRow[9] || r[9]);
    var impTitleEn = sanitizeText_(dRow[enCols.titleIdx] || r[enCols.titleIdx]);
    var impLocEn = sanitizeText_(dRow[enCols.locIdx] || r[enCols.locIdx]);
    var impSummaryEn = sanitizeText_(dRow[enCols.summaryIdx] || r[enCols.summaryIdx]);

    var groupId = makeId_("GRP");
    for (var s = 0; s < parsedSessions.length; s++) {
      var sess = parsedSessions[s];
      var bkId = makeId_("BK");
      newBookingRows.push([
        bkId,
        groupId,
        title,
        sanitizeText_(targetVenue),
        sess.date,
        sess.startTime,
        sess.endTime,
        "原有活動(待填)",
        category,
        capacity,
        s === 0 ? regValue : "",
        posterUrl,
        regUrl,
        summary,
        "是",
        "已確認",
        sanitizeText_(sess.note),
        nowStamp,
        "",
        impTitleEn,
        impLocEn,
        impSummaryEn
      ]);
      importedSessions++;
    }

    // Stamp original row with SYS:<groupId> so syncDashboardSheet replaces it cleanly with zero duplicates
    boardSheet.getRange(rowNum, BOARD_SYNC_COL).setValue(BOARD_SYNC_PREFIX + groupId);
    importedEvents++;
  }

  if (newBookingRows.length > 0) {
    var startRow = bookingSheet.getLastRow() + 1;
    bookingSheet.getRange(startRow, 1, newBookingRows.length, BOOKING_HEADERS.length).setValues(newBookingRows);
    bookingSheet.getRange(startRow, 5, newBookingRows.length, 3).setNumberFormat("@");
    syncDashboardSheet();
  }

  return {
    ok: true,
    importedEvents: importedEvents,
    importedSessions: importedSessions,
    skippedAlreadySynced: skippedAlreadySynced,
    skippedNonRoom: skippedNonRoom
  };
}

function importExistingBoardRoomEvents() {
  var lock = LockService.getScriptLock();
  var locked = false;
  try {
    if (typeof lock.tryLock === "function") {
      if (!lock.tryLock(15000)) return { ok: false, message: "系統正忙，請稍後再試" };
      locked = true;
    } else {
      lock.waitLock(15000);
      locked = true;
    }
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var res = importExistingBoardRoomEventsInternal_(ss, false);
    try {
      SpreadsheetApp.getUi().alert(
        "匯入完成！\n" +
        "・已匯入活動室活動：" + res.importedEvents + " 項（共 " + res.importedSessions + " 節）至「活動室預約」\n" +
        "・保留戶外／其他場地活動：" + res.skippedNonRoom + " 項\n" +
        "・已同步過（略過不重複）：" + res.skippedAlreadySynced + " 項"
      );
    } catch (uiErr) {}
    return res;
  } finally {
    if (locked) {
      try { lock.releaseLock(); } catch (e) {}
    }
  }
}

function importAllExistingBoardEvents() {
  var lock = LockService.getScriptLock();
  var locked = false;
  try {
    if (typeof lock.tryLock === "function") {
      if (!lock.tryLock(15000)) return { ok: false, message: "系統正忙，請稍後再試" };
      locked = true;
    } else {
      lock.waitLock(15000);
      locked = true;
    }
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var res = importExistingBoardRoomEventsInternal_(ss, true);
    try {
      SpreadsheetApp.getUi().alert(
        "全部活動匯入完成！\n" +
        "・已匯入活動（室內＋戶外）：" + res.importedEvents + " 項（共 " + res.importedSessions + " 節）至「活動室預約」\n" +
        "・已同步過（略過不重複）：" + res.skippedAlreadySynced + " 項"
      );
    } catch (uiErr) {}
    return res;
  } finally {
    if (locked) {
      try { lock.releaseLock(); } catch (e) {}
    }
  }
}

function stripInternalFields_(bookings) {
  return bookings.map(function (b) {
    return {
      id: b.id,
      groupId: b.groupId,
      title: b.title,
      titleEn: b.titleEn || "",
      room: b.room,
      locationEn: b.locationEn || "",
      date: b.date,
      startTime: b.startTime,
      endTime: b.endTime,
      staff: b.staff,
      category: b.category,
      capacity: b.capacity,
      registered: b.registered,
      hasRegisteredFormula: Boolean(b.hasRegisteredFormula),
      posterUrl: b.posterUrl,
      posterFolderUrl: b.posterFolderUrl || "",
      regUrl: b.regUrl,
      summary: b.summary,
      summaryEn: b.summaryEn || "",
      publishToBoard: b.publishToBoard,
      status: b.status,
      note: b.note,
      updatedAt: b.updatedAt
    };
  });
}

function doGet(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!ss.getSheetByName(SHEET_BOOKINGS) || !ss.getSheetByName(SHEET_SETTINGS)) {
      var lock = LockService.getScriptLock();
      lock.waitLock(15000);
      try {
        setupWorkbook();
      } finally {
        lock.releaseLock();
      }
    }
    var settings = readSettings_();

    // SECURITY: When Team PIN is configured, doGet returns ZERO bookings or internal details!
    if (settings.pin) {
      return jsonResponse_({
        ok: true,
        locked: true,
        config: {
          pinRequired: true,
          posterDriveEnabled: false
        },
        bookings: []
      });
    }

    var bookings = readBookings_();
    return jsonResponse_({
      ok: true,
      locked: false,
      config: {
        rooms: settings.rooms,
        categories: settings.categories,
        pinRequired: false,
        posterDriveEnabled: Boolean(settings.posterRootFolderId),
        boardCsvUrl: settings.boardCsvUrl || ""
      },
      bookings: stripInternalFields_(bookings)
    });
  } catch (err) {
    return jsonResponse_({ ok: false, code: "SERVER_ERROR", message: String(err && err.message || err) });
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  var locked = false;
  try {
    lock.waitLock(15000);
    locked = true;

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var tz = getTz_(ss);
    if (!ss.getSheetByName(SHEET_BOOKINGS) || !ss.getSheetByName(SHEET_SETTINGS)) {
      setupWorkbook();
    }

    var rawBody = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    var req = JSON.parse(rawBody);
    var action = String(req.action || "").trim().toLowerCase();
    var settings = readSettings_();

    if (action === "boarddata") {
      var requiredBoardPin = settings.boardPin || settings.pin;
      if (requiredBoardPin && String(req.pin || "").trim() !== requiredBoardPin) {
        return jsonResponse_({ ok: false, code: "UNAUTHORIZED", message: "活動看板存取碼不正確，請向職員確認。" });
      }
      var boardSheet = getDashboardSheet_(ss);
      var boardRows = [];
      if (boardSheet && boardSheet.getLastRow() >= 1) {
        var readBoardCols = Math.max(BOARD_HEADERS.length, Math.min(20, boardSheet.getLastColumn() || BOARD_HEADERS.length));
        var bRange = boardSheet.getRange(1, 1, boardSheet.getLastRow(), readBoardCols);
        boardRows = (typeof bRange.getDisplayValues === "function") ? bRange.getDisplayValues() : bRange.getValues();
      }
      return jsonResponse_({
        ok: true,
        locked: false,
        config: {
          boardTitle: settings.boardTitle || DEFAULT_BOARD_TITLE,
          boardTitleEn: settings.boardTitleEn || DEFAULT_BOARD_TITLE_EN,
          busStopName: settings.busStopName || DEFAULT_BUS_STOP_NAME,
          busStopNameEn: settings.busStopNameEn || DEFAULT_BUS_STOP_NAME_EN,
          boardStatus: {
            text: settings.boardStatusText || "",
            textEn: settings.boardStatusTextEn || "",
            tone: settings.boardStatusTone || "busy",
            updatedAt: settings.boardStatusUpdatedAt || ""
          }
        },
        boardRows: boardRows
      });
    }

    if (settings.pin && String(req.pin || "").trim() !== settings.pin) {
      return jsonResponse_({ ok: false, code: "UNAUTHORIZED", message: "團隊存取碼不正確，請向管理員確認。" });
    }

    if (action === "list") {
      return jsonResponse_({
        ok: true,
        locked: false,
        config: {
          rooms: settings.rooms,
          categories: settings.categories,
          pinRequired: Boolean(settings.pin),
          posterDriveEnabled: Boolean(settings.posterRootFolderId),
          boardCsvUrl: settings.boardCsvUrl || "",
          boardTitle: settings.boardTitle || DEFAULT_BOARD_TITLE,
          boardTitleEn: settings.boardTitleEn || DEFAULT_BOARD_TITLE_EN,
          boardStatus: {
            text: settings.boardStatusText || "",
            textEn: settings.boardStatusTextEn || "",
            tone: settings.boardStatusTone || "busy",
            updatedAt: settings.boardStatusUpdatedAt || ""
          }
        },
        bookings: stripInternalFields_(readBookings_())
      });
    }

    if (action === "saveboardstatus") {
      var statusText = sanitizeText_(req.text);
      var statusTextEnManual = sanitizeText_(req.textEn);
      var rawTone = String(req.tone || "busy").trim().toLowerCase();
      var allowedTones = ["busy", "alert", "open", "info"];
      var statusTone = allowedTones.indexOf(rawTone) !== -1 ? rawTone : "busy";
      var statusUpdatedAt = statusText ? Utilities.formatDate(new Date(), tz, "yyyy-MM-dd HH:mm") : "";

      var statusRowNum = upsertSettingRow_(ss, ["看板即時狀態文字"], "看板即時狀態文字", statusText, "例如：會議進行中，如有查詢請稍候");
      var statusEnVal = !statusText
        ? ""
        : (statusTextEnManual || ('=IF(B' + statusRowNum + '="","",GOOGLETRANSLATE(B' + statusRowNum + ',"zh-TW","en"))'));
      var statusEnRowNum = upsertSettingRow_(ss, ["看板即時狀態英文"], "看板即時狀態英文", statusEnVal, "留空時由 Google 試算表公式自動翻譯上方中文即時狀態");
      upsertSettingRow_(ss, ["看板即時狀態樣式"], "看板即時狀態樣式", statusTone, "可選：busy（橙）/ alert（紅）/ open（綠）/ info（藍）");
      upsertSettingRow_(ss, ["看板即時狀態更新時間"], "看板即時狀態更新時間", statusUpdatedAt, "系統自動紀錄最後更新狀態時間");
      SpreadsheetApp.flush();
      var setSheetRead = ss.getSheetByName(SHEET_SETTINGS);
      var statusTextEnDisplay = "";
      if (setSheetRead && statusEnRowNum > 0) {
        var enCell = setSheetRead.getRange(statusEnRowNum, 2);
        statusTextEnDisplay = String((typeof enCell.getDisplayValue === "function") ? enCell.getDisplayValue() : enCell.getValue() || "").trim();
      }

      return jsonResponse_({
        ok: true,
        boardStatus: {
          text: statusText,
          textEn: statusTextEnDisplay,
          tone: statusTone,
          updatedAt: statusUpdatedAt
        }
      });
    }

    if (action === "listfeedback") {
      ensureFeedbackSheet_(ss);
      return jsonResponse_({
        ok: true,
        feedback: readFeedback_(ss)
      });
    }

    if (action === "submitfeedback") {
      var fbStaff = sanitizeText_(req.staff);
      var fbContent = sanitizeText_(req.content);
      var fbCategory = sanitizeText_(req.category) || "其他";
      if (!fbStaff || !fbContent) {
        return jsonResponse_({ ok: false, code: "INVALID_INPUT", message: "請填寫留名及意見內容。" });
      }
      var fbSheet = ensureFeedbackSheet_(ss);
      var fbId = makeId_("FB", tz);
      var fbStamp = Utilities.formatDate(new Date(), tz, "yyyy-MM-dd HH:mm:ss");
      fbSheet.appendRow([fbId, fbStamp, fbStaff, fbCategory, fbContent, "待處理", ""]);
      return jsonResponse_({
        ok: true,
        id: fbId,
        feedback: readFeedback_(ss)
      });
    }

    if (action === "saveboardcsvurl") {
      var cleanBoardUrl = normalizeBoardCsvSetting_(req.boardCsvUrl);
      var setSheet = ss.getSheetByName(SHEET_SETTINGS);
      if (setSheet) {
        var lastS = setSheet.getLastRow();
        var updatedRowIdx = -1;
        if (lastS >= 2) {
          var sKeys = setSheet.getRange(1, 1, lastS, 1).getValues();
          for (var si = 1; si < sKeys.length; si++) {
            var skStr = String(sKeys[si][0] || "");
            if (skStr.indexOf("活動看板公開 CSV") !== -1 || skStr.indexOf("看板 CSV") !== -1) {
              updatedRowIdx = si + 1;
              break;
            }
          }
        }
        if (updatedRowIdx > 0) {
          setSheet.getRange(updatedRowIdx, 2).setValue(cleanBoardUrl);
        } else {
          setSheet.appendRow([
            "活動看板公開 CSV 連結（貼上看板公開表 CSV）",
            cleanBoardUrl,
            "填寫後所有同事於預約系統按「📺 活動看板」會自動連去正式看板，不再顯示示範版"
          ]);
        }
      }
      return jsonResponse_({
        ok: true,
        boardCsvUrl: cleanBoardUrl
      });
    }

    if (action === "scanposters" || action === "syncall") {
      var scanStats = scanPosterFoldersInternal_(ss);
      return jsonResponse_({
        ok: true,
        scannedGroups: scanStats.scannedGroups,
        updatedGroups: scanStats.updatedGroups,
        warnings: scanStats.warnings || [],
        bookings: stripInternalFields_(readBookings_())
      });
    }

    var bookingSheet = ss.getSheetByName(SHEET_BOOKINGS);
    ensureSheetColumns_(bookingSheet, BOOKING_HEADERS.length);
    var existing = readBookings_();
    var nowStamp = Utilities.formatDate(new Date(), tz, "yyyy-MM-dd HH:mm:ss");

    if (action === "create") {
      var p = req.payload || {};
      var title = sanitizeText_(p.title);
      var staff = sanitizeText_(p.staff);
      var sessions = Array.isArray(p.sessions) ? p.sessions : [];

      if (!title || !staff || !sessions.length) {
        return jsonResponse_({ ok: false, code: "INVALID_INPUT", message: "請填寫活動名稱、負責同事及至少一個預約時段。" });
      }

      var normalized = [];
      for (var i = 0; i < sessions.length; i++) {
        var s = sessions[i] || {};
        var room = String(s.room || p.room || "").trim();
        var date = formatDateCell_(s.date, s.date, tz);
        var st = formatTimeCell_(s.startTime, s.startTime, tz);
        var et = formatTimeCell_(s.endTime, s.endTime, tz);
        var sMin = parseMinutes_(st);
        var eMin = parseMinutes_(et);
        if (!room || !date || sMin === null || eMin === null || eMin <= sMin) {
          return jsonResponse_({ ok: false, code: "INVALID_INPUT", message: "第 " + (i + 1) + " 節時間或活動地點格式不正確。" });
        }
        normalized.push({ room: sanitizeText_(room), date: date, startTime: st, endTime: et, note: sanitizeText_(s.note) });
      }

      for (var a = 0; a < normalized.length; a++) {
        if (settings.rooms.indexOf(normalized[a].room) === -1) continue;
        for (var b = a + 1; b < normalized.length; b++) {
          if (normalized[a].room === normalized[b].room && normalized[a].date === normalized[b].date &&
              hasOverlap_(normalized[a].startTime, normalized[a].endTime, normalized[b].startTime, normalized[b].endTime)) {
            return jsonResponse_({ ok: false, code: "CONFLICT", message: "提交嘅多個時段之間有時間重疊，請先修正。" });
          }
        }
      }

      var conflicts = findServerConflicts_(normalized, existing, [], settings.rooms);
      if (conflicts.length) {
        var first = conflicts[0];
        return jsonResponse_({
          ok: false,
          code: "CONFLICT",
          message: "撞期：" + first.room + " 於 " + first.date + " " + first.startTime + "-" + first.endTime + " 已被「" + first.title + "」（" + first.staff + "）預約。",
          conflicts: conflicts
        });
      }

      var groupId = makeId_("GRP", tz);
      var createdIds = [];
      var rowsToAppend = [];
      var publishFlag = (p.publishToBoard === true || p.publishToBoard === "是") ? "是" : "否";
      var capVal = sanitizeNumericCell_(p.capacity);
      var regVal = sanitizeNumericCell_(p.registered);
      var posterVal = sanitizeSafeUrl_(p.posterUrl);
      var regUrlVal = sanitizeSafeUrl_(p.regUrl);

      var posterFolderUrl = "";
      var posterFolderCreated = false;
      var posterFolderWarning = "";
      if (publishFlag === "是" && settings.posterRootFolderId) {
        var sortedDates = normalized.map(function (x) { return x.date; }).sort();
        var folderRes = createEventPosterFolder_(settings.posterRootFolderId, sortedDates[0], title, staff);
        if (folderRes.ok) {
          posterFolderUrl = folderRes.url;
          posterFolderCreated = true;
        } else if (folderRes.error) {
          posterFolderWarning = folderRes.error;
        }
      }

      var cTitleEn = sanitizeText_(p.titleEn || "");
      var cLocEn = sanitizeText_(p.locationEn || "");
      var cSummaryEn = sanitizeText_(p.summaryEn || "");

      for (var k = 0; k < normalized.length; k++) {
        var item = normalized[k];
        var bkId = makeId_("BK", tz) + "-" + (k + 1);
        createdIds.push(bkId);
        rowsToAppend.push([
          bkId,
          groupId,
          title,
          sanitizeText_(item.room),
          item.date,
          item.startTime,
          item.endTime,
          staff,
          sanitizeText_(p.category || "社區活動"),
          capVal,
          regVal,
          posterVal,
          regUrlVal,
          sanitizeText_(p.summary || ""),
          publishFlag,
          "已確認",
          item.note,
          nowStamp,
          posterFolderUrl,
          cTitleEn,
          cLocEn,
          cSummaryEn
        ]);
      }

      var startRow = bookingSheet.getLastRow() + 1;
      bookingSheet.getRange(startRow, 1, rowsToAppend.length, BOOKING_HEADERS.length).setValues(rowsToAppend);
      bookingSheet.getRange(startRow, 5, rowsToAppend.length, 3).setNumberFormat("@");

      syncDashboardSheet();
      return jsonResponse_({
        ok: true,
        groupId: groupId,
        createdIds: createdIds,
        posterFolderUrl: posterFolderUrl,
        posterFolderCreated: posterFolderCreated,
        posterFolderWarning: posterFolderWarning,
        bookings: stripInternalFields_(readBookings_())
      });
    }

    if (action === "update") {
      var targetId = String(req.bookingId || "").trim();
      var found = null;
      for (var u = 0; u < existing.length; u++) {
        if (existing[u].id === targetId) { found = existing[u]; break; }
      }
      if (!found) {
        return jsonResponse_({ ok: false, code: "NOT_FOUND", message: "找不到該筆預約紀錄。" });
      }

      var up = req.payload || {};
      var uRoom = String(up.room || found.room).trim();
      var uDate = formatDateCell_(up.date || found.date, up.date || found.date, tz);
      var uStart = formatTimeCell_(up.startTime || found.startTime, up.startTime || found.startTime, tz);
      var uEnd = formatTimeCell_(up.endTime || found.endTime, up.endTime || found.endTime, tz);
      var uTitle = sanitizeText_(up.title != null ? up.title : found.title);
      var uStaff = sanitizeText_(up.staff != null ? up.staff : found.staff);

      if (!uTitle || !uStaff || !uRoom || !uDate || parseMinutes_(uStart) === null || parseMinutes_(uEnd) === null || parseMinutes_(uEnd) <= parseMinutes_(uStart)) {
        return jsonResponse_({ ok: false, code: "INVALID_INPUT", message: "請確認活動名稱、同事及有效時段。" });
      }

      var uConflicts = findServerConflicts_([{ room: uRoom, date: uDate, startTime: uStart, endTime: uEnd }], existing, [targetId], settings.rooms);
      if (uConflicts.length) {
        var c0 = uConflicts[0];
        return jsonResponse_({
          ok: false,
          code: "CONFLICT",
          message: "撞期：" + c0.room + " 於 " + c0.date + " " + c0.startTime + "-" + c0.endTime + " 已被「" + c0.title + "」（" + c0.staff + "）預約。",
          conflicts: uConflicts
        });
      }

      var uPublish = (up.publishToBoard === true || up.publishToBoard === "是") ? "是" : "否";
      var uStatus = (up.status === "已取消") ? "已取消" : "已確認";
      var uCategory = sanitizeText_(up.category != null ? up.category : found.category);
      var uCapacity = up.capacity !== undefined ? sanitizeNumericCell_(up.capacity) : sanitizeNumericCell_(found.capacity);
      var uPoster = up.posterUrl !== undefined ? sanitizeSafeUrl_(up.posterUrl) : sanitizeSafeUrl_(found.posterUrl);
      var uRegUrl = up.regUrl !== undefined ? sanitizeSafeUrl_(up.regUrl) : sanitizeSafeUrl_(found.regUrl);
      var uSummary = up.summary !== undefined ? sanitizeText_(up.summary) : sanitizeText_(found.summary);
      var uTitleEn = up.titleEn !== undefined ? sanitizeText_(up.titleEn) : sanitizeText_(found.titleEn || "");
      var uLocEn = up.locationEn !== undefined ? sanitizeText_(up.locationEn) : sanitizeText_(found.locationEn || "");
      var uSummaryEn = up.summaryEn !== undefined ? sanitizeText_(up.summaryEn) : sanitizeText_(found.summaryEn || "");

      // Preserve live Google Sheet count formula in col K (已報名) unless manually edited with no formula
      var regRange = bookingSheet.getRange(found.rowNumber, 11);
      var existingFormula = (typeof regRange.getFormula === "function") ? regRange.getFormula() : "";
      var existingRegDisplay = regRange.getValue();
      var shouldOverwriteReg = Boolean(up.registeredDirty) && !existingFormula;
      var newRegVal = shouldOverwriteReg
        ? sanitizeNumericCell_(up.registered)
        : (existingFormula || existingRegDisplay);

      var uPosterFolder = found.posterFolderUrl || "";
      var earliestGroupDate = uDate;
      if (found.groupId) {
        for (var sf = 0; sf < existing.length; sf++) {
          var cand = existing[sf];
          if (cand.groupId !== found.groupId || !isActiveStatus_(cand.status)) continue;
          if (!uPosterFolder && cand.posterFolderUrl) uPosterFolder = cand.posterFolderUrl;
          if (cand.id !== found.id && cand.date && cand.date < earliestGroupDate) earliestGroupDate = cand.date;
        }
      }
      var uPosterFolderCreated = false;
      var uPosterFolderWarning = "";
      if (uPublish === "是" && !uPosterFolder && settings.posterRootFolderId) {
        var fRes = createEventPosterFolder_(settings.posterRootFolderId, earliestGroupDate, uTitle, uStaff);
        if (fRes.ok) {
          uPosterFolder = fRes.url;
          uPosterFolderCreated = true;
        } else if (fRes.error) {
          uPosterFolderWarning = fRes.error;
        }
      }

      var updatedRow = [
        found.id,
        found.groupId,
        uTitle,
        sanitizeText_(uRoom),
        uDate,
        uStart,
        uEnd,
        uStaff,
        uCategory,
        uCapacity,
        newRegVal,
        uPoster,
        uRegUrl,
        uSummary,
        uPublish,
        uStatus,
        up.note !== undefined ? sanitizeText_(up.note) : sanitizeText_(found.note),
        nowStamp,
        uPosterFolder,
        uTitleEn,
        uLocEn,
        uSummaryEn
      ];

      bookingSheet.getRange(found.rowNumber, 1, 1, BOOKING_HEADERS.length).setValues([updatedRow]);
      bookingSheet.getRange(found.rowNumber, 5, 1, 3).setNumberFormat("@");

      if (found.groupId) {
        for (var sibIdx = 0; sibIdx < existing.length; sibIdx++) {
          var sib = existing[sibIdx];
          if (sib.id === found.id) continue;
          if (sib.groupId !== found.groupId || !isActiveStatus_(sib.status)) continue;

          var sibRegRange = bookingSheet.getRange(sib.rowNumber, 11);
          var sibFormula = (typeof sibRegRange.getFormula === "function") ? sibRegRange.getFormula() : "";
          var sibKeepReg = sibFormula || (shouldOverwriteReg ? sanitizeNumericCell_(up.registered) : sibRegRange.getValue());

          var sibRow = [
            sib.id,
            sib.groupId,
            uTitle,
            sanitizeText_(sib.room),
            sib.date,
            sib.startTime,
            sib.endTime,
            uStaff,
            uCategory,
            uCapacity,
            sibKeepReg,
            uPoster,
            uRegUrl,
            uSummary,
            uPublish,
            sib.status,
            sanitizeText_(sib.note),
            nowStamp,
            uPosterFolder || sib.posterFolderUrl || "",
            uTitleEn,
            uLocEn,
            uSummaryEn
          ];
          bookingSheet.getRange(sib.rowNumber, 1, 1, BOOKING_HEADERS.length).setValues([sibRow]);
          bookingSheet.getRange(sib.rowNumber, 5, 1, 3).setNumberFormat("@");
        }
      }

      syncDashboardSheet();
      return jsonResponse_({
        ok: true,
        bookingId: targetId,
        posterFolderUrl: uPosterFolder,
        posterFolderCreated: uPosterFolderCreated,
        posterFolderWarning: uPosterFolderWarning,
        bookings: stripInternalFields_(readBookings_())
      });
    }

    if (action === "updategroup") {
      var gTargetId = String(req.groupId || "").trim();
      var gBookingId = String(req.bookingId || "").trim();
      var groupRows = [];
      for (var gi = 0; gi < existing.length; gi++) {
        var exRow = existing[gi];
        if (!isActiveStatus_(exRow.status)) continue;
        if (gTargetId && exRow.groupId === gTargetId) {
          groupRows.push(exRow);
        } else if (!gTargetId && gBookingId && exRow.id === gBookingId) {
          groupRows.push(exRow);
        }
      }
      if (!groupRows.length && gBookingId) {
        for (var gi2 = 0; gi2 < existing.length; gi2++) {
          if (isActiveStatus_(existing[gi2].status) && existing[gi2].id === gBookingId) {
            groupRows.push(existing[gi2]);
            break;
          }
        }
      }
      if (!groupRows.length) {
        return jsonResponse_({ ok: false, code: "NOT_FOUND", message: "找不到該系列活動紀錄。" });
      }

      var gp = req.payload || {};
      var gTitle = sanitizeText_(gp.title);
      var gStaff = sanitizeText_(gp.staff);
      var gSessions = Array.isArray(gp.sessions) ? gp.sessions : [];
      if (!gTitle || !gStaff || !gSessions.length) {
        return jsonResponse_({ ok: false, code: "INVALID_INPUT", message: "請填寫活動名稱、負責同事及至少一個預約時段。" });
      }

      var gNormalized = [];
      for (var gs = 0; gs < gSessions.length; gs++) {
        var gsItem = gSessions[gs] || {};
        var gsRoom = String(gsItem.room || gp.room || "").trim();
        var gsDate = formatDateCell_(gsItem.date, gsItem.date, tz);
        var gsSt = formatTimeCell_(gsItem.startTime, gsItem.startTime, tz);
        var gsEt = formatTimeCell_(gsItem.endTime, gsItem.endTime, tz);
        var gsSMin = parseMinutes_(gsSt);
        var gsEMin = parseMinutes_(gsEt);
        if (!gsRoom || !gsDate || gsSMin === null || gsEMin === null || gsEMin <= gsSMin) {
          return jsonResponse_({ ok: false, code: "INVALID_INPUT", message: "第 " + (gs + 1) + " 節時間或活動地點格式不正確。" });
        }
        gNormalized.push({
          id: String(gsItem.id || "").trim(),
          room: sanitizeText_(gsRoom),
          date: gsDate,
          startTime: gsSt,
          endTime: gsEt,
          note: sanitizeText_(gsItem.note)
        });
      }

      for (var ga = 0; ga < gNormalized.length; ga++) {
        if (settings.rooms.indexOf(gNormalized[ga].room) === -1) continue;
        for (var gb = ga + 1; gb < gNormalized.length; gb++) {
          if (gNormalized[ga].room === gNormalized[gb].room && gNormalized[ga].date === gNormalized[gb].date &&
              hasOverlap_(gNormalized[ga].startTime, gNormalized[ga].endTime, gNormalized[gb].startTime, gNormalized[gb].endTime)) {
            return jsonResponse_({ ok: false, code: "CONFLICT", message: "提交嘅多個時段之間有時間重疊，請先修正。" });
          }
        }
      }

      var excludeGroupIds = groupRows.map(function (r) { return r.id; });
      var gConflicts = findServerConflicts_(gNormalized, existing, excludeGroupIds, settings.rooms);
      if (gConflicts.length) {
        var gc0 = gConflicts[0];
        return jsonResponse_({
          ok: false,
          code: "CONFLICT",
          message: "撞期：" + gc0.room + " 於 " + gc0.date + " " + gc0.startTime + "-" + gc0.endTime + " 已被「" + gc0.title + "」（" + gc0.staff + "）預約。",
          conflicts: gConflicts
        });
      }

      var effectiveGroupId = groupRows[0].groupId || gTargetId || groupRows[0].id;
      var gPublish = (gp.publishToBoard === true || gp.publishToBoard === "是") ? "是" : "否";
      var gCategory = sanitizeText_(gp.category != null ? gp.category : groupRows[0].category);
      var gCapacity = gp.capacity !== undefined ? sanitizeNumericCell_(gp.capacity) : sanitizeNumericCell_(groupRows[0].capacity);
      var gPoster = gp.posterUrl !== undefined ? sanitizeSafeUrl_(gp.posterUrl) : sanitizeSafeUrl_(groupRows[0].posterUrl);
      var gRegUrl = gp.regUrl !== undefined ? sanitizeSafeUrl_(gp.regUrl) : sanitizeSafeUrl_(groupRows[0].regUrl);
      var gSummary = gp.summary !== undefined ? sanitizeText_(gp.summary) : sanitizeText_(groupRows[0].summary);
      var gTitleEn = gp.titleEn !== undefined ? sanitizeText_(gp.titleEn) : sanitizeText_(groupRows[0].titleEn || "");
      var gLocEn = gp.locationEn !== undefined ? sanitizeText_(gp.locationEn) : sanitizeText_(groupRows[0].locationEn || "");
      var gSummaryEn = gp.summaryEn !== undefined ? sanitizeText_(gp.summaryEn) : sanitizeText_(groupRows[0].summaryEn || "");

      var groupById = {};
      var formulaByRowId = {};
      var preservedFormula = "";
      var existingRegDisplayFallback = "";
      var gPosterFolder = "";
      for (var grIdx = 0; grIdx < groupRows.length; grIdx++) {
        var gr = groupRows[grIdx];
        groupById[gr.id] = gr;
        if (!gPosterFolder && gr.posterFolderUrl) gPosterFolder = gr.posterFolderUrl;
        var grRegRange = bookingSheet.getRange(gr.rowNumber, 11);
        var grFormula = (typeof grRegRange.getFormula === "function") ? grRegRange.getFormula() : "";
        if (grFormula && grFormula.indexOf("=") === 0) {
          formulaByRowId[gr.id] = grFormula;
          if (!preservedFormula) preservedFormula = grFormula;
        }
        if (existingRegDisplayFallback === "" && gr.registered !== "") {
          existingRegDisplayFallback = gr.registered;
        }
      }

      var gPosterFolderCreated = false;
      var gPosterFolderWarning = "";
      if (gPublish === "是" && !gPosterFolder && settings.posterRootFolderId) {
        var gSortedDates = gNormalized.map(function (x) { return x.date; }).sort();
        var gfRes = createEventPosterFolder_(settings.posterRootFolderId, gSortedDates[0], gTitle, gStaff);
        if (gfRes.ok) {
          gPosterFolder = gfRes.url;
          gPosterFolderCreated = true;
        } else if (gfRes.error) {
          gPosterFolderWarning = gfRes.error;
        }
      }

      var keptIds = {};
      var formulaSurvived = false;
      for (var ks = 0; ks < gNormalized.length; ks++) {
        var kId = gNormalized[ks].id;
        if (kId && groupById[kId]) {
          keptIds[kId] = true;
          if (formulaByRowId[kId]) formulaSurvived = true;
        }
      }

      var shouldOverwriteGroupReg = Boolean(gp.registeredDirty) && !preservedFormula;
      var manualRegVal = sanitizeNumericCell_(gp.registered);

      for (var rmIdx = 0; rmIdx < groupRows.length; rmIdx++) {
        var rmRow = groupRows[rmIdx];
        if (!keptIds[rmRow.id]) {
          bookingSheet.getRange(rmRow.rowNumber, 16).setValue("已取消");
          bookingSheet.getRange(rmRow.rowNumber, 18).setValue(nowStamp);
        }
      }

      var appendGroupRows = [];
      for (var sIdx = 0; sIdx < gNormalized.length; sIdx++) {
        var sessItem = gNormalized[sIdx];
        var matchedRow = sessItem.id && groupById[sessItem.id] ? groupById[sessItem.id] : null;
        var rowRegVal = "";
        if (matchedRow && formulaByRowId[matchedRow.id]) {
          rowRegVal = formulaByRowId[matchedRow.id];
        } else if (!formulaSurvived && preservedFormula && sIdx === 0) {
          rowRegVal = preservedFormula;
        } else if (shouldOverwriteGroupReg) {
          rowRegVal = manualRegVal;
        } else if (matchedRow) {
          rowRegVal = matchedRow.registered !== "" ? sanitizeNumericCell_(matchedRow.registered) : "";
        } else if (sIdx === 0 && existingRegDisplayFallback !== "" && !preservedFormula) {
          rowRegVal = sanitizeNumericCell_(existingRegDisplayFallback);
        }

        if (matchedRow) {
          var updGroupRow = [
            matchedRow.id,
            effectiveGroupId,
            gTitle,
            sessItem.room,
            sessItem.date,
            sessItem.startTime,
            sessItem.endTime,
            gStaff,
            gCategory,
            gCapacity,
            rowRegVal,
            gPoster,
            gRegUrl,
            gSummary,
            gPublish,
            "已確認",
            sessItem.note,
            nowStamp,
            gPosterFolder || matchedRow.posterFolderUrl || "",
            gTitleEn,
            gLocEn,
            gSummaryEn
          ];
          bookingSheet.getRange(matchedRow.rowNumber, 1, 1, BOOKING_HEADERS.length).setValues([updGroupRow]);
          bookingSheet.getRange(matchedRow.rowNumber, 5, 1, 3).setNumberFormat("@");
        } else {
          var newBkId = makeId_("BK", tz) + "-" + (sIdx + 1);
          appendGroupRows.push([
            newBkId,
            effectiveGroupId,
            gTitle,
            sessItem.room,
            sessItem.date,
            sessItem.startTime,
            sessItem.endTime,
            gStaff,
            gCategory,
            gCapacity,
            rowRegVal,
            gPoster,
            gRegUrl,
            gSummary,
            gPublish,
            "已確認",
            sessItem.note,
            nowStamp,
            gPosterFolder,
            gTitleEn,
            gLocEn,
            gSummaryEn
          ]);
        }
      }

      if (appendGroupRows.length > 0) {
        var gStartRow = bookingSheet.getLastRow() + 1;
        bookingSheet.getRange(gStartRow, 1, appendGroupRows.length, BOOKING_HEADERS.length).setValues(appendGroupRows);
        bookingSheet.getRange(gStartRow, 5, appendGroupRows.length, 3).setNumberFormat("@");
      }

      syncDashboardSheet();
      return jsonResponse_({
        ok: true,
        groupId: effectiveGroupId,
        posterFolderUrl: gPosterFolder,
        posterFolderCreated: gPosterFolderCreated,
        posterFolderWarning: gPosterFolderWarning,
        bookings: stripInternalFields_(readBookings_())
      });
    }

    if (action === "cancel") {
      var cancelId = String(req.bookingId || "").trim();
      var cancelGroupId = String(req.groupId || "").trim();
      var matchedCount = 0;

      for (var c = 0; c < existing.length; c++) {
        var rowItem = existing[c];
        if ((cancelId && rowItem.id === cancelId) || (cancelGroupId && rowItem.groupId === cancelGroupId)) {
          bookingSheet.getRange(rowItem.rowNumber, 16).setValue("已取消");
          bookingSheet.getRange(rowItem.rowNumber, 18).setValue(nowStamp);
          matchedCount++;
        }
      }

      if (matchedCount === 0) {
        return jsonResponse_({ ok: false, code: "NOT_FOUND", message: "找不到可取消的預約紀錄。" });
      }

      syncDashboardSheet();
      return jsonResponse_({
        ok: true,
        cancelledCount: matchedCount,
        bookings: stripInternalFields_(readBookings_())
      });
    }

    if (action === "sync") {
      syncDashboardSheet();
      return jsonResponse_({ ok: true, bookings: stripInternalFields_(readBookings_()) });
    }

    if (action === "importBoardEvents") {
      var impRes = importExistingBoardRoomEventsInternal_(ss, true);
      return jsonResponse_({
        ok: true,
        importedEvents: impRes.importedEvents,
        importedSessions: impRes.importedSessions,
        skippedNonRoom: impRes.skippedNonRoom,
        bookings: stripInternalFields_(readBookings_())
      });
    }

    return jsonResponse_({ ok: false, code: "UNKNOWN_ACTION", message: "不支援的操作類型：" + action });
  } catch (err) {
    return jsonResponse_({ ok: false, code: "SERVER_ERROR", message: String(err && err.message || err) });
  } finally {
    if (locked) {
      try { lock.releaseLock(); } catch (e3) {}
    }
  }
}
