/**
 * 青發街簡約公屋 — 活動室預約及活動看板一體化後台 (Google Apps Script)
 * ----------------------------------------------------------------------
 * 功能：
 * 1. 直接貼入現有「活動列表」Google 試算表，執行 setupWorkbook() 會：
 *    - 100% 保留原有第 1 個活動看板分頁（含所有手動／戶外活動及公式）
 *    - 自動建立「活動室預約」（借房總紀錄）及「設定」（房名／分類／存取碼）分頁
 * 2. 提供免費 Web App API (doGet / doPost)，使用 LockService 嚴格防止多人撞期。
 * 3. 同系列多節活動更新時自動同步標題／海報／報名連結／公開設定至同組場次；
 *    「已報名」採用實時公式參照「活動室預約」並永不誤蓋 Google Form =COUNTA(...) 公式！
 */

var SHEET_BOOKINGS = "活動室預約";
var SHEET_BOARD = "看板公開表";
var SHEET_SETTINGS = "設定";

var BOOKING_HEADERS = [
  "預約編號", "活動群組編號", "活動名稱", "活動室", "日期",
  "開始時間", "結束時間", "負責同事", "分類", "總名額",
  "已報名", "海報連結", "報名連結", "簡介", "上活動看板",
  "狀態", "備註", "更新時間", "海報資料夾", "報名表單ID"
];

var BOARD_HEADERS = [
  "活動名稱", "日期", "時間", "地點", "分類",
  "總名額", "已報名", "海報連結", "報名連結", "簡介", "顯示"
];

var DEFAULT_ROOMS = ["東華服務站(3座地下)", "東華三院社區中心(3座地下)"];
var DEFAULT_CATEGORIES = ["社區活動", "工作坊", "健康生活", "講座", "節日活動", "內部會議", "其他"];
var BOARD_SYNC_COL = 12; // Column L: trailing sync marker ignored by Event Dashboard CSV parser
var BOARD_SYNC_HEADER = "系統同步編號";
var BOARD_SYNC_PREFIX = "SYS:";

function onOpen() {
  try {
    SpreadsheetApp.getUi()
      .createMenu("🏢 活動室預約系統")
      .addItem("1. 初始化 / 檢查工作表", "setupWorkbook")
      .addItem("2. 立即同步至活動看板分頁", "syncDashboardSheet")
      .addItem("3. 立即掃描海報及更新報名人數", "scanPosterFolders")
      .addItem("4. 啟用每 5 分鐘自動偵測海報與滿額截龍", "installPosterScanTrigger")
      .addToUi();
  } catch (err) {
    // Non-UI execution context
  }
}

function getDashboardSheet_(ss) {
  // 1. Prefer explicitly named "活動列表" or "看板公開表"
  var namedPreferred = ss.getSheetByName("活動列表") || ss.getSheetByName(SHEET_BOARD);
  if (namedPreferred) return namedPreferred;

  // 2. Scan all non-system sheets for one with "活動名稱" in A1 (e.g., default "工作表1")
  var allSheets = (typeof ss.getSheets === "function") ? ss.getSheets() : [];
  for (var i = 0; i < allSheets.length; i++) {
    var sh = allSheets[i];
    var name = sh.getName();
    if (name === SHEET_BOOKINGS || name === SHEET_SETTINGS) continue;
    var a1 = sh.getLastRow() > 0 ? String(sh.getRange(1, 1).getValue() || "").trim() : "";
    if (a1 === "活動名稱") return sh;
  }

  // 3. Fallback to first empty non-system sheet or create "看板公開表"
  for (var j = 0; j < allSheets.length; j++) {
    var sh2 = allSheets[j];
    var name2 = sh2.getName();
    if (name2 === SHEET_BOOKINGS || name2 === SHEET_SETTINGS) continue;
    if (sh2.getLastRow() === 0) return sh2;
  }

  return ss.insertSheet(SHEET_BOARD);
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

function setupWorkbook() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  // 1. 看板工作表（優先沿用現有「活動列表」分頁，完全保留原有戶外及手動活動！）
  var boardSheet = getDashboardSheet_(ss);
  ensureSheetColumns_(boardSheet, BOARD_SYNC_COL);
  if (boardSheet.getLastRow() === 0) {
    var initHeaders = BOARD_HEADERS.concat([BOARD_SYNC_HEADER]);
    boardSheet.getRange(1, 1, 1, initHeaders.length).setValues([initHeaders]);
    styleHeaderRow_(boardSheet, initHeaders.length, "#0F766E");
    boardSheet.setFrozenRows(1);
  } else {
    var syncHdr = String(boardSheet.getRange(1, BOARD_SYNC_COL).getValue() || "").trim();
    if (!syncHdr) {
      boardSheet.getRange(1, BOARD_SYNC_COL).setValue(BOARD_SYNC_HEADER);
    }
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
    // Keep Date & Time columns formatted as plain text to avoid 1899 LMT time drift
    try {
      bookingSheet.getRange(2, 5, 500, 3).setNumberFormat("@");
    } catch (e) {}
  } else {
    // Upgrade existing 18/19-column sheet cleanly to include Column 19 (海報資料夾) and Column 20 (報名表單ID)
    var upgradeCols = [
      { col: 19, title: "海報資料夾" },
      { col: 20, title: "報名表單ID" }
    ];
    for (var uc = 0; uc < upgradeCols.length; uc++) {
      var hdrVal = String(bookingSheet.getRange(1, upgradeCols[uc].col).getValue() || "").trim();
      if (!hdrVal) {
        var hdrCell = bookingSheet.getRange(1, upgradeCols[uc].col);
        hdrCell.setValue(upgradeCols[uc].title);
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
      ["團隊存取碼（留空免填）", "", "如填入例如 2026，同事提交／修改／取消預約時需輸入此碼"],
      ["海報主資料夾（貼上 Drive 連結或 ID，留空停用）", "", "貼入共用資料夾連結後，新公開活動會自動建立子資料夾並每 5 分鐘自動偵測海報寫入總表"],
      ["使用提示", "系統會自動將「上活動看板=是」嘅預約同步至活動看板分頁，並保留原有手動／戶外活動。", "請只發佈第 1 個活動看板分頁為 CSV，切勿公開「活動室預約」"]
    ];
    settingsSheet.getRange(1, 1, defaultRows.length, 3).setValues(defaultRows);
    styleHeaderRow_(settingsSheet, 3, "#334155");
    settingsSheet.setFrozenRows(1);
    settingsSheet.setColumnWidth(1, 220);
    settingsSheet.setColumnWidth(2, 340);
    settingsSheet.setColumnWidth(3, 400);
    // Keep PIN cell formatted as plain text so leading zeros (e.g. 0202) are preserved
    try {
      settingsSheet.getRange(4, 2).setNumberFormat("@");
    } catch (e) {}
  } else {
    // Migrate existing 設定 tab if it does not yet have the 海報主資料夾 setting row
    var existingSettingKeys = settingsSheet.getRange(1, 1, settingsSheet.getLastRow(), 1).getValues();
    var hasPosterSetting = false;
    for (var sk = 0; sk < existingSettingKeys.length; sk++) {
      if (String(existingSettingKeys[sk][0] || "").indexOf("海報主資料夾") !== -1) {
        hasPosterSetting = true;
        break;
      }
    }
    if (!hasPosterSetting) {
      settingsSheet.appendRow([
        "海報主資料夾（貼上 Drive 連結或 ID，留空停用）",
        "",
        "貼入共用資料夾連結後，新公開活動會自動建立子資料夾並每 5 分鐘自動偵測海報寫入總表"
      ]);
    }
  }

  installPosterScanTrigger();
  syncDashboardSheet();
  return { ok: true };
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
  if (dm) {
    return dm[1] + "-" + pad2_(dm[2]) + "-" + pad2_(dm[3]);
  }
  if (val instanceof Date) {
    return Utilities.formatDate(val, tz || "Asia/Hong_Kong", "yyyy-MM-dd");
  }
  var s = String(val == null ? "" : val).trim().replace(/\//g, "-");
  var m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (!m) return s;
  return m[1] + "-" + pad2_(m[2]) + "-" + pad2_(m[3]);
}

function formatTimeCell_(val, displayVal, tz) {
  // Prefer display string first to avoid Google Sheets 1899-12-30 historical LMT (~23 min) drift!
  var disp = String(displayVal == null ? "" : displayVal).trim();
  var dm = disp.match(/^(\d{1,2}):(\d{2})/);
  if (dm) {
    return pad2_(dm[1]) + ":" + dm[2];
  }
  if (val instanceof Date) {
    return Utilities.formatDate(val, tz || "Asia/Hong_Kong", "HH:mm");
  }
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

function readSettings_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_SETTINGS);
  if (!sh || sh.getLastRow() < 2) {
    return {
      rooms: DEFAULT_ROOMS.slice(),
      categories: DEFAULT_CATEGORIES.slice(),
      pin: "",
      posterRootFolderId: ""
    };
  }
  var range = sh.getRange(1, 1, sh.getLastRow(), 2);
  var vals = (typeof range.getDisplayValues === "function") ? range.getDisplayValues() : range.getValues();
  var rooms = DEFAULT_ROOMS.slice();
  var categories = DEFAULT_CATEGORIES.slice();
  var pin = "";
  var posterRootFolderId = "";

  for (var i = 1; i < vals.length; i++) {
    var key = String(vals[i][0] || "").trim();
    var v = String(vals[i][1] == null ? "" : vals[i][1]).trim();
    if (key.indexOf("活動室") !== -1 && v) {
      var parsedRooms = v.split(/[,，、]+/).map(function (x) { return x.trim(); }).filter(Boolean);
      if (parsedRooms.length) rooms = parsedRooms;
    } else if (key.indexOf("分類") !== -1 && v) {
      var parsedCats = v.split(/[,，、]+/).map(function (x) { return x.trim(); }).filter(Boolean);
      if (parsedCats.length) categories = parsedCats;
    } else if (key.indexOf("存取碼") !== -1) {
      pin = v;
    } else if (key.indexOf("海報主資料夾") !== -1 && v) {
      posterRootFolderId = extractDriveFolderId_(v);
    }
  }
  return { rooms: rooms, categories: categories, pin: pin, posterRootFolderId: posterRootFolderId };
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
      room: String(r[3] || "").trim(),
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
      publishToBoard: String(r[14] || "").trim() === "是",
      status: String(r[15] || "").trim() || "已確認",
      note: String(r[16] || "").trim(),
      updatedAt: r[17] instanceof Date ? Utilities.formatDate(r[17], tz, "yyyy-MM-dd HH:mm:ss") : String(r[17] || "").trim(),
      posterFolderUrl: sanitizeSafeUrl_(r[18]),
      formId: String(r[19] || "").trim()
    });
  }
  return list;
}

function isActiveStatus_(status) {
  var s = String(status || "已確認").trim();
  return s !== "已取消" && s.toLowerCase() !== "cancelled";
}

function findServerConflicts_(candidates, existingBookings, excludeIds) {
  var exMap = {};
  (excludeIds || []).forEach(function (id) { exMap[String(id)] = true; });
  var conflicts = [];

  for (var i = 0; i < candidates.length; i++) {
    var c = candidates[i];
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
    // Prefer the row that holds a live Google Form formula (or non-empty registered/capacity) for quota linkage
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

    var quotaRow = quotaSource.rowNumber;
    var capFormula = "=IF('" + SHEET_BOOKINGS + "'!J" + quotaRow + "=\"\",\"\",'" + SHEET_BOOKINGS + "'!J" + quotaRow + ")";
    var regFormula = "=IF('" + SHEET_BOOKINGS + "'!K" + quotaRow + "=\"\",\"\",'" + SHEET_BOOKINGS + "'!K" + quotaRow + ")";

    entries.push({
      sortKey: lead.date + "_" + lead.startTime,
      row: [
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

  // Non-destructive sync: NEVER call clearContents() on whole sheet (preserves columns M+ & prevents wipe on error!)
  var fullHeader = BOARD_HEADERS.concat([BOARD_SYNC_HEADER]);
  var manualRows = [];
  var oldLastRow = boardSheet.getLastRow();

  if (oldLastRow >= 2) {
    var existingRange = boardSheet.getRange(2, 1, oldLastRow - 1, BOARD_SYNC_COL);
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
      for (var colIdx = 0; colIdx < BOARD_SYNC_COL; colIdx++) {
        var fStr = existingFormulas && existingFormulas[m] ? existingFormulas[m][colIdx] : "";
        preserved.push(fStr ? fStr : rowVals[colIdx]);
      }
      manualRows.push(preserved);
    }
  }

  var headerRow = fullHeader;
  if (oldLastRow >= 1) {
    var curHdr = boardSheet.getRange(1, 1, 1, BOARD_SYNC_COL).getValues()[0];
    if (String(curHdr[0] || "").trim() === "活動名稱") {
      headerRow = curHdr.slice(0, BOARD_SYNC_COL);
      if (!String(headerRow[BOARD_SYNC_COL - 1] || "").trim()) {
        headerRow[BOARD_SYNC_COL - 1] = BOARD_SYNC_HEADER;
      }
    }
  }

  var outRows = [headerRow].concat(manualRows).concat(entries.map(function (e) { return e.row; }));
  // Write columns A..L atomically first; only clear leftover trailing rows in columns A..L
  boardSheet.getRange(1, 1, outRows.length, BOARD_SYNC_COL).setValues(outRows);
  if (oldLastRow > outRows.length) {
    boardSheet.getRange(outRows.length + 1, 1, oldLastRow - outRows.length, BOARD_SYNC_COL).clearContent();
  }
  styleHeaderRow_(boardSheet, BOARD_SYNC_COL, "#0F766E");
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
  // Skip completed past events older than yesterday to stay well within Google Drive daily quota & 6-min timeout
  var cutoffDt = new Date(nowDt.getTime() - 24 * 60 * 60 * 1000);
  var cutoffIso = Utilities.formatDate(cutoffDt, tz, "yyyy-MM-dd");

  // Group ALL active public sessions FIRST so sibling sessions lacking posterFolderUrl stay synchronized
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

    // Find folderUrl across ANY session in the group
    var folderUrl = "";
    var latestDate = "";
    var currentPoster = "";
    for (var m = 0; m < items.length; m++) {
      if (!folderUrl && items[m].posterFolderUrl) folderUrl = items[m].posterFolderUrl;
      if (items[m].date && items[m].date > latestDate) latestDate = items[m].date;
      if (!currentPoster && items[m].posterUrl) currentPoster = items[m].posterUrl;
    }

    if (!folderUrl) continue;
    // Skip past/completed event groups (latest session date < yesterday)
    if (latestDate && latestDate < cutoffIso) continue;

    var folderId = extractDriveFolderId_(folderUrl);
    if (!folderId) continue;

    // Skip if colleague manually pasted a non-Drive external poster URL (e.g., Canva)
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
        // If previously linked Drive poster was deleted/trashed, clear the dead link so TV QR doesn't break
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

      // Check if every session in the group already has this exact poster URL & folder URL
      var needsWrite = false;
      for (var ck = 0; ck < items.length; ck++) {
        if (items[ck].posterUrl !== foundUrl || items[ck].posterFolderUrl !== folderUrl) {
          needsWrite = true;
          break;
        }
      }
      if (!needsWrite) continue;

      // Ensure seniors scanning the TV QR code can view the poster without "Request Access"
      try {
        newestFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      } catch (shareErr) {
        warnings.push("無法自動設定海報分享權限（" + items[0].title + "）：請確認資料夾已開啓「任何知道連結的人可檢視」");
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

function createEventRegistrationForm_(opts) {
  if (typeof FormApp === "undefined") {
    return { ok: false, formId: "", publishedUrl: "", editUrl: "", error: "FormApp 不可用" };
  }
  try {
    var cleanTitle = String(opts.title || "").replace(/^'+/, "").trim() || "社區活動";
    var form = FormApp.create("【活動報名】" + cleanTitle);

    var sessionLines = (opts.sessions || []).map(function (s) {
      var t = s.startTime && s.endTime ? (s.startTime + " - " + s.endTime) : (s.startTime || "");
      return "・" + s.date + " " + t + "（" + s.room + "）" + (s.note ? (" " + s.note) : "");
    });
    var descParts = [];
    if (sessionLines.length) {
      descParts.push("活動日期及地點：\n" + sessionLines.join("\n"));
    }
    if (Number(opts.capacity) > 0) {
      descParts.push("名額上限：" + opts.capacity + " 人（額滿即止）");
    }
    if (opts.summary) {
      descParts.push("活動簡介：" + String(opts.summary).replace(/^'+/, ""));
    }
    descParts.push("如有查詢，歡迎聯絡青發街簡約公屋辦事處。");
    form.setDescription(descParts.join("\n\n"));

    // Allow public/senior access without forcing Workspace login or Google sign-in
    try { if (typeof form.setRequireLogin === "function") form.setRequireLogin(false); } catch (e1) {}
    try { if (typeof form.setCollectEmail === "function") form.setCollectEmail(false); } catch (e2) {}
    try { if (typeof form.setLimitOneResponsePerUser === "function") form.setLimitOneResponsePerUser(false); } catch (e3) {}

    form.addTextItem().setTitle("中文姓名／稱呼").setRequired(true);
    form.addTextItem().setTitle("聯絡電話").setRequired(true);
    form.addTextItem().setTitle("座數及單位（例如：3座 1205室）").setRequired(true);
    form.addMultipleChoiceItem()
      .setTitle("參加人數（連同自己在內）")
      .setChoiceValues(["1人", "2人", "3人", "4人"])
      .setRequired(true);
    form.addParagraphTextItem().setTitle("備註／特別需要（選填，如輪椅、同行長者等）").setRequired(false);

    form.setConfirmationMessage("感謝報名！我們已收到你的登記資料，請記下活動日期及時間並準時出席。");

    var formId = form.getId();
    var moveWarning = "";
    // Move created Google Form into the event's Drive subfolder if available
    if (opts.destFolderId && typeof DriveApp !== "undefined") {
      try {
        var destFolder = DriveApp.getFolderById(opts.destFolderId);
        var formFile = DriveApp.getFileById(formId);
        if (typeof formFile.moveTo === "function") {
          formFile.moveTo(destFolder);
        }
      } catch (moveErr) {
        moveWarning = "報名表已建立，但未能移入活動資料夾（仍可於 Google Drive 存取）";
      }
    }

    return {
      ok: true,
      formId: formId,
      publishedUrl: sanitizeSafeUrl_(form.getPublishedUrl()),
      editUrl: sanitizeSafeUrl_(form.getEditUrl()),
      warning: moveWarning,
      error: ""
    };
  } catch (err) {
    return { ok: false, formId: "", publishedUrl: "", editUrl: "", error: String(err && err.message || err) };
  }
}

function parseResponseHeadcount_(formResponse) {
  try {
    var itemResponses = formResponse.getItemResponses();
    for (var i = 0; i < itemResponses.length; i++) {
      var qTitle = String(itemResponses[i].getItem().getTitle() || "");
      if (qTitle.indexOf("參加人數") !== -1 || qTitle.indexOf("人數") !== -1) {
        var rawAns = String(itemResponses[i].getResponse() || "").trim();
        var m = rawAns.match(/(\d+)/);
        if (m) {
          var n = Number(m[1]);
          if (n >= 1 && n <= 20) return n;
        }
      }
    }
  } catch (err) {
    // Fallback to 1
  }
  return 1;
}

function syncSingleFormGroup_(formId, items, bookingSheet, nowStamp) {
  var form = FormApp.openById(formId);
  var responses = form.getResponses();
  var totalHeadcount = 0;
  for (var r = 0; r < responses.length; r++) {
    totalHeadcount += parseResponseHeadcount_(responses[r]);
  }

  var capNum = 0;
  for (var c = 0; c < items.length; c++) {
    var parsedCap = Number(items[c].capacity);
    if (parsedCap > 0) { capNum = parsedCap; break; }
  }

  var updatedCount = false;
  var headStr = String(totalHeadcount);
  for (var i = 0; i < items.length; i++) {
    // Never overwrite a manual Google Sheet formula in column K
    if (items[i].hasRegisteredFormula) continue;
    if (String(items[i].registered || "") !== headStr) {
      bookingSheet.getRange(items[i].rowNumber, 11).setValue(headStr);
      bookingSheet.getRange(items[i].rowNumber, 18).setValue(nowStamp);
      updatedCount = true;
    }
  }

  // Auto-close at capacity / auto-reopen when capacity raised or removed (capNum === 0)
  var statusChanged = false;
  var accepting = form.isAcceptingResponses();
  if (capNum > 0) {
    if (totalHeadcount >= capNum && accepting) {
      form.setAcceptingResponses(false);
      form.setCustomClosedFormMessage("感謝街坊支持！本活動名額已滿（" + totalHeadcount + "/" + capNum + "），如有查詢請聯絡青發街辦事處。");
      statusChanged = true;
    } else if (totalHeadcount < capNum && !accepting) {
      form.setAcceptingResponses(true);
      statusChanged = true;
    }
  } else if (!accepting) {
    // Capacity limit removed (unlimited) on an active published event -> re-open form!
    form.setAcceptingResponses(true);
    statusChanged = true;
  }

  return { headcount: totalHeadcount, updatedCount: updatedCount, statusChanged: statusChanged };
}

function syncFormResponsesInternal_(ss) {
  if (typeof FormApp === "undefined") {
    return { scannedForms: 0, updatedForms: 0, closedForms: 0, warnings: [] };
  }
  var bookingSheet = ss.getSheetByName(SHEET_BOOKINGS);
  if (!bookingSheet || bookingSheet.getLastRow() < 2) {
    return { scannedForms: 0, updatedForms: 0, closedForms: 0, warnings: [] };
  }

  var tz = getTz_(ss);
  var nowDt = new Date();
  var nowStamp = Utilities.formatDate(nowDt, tz, "yyyy-MM-dd HH:mm:ss");
  var cutoffIso = Utilities.formatDate(new Date(nowDt.getTime() - 24 * 60 * 60 * 1000), tz, "yyyy-MM-dd");

  // Only sync forms for active AND publicly published events (never reopen unpublished/internal events!)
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

  var scannedForms = 0;
  var updatedForms = 0;
  var closedForms = 0;
  var warnings = [];

  for (var g = 0; g < groupOrder.length; g++) {
    var items = groups[groupOrder[g]];
    var formId = "";
    var latestDate = "";
    for (var m = 0; m < items.length; m++) {
      if (!formId && items[m].formId) formId = items[m].formId;
      if (items[m].date && items[m].date > latestDate) latestDate = items[m].date;
    }
    if (!formId) continue;
    if (latestDate && latestDate < cutoffIso) continue;

    scannedForms++;
    try {
      var res = syncSingleFormGroup_(formId, items, bookingSheet, nowStamp);
      if (res.updatedCount) updatedForms++;
      if (res.statusChanged) closedForms++;
    } catch (formErr) {
      warnings.push("同步報名表失敗（" + items[0].title + "）：" + String(formErr && formErr.message || formErr));
    }
  }

  if (updatedForms > 0) {
    syncDashboardSheet();
  }

  return { scannedForms: scannedForms, updatedForms: updatedForms, closedForms: closedForms, warnings: warnings };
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
    var formRes = syncFormResponsesInternal_(ss);
    return {
      ok: true,
      scannedGroups: posterRes.scannedGroups,
      updatedGroups: posterRes.updatedGroups,
      scannedForms: formRes.scannedForms,
      updatedForms: formRes.updatedForms,
      warnings: (posterRes.warnings || []).concat(formRes.warnings || [])
    };
  } finally {
    if (locked) {
      try { lock.releaseLock(); } catch (e) {}
    }
  }
}

function stripInternalFields_(bookings) {
  return bookings.map(function (b) {
    var fId = b.formId || "";
    return {
      id: b.id,
      groupId: b.groupId,
      title: b.title,
      room: b.room,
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
      formId: fId,
      formEditUrl: fId ? ("https://docs.google.com/forms/d/" + fId + "/edit#responses") : "",
      regUrl: b.regUrl,
      summary: b.summary,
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
    var bookings = readBookings_();
    return jsonResponse_({
      ok: true,
      config: {
        rooms: settings.rooms,
        categories: settings.categories,
        pinRequired: Boolean(settings.pin),
        posterDriveEnabled: Boolean(settings.posterRootFolderId)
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

    if (settings.pin && String(req.pin || "").trim() !== settings.pin) {
      return jsonResponse_({ ok: false, code: "UNAUTHORIZED", message: "團隊存取碼不正確，請向管理員確認。" });
    }

    if (action === "scanposters" || action === "syncall") {
      var scanStats = scanPosterFoldersInternal_(ss);
      var formStats = syncFormResponsesInternal_(ss);
      return jsonResponse_({
        ok: true,
        scannedGroups: scanStats.scannedGroups,
        updatedGroups: scanStats.updatedGroups,
        scannedForms: formStats.scannedForms,
        updatedForms: formStats.updatedForms,
        warnings: (scanStats.warnings || []).concat(formStats.warnings || []),
        bookings: stripInternalFields_(readBookings_())
      });
    }

    var bookingSheet = ss.getSheetByName(SHEET_BOOKINGS);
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
          return jsonResponse_({ ok: false, code: "INVALID_INPUT", message: "第 " + (i + 1) + " 節時間或活動室格式不正確。" });
        }
        if (settings.rooms.indexOf(room) === -1) {
          return jsonResponse_({ ok: false, code: "INVALID_INPUT", message: "無效活動室：" + room });
        }
        normalized.push({ room: room, date: date, startTime: st, endTime: et, note: sanitizeText_(s.note) });
      }

      for (var a = 0; a < normalized.length; a++) {
        for (var b = a + 1; b < normalized.length; b++) {
          if (normalized[a].room === normalized[b].room && normalized[a].date === normalized[b].date &&
              hasOverlap_(normalized[a].startTime, normalized[a].endTime, normalized[b].startTime, normalized[b].endTime)) {
            return jsonResponse_({ ok: false, code: "CONFLICT", message: "提交嘅多個時段之間有時間重疊，請先修正。" });
          }
        }
      }

      var conflicts = findServerConflicts_(normalized, existing, []);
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

      // Auto-create dedicated Google Drive poster subfolder for public events when configured
      var posterFolderUrl = "";
      var posterFolderCreated = false;
      var posterFolderWarning = "";
      var subFolderId = "";
      if (publishFlag === "是" && settings.posterRootFolderId) {
        var sortedDates = normalized.map(function (x) { return x.date; }).sort();
        var folderRes = createEventPosterFolder_(settings.posterRootFolderId, sortedDates[0], title, staff);
        if (folderRes.ok) {
          posterFolderUrl = folderRes.url;
          posterFolderCreated = true;
          subFolderId = extractDriveFolderId_(posterFolderUrl);
        } else if (folderRes.error) {
          posterFolderWarning = folderRes.error;
        }
      }

      // Auto-create Google Form registration form (with 1-4 headcount) when requested & no manual regUrl given
      var formId = "";
      var formEditUrl = "";
      var formCreated = false;
      var formWarning = "";
      if (publishFlag === "是" && Boolean(p.autoCreateForm) && !regUrlVal) {
        var formRes = createEventRegistrationForm_({
          title: title,
          sessions: normalized,
          capacity: capVal,
          summary: p.summary || "",
          destFolderId: subFolderId || settings.posterRootFolderId || ""
        });
        if (formRes.ok) {
          formId = formRes.formId;
          regUrlVal = formRes.publishedUrl;
          formEditUrl = formRes.editUrl;
          formCreated = true;
          if (formRes.warning) formWarning = formRes.warning;
          if (!regVal) regVal = "0";
        } else if (formRes.error) {
          formWarning = formRes.error;
        }
      }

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
          formId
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
        formId: formId,
        formCreated: formCreated,
        formEditUrl: formEditUrl,
        formWarning: formWarning,
        regUrl: regUrlVal,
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

      var uConflicts = findServerConflicts_([{ room: uRoom, date: uDate, startTime: uStart, endTime: uEnd }], existing, [targetId]);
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

      // Only overwrite col 11 (已報名) if user explicitly edited it (registeredDirty === true) AND there is no live sheet formula
      var regRange = bookingSheet.getRange(found.rowNumber, 11);
      var existingFormula = (typeof regRange.getFormula === "function") ? regRange.getFormula() : "";
      var existingRegDisplay = regRange.getValue();
      var shouldOverwriteReg = Boolean(up.registeredDirty) && !existingFormula;
      var newRegVal = shouldOverwriteReg
        ? sanitizeNumericCell_(up.registered)
        : (existingFormula || existingRegDisplay);

      // Reuse any existing posterFolderUrl & formId from found OR active siblings
      var uPosterFolder = found.posterFolderUrl || "";
      var uFormId = found.formId || "";
      var earliestGroupDate = uDate;
      if (found.groupId) {
        for (var sf = 0; sf < existing.length; sf++) {
          var cand = existing[sf];
          if (cand.groupId !== found.groupId || !isActiveStatus_(cand.status)) continue;
          if (!uPosterFolder && cand.posterFolderUrl) uPosterFolder = cand.posterFolderUrl;
          if (!uFormId && cand.formId) uFormId = cand.formId;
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
        uFormId
      ];

      bookingSheet.getRange(found.rowNumber, 1, 1, BOOKING_HEADERS.length).setValues([updatedRow]);
      bookingSheet.getRange(found.rowNumber, 5, 1, 3).setNumberFormat("@");

      // Propagate shared event metadata to active sibling sessions in the same multi-session group
      // so editing Session 2+ always reflects cleanly on 活動列表 without losing sibling formulas!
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
            uFormId || sib.formId || ""
          ];
          bookingSheet.getRange(sib.rowNumber, 1, 1, BOOKING_HEADERS.length).setValues([sibRow]);
          bookingSheet.getRange(sib.rowNumber, 5, 1, 3).setNumberFormat("@");
        }
      }

      // Sync Form open/close state on update: close if taken off public board, otherwise sync capacity cutoff!
      if (uFormId && typeof FormApp !== "undefined") {
        try {
          if (uPublish !== "是") {
            var hiddenForm = FormApp.openById(uFormId);
            hiddenForm.setAcceptingResponses(false);
            hiddenForm.setCustomClosedFormMessage("本活動目前暫停公開報名，如有查詢請聯絡青發街辦事處。");
          } else {
            var refreshedGroup = readBookings_().filter(function (b) {
              return isActiveStatus_(b.status) && b.publishToBoard && b.groupId === found.groupId;
            });
            if (refreshedGroup.length) {
              syncSingleFormGroup_(uFormId, refreshedGroup, bookingSheet, nowStamp);
            }
          }
        } catch (reopenErr) {
          // Non-fatal
        }
      }

      syncDashboardSheet();
      return jsonResponse_({
        ok: true,
        bookingId: targetId,
        posterFolderUrl: uPosterFolder,
        posterFolderCreated: uPosterFolderCreated,
        posterFolderWarning: uPosterFolderWarning,
        formId: uFormId,
        bookings: stripInternalFields_(readBookings_())
      });
    }

    if (action === "cancel") {
      var cancelId = String(req.bookingId || "").trim();
      var cancelGroupId = String(req.groupId || "").trim();
      var matchedCount = 0;
      var affectedGroups = {};

      for (var c = 0; c < existing.length; c++) {
        var rowItem = existing[c];
        if ((cancelId && rowItem.id === cancelId) || (cancelGroupId && rowItem.groupId === cancelGroupId)) {
          bookingSheet.getRange(rowItem.rowNumber, 16).setValue("已取消");
          bookingSheet.getRange(rowItem.rowNumber, 18).setValue(nowStamp);
          if (rowItem.groupId) affectedGroups[rowItem.groupId] = true;
          matchedCount++;
        }
      }

      if (matchedCount === 0) {
        return jsonResponse_({ ok: false, code: "NOT_FOUND", message: "找不到可取消的預約紀錄。" });
      }

      // If all sessions of an affected group are now cancelled, auto-close its Google Form!
      if (typeof FormApp !== "undefined") {
        var postCancel = readBookings_();
        Object.keys(affectedGroups).forEach(function (gId) {
          var stillActive = postCancel.some(function (x) { return x.groupId === gId && isActiveStatus_(x.status); });
          if (stillActive) return;
          var anyWithForm = postCancel.find(function (x) { return x.groupId === gId && x.formId; });
          if (anyWithForm && anyWithForm.formId) {
            try {
              var fm = FormApp.openById(anyWithForm.formId);
              fm.setAcceptingResponses(false);
              fm.setCustomClosedFormMessage("本活動已取消或更改安排，感謝關注。如有查詢請聯絡青發街辦事處。");
            } catch (closeErr) {}
          }
        });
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

    return jsonResponse_({ ok: false, code: "UNKNOWN_ACTION", message: "不支援的操作類型：" + action });
  } catch (err) {
    return jsonResponse_({ ok: false, code: "SERVER_ERROR", message: String(err && err.message || err) });
  } finally {
    if (locked) {
      try { lock.releaseLock(); } catch (e3) {}
    }
  }
}
