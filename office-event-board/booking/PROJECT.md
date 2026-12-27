# 社區辦公室・活動管理及場地預約系統 (Booking Backend) - 專案交接與架構指引

## 1. 專案概述與核心目標
- **用途**：社區辦公室職員專用、受 **Team PIN** 保護的**一站式活動管理及活動室預約後台**（HK\$0／月）。
- **目標用戶**：辦公室全體授權職員及管理員。
- **核心業務邏輯**：
  - 統一管理兩間室內活動室（`社區服務站（A室）`、`社區活動中心（B室）`，可於試算表「設定」分頁自訂真實房名，自動防撞期）以及**戶外／其他場地活動**（`🌳 其他／戶外場地`，不佔用室內房期）。
  - 同事新增、編輯或取消勾選「上活動看板」的活動時，後端 Google Apps Script (`Code.gs`) 會自動將多節活動合併成「一張海報一行」，無損同步到 Google Sheet 第 1 分頁（`看板公開表`），保留既有公式與手動列。
  - **嚴格零街坊私隱（PDPO 資料最小化）**：系統永不接觸 Google Forms 街坊個人資料；報名連結由同事人手貼入公開表單網址，已報名名額僅透過純數字試算表公式（如 `=COUNTA(...)` / `=IMPORTRANGE(...)`）同步。

## 2. 技術棧與環境配置 (Tech Stack)
- **前端**：純 HTML5 / CSS3 / Vanilla ES6 JavaScript（`booking-logic.js` UMD 純邏輯 + `booking-app.js` UI 控制），託管於 GitHub Pages（`/office-event-board/booking/`）。
- **後端與資料庫**：Google Apps Script Web App（`apps-script/Code.gs`，使用 `SpreadsheetApp`、`DriveApp`、`LockService`、`ScriptApp` 定時觸發器，**嚴禁使用 `FormApp`**）+ 用戶私有 Google Sheet。
- **部署與更新方式**：
  - 前端推送至 `main` 分支即自動部署至 GitHub Pages。
  - 後端 `Code.gs` 更新後，須在 Google Sheet →「擴充功能 → Apps Script」貼上儲存，並於「部署 → 管理部署作業 → 編輯 → 版本選『新版本』→ 部署」（保留原 `/exec` 網址）。
- **測試指令（18 項單元與沙盒整合測試）**：
  ```powershell
  node --test office-event-board/tests/booking-logic.test.mjs office-event-board/tests/apps-script.test.mjs
  ```
- **設定鍵名與儲存位置（切勿寫入實際數值）**：
  - 前端預設設定：`window.ROOM_BOOKING_CONFIG`（`booking/config.js`，`appsScriptUrl` 必須保持 `""`，公開示範模式全用假名；連線模式標題為「發發發・內部活動管理及場地預約系統」）。
  - 網址參數（載入後驗證來源為 `https://script.google.com/macros/s/.../exec` 並以 `history.replaceState` 立即清除）：`?api=`。
  - `localStorage` Keys：
    - `tsingfat_room_booking_settings_v4`（僅存 `apiUrl`、`rooms`、`lastStaff`；載入時自動清除舊版 `v1`–`v3` 任何殘留明文 PIN）
    - `room_booking_demo_v4`、`room_booking_demo_feedback_v1`、`room_booking_demo_board_status_v1`（示範模式本機假資料）
    - `office_event_board_settings_v5`（跨頁共用，備援看板設定）
  - `sessionStorage` Key：`tsingfat_room_booking_session_pin_v1`（Team PIN 僅存分頁會話記憶體，關閉分頁即自動清除）。
  - Google Sheet `設定` 分頁設定項：`活動室名稱`、`活動分類`、`團隊存取碼（Team PIN）`、`海報主資料夾`、`活動看板公開 CSV 連結`、`活動看板密碼`、`活動看板真實標題`、`實時巴士站顯示名稱`、`看板即時狀態文字 / 樣式 / 更新時間`。

## 3. 目錄結構與關鍵檔案說明
```text
office-event-board/booking/
├── PROJECT.md                # 本專案交接與架構指引
├── index.html                # 職員後台單頁主介面（週曆/月曆/清單/月度統計、鎖定畫面與各彈窗）
├── booking.css               # 後台響應式樣式與 A4 月結報告列印樣式 (@media print)
├── config.js                 # 預設活動室名稱、分類、時間格（08:00-22:30）及看板相對路徑
├── booking-logic.js          # 純邏輯 UMD 模組（撞期檢查、戶外場地豁免、活動合併、月度統計與 CSV 匯出）
├── booking-app.js            # 前端互動、Team PIN 解鎖/鎖定、看板 CSV 自動派發與後端通訊
├── apps-script/
│   └── Code.gs               # Google Apps Script 後端（CRUD、防撞期鎖、無損同步、海報掃描、舊活動匯入）
└── 活動室預約設定指南.md       # 辦公室管理員圖文設定與私隱收緊操作指南

相關共用測試（位於上一層 tests/）：
├── ../tests/booking-logic.test.mjs  # 11 項純邏輯測試（撞期、戶外場地、多節合併、統計去重、CSV 注入防護）
└── ../tests/apps-script.test.mjs    # 5 項沙盒整合測試（零 FormApp 防線、PIN 鎖定、海報掃描、舊活動匯入）
```

## 4. 已完成功能清單 (Current Features)
- **四視圖管理介面**（`booking-app.js`、`index.html`）：
  - `📅 週曆時間表`：兩間活動室分欄＋有戶外活動當日自動顯示橙色 `🌳 其他／戶外場地` 欄。
  - `🗓️ 月曆活動總覽`：月曆格子＋右側支援「`🗓️ 本月活動`（一海報一卡片）」與「`📅 單日詳情`」雙模式切換。
  - `📋 全部活動清單`：按活動群組（`groupBookingsByActivity`）合併成一海報一卡片，支援搜尋、只看待補海報／報名篩選、`⚠️ 待補海報` / `⚠️ 待補報名連結` 標籤與一鍵 `✏️ 編輯`。
  - `📊 月度統計報表`：計算各場地使用時數與佔比、按分類／同事統計、多節活動報名人數自動去重、匯出防公式注入 UTF-8 BOM CSV 及 A4 列印排版。
- **室內防撞期＋戶外場地支援**（`booking-logic.js`、`Code.gs`）：室內兩房前後端雙重防撞期（搭配 `LockService` 並發鎖），戶外／自訂地點不誤觸撞期但照常同步上看板與月曆。
- **完整 Team PIN 安全鎖定**（`Code.gs`、`booking-app.js`）：啟用 PIN 後，`doGet` 僅回傳 `{ ok: true, locked: true, bookings: [] }`；前端未解鎖前隱藏 `⚙️ 總表設定`、`＋ 新增活動`、工具列及全部資料，並提供一鍵 `🔒 鎖定` 離座登出。
- **海報資料夾自動化**（`Code.gs`）：設定 Drive 海報主資料夾後，新建公開活動自動建立專屬子資料夾，並每 5 分鐘自動掃描最新 JPG/PNG/PDF 海報寫入總表（僅對單一海報檔開檢視權限，主資料夾維持受限制）。
- **一鍵看板 CSV 自動同步**（`Code.gs`、`booking-app.js`）：管理員於 `⚙️ 總表設定` 儲存一次看板公開 CSV 連結（寫入 Google Sheet `設定` 分頁），全體同事解鎖後按 `📺 活動看板` 即自動直入正式看板。
- **舊活動無重複匯入**（`Code.gs`）：試算表選單 `5. 匯入「活動列表」全部現有活動（室內＋戶外）至預約月曆`（`importAllExistingBoardEvents`），支援多行時段與括號備註解析，並以 `SYS:` 標記避免重複。

## 5. 資料結構與狀態管理 (Data & State)
- **`活動室預約` 工作表 19 欄 Schema**（主資料庫，每時段一列）：
  1. `預約編號` (`BK-...`) | 2. `活動群組編號` (`GRP-...`) | 3. `活動名稱` | 4. `活動室` | 5. `日期` (`YYYY-MM-DD`) | 6. `開始時間` (`HH:mm`) | 7. `結束時間` (`HH:mm`) | 8. `負責同事` | 9. `分類` | 10. `總名額` | 11. `已報名`（保留純數字或公式） | 12. `海報連結` | 13. `報名連結` | 14. `簡介` | 15. `上活動看板` (`是`/`否`) | 16. `狀態` (`已確認`/`已取消`) | 17. `備註` | 18. `更新時間` | 19. `海報資料夾`
- **`看板公開表` 同步結構（12 欄）**：前 11 欄為公眾 CSV 欄位（第 6、7 欄以 `=IF('活動室預約'!...)` 動態引用純數字名額），第 12 欄（`L 欄`）為系統同步標記 `SYS:<groupId>`，同步時完全保留無標記手動列與 `M 欄` 之後的自訂欄位。
- **`Code.gs` `doPost` 支援之 `action`（一律小寫比對，皆受 Team PIN / Board PIN 保護）**：
  `list`、`create`、`update`、`updategroup`、`cancel`、`scanposters` / `syncall`、`sync`、`importboardevents`、`saveboardcsvurl`、`listfeedback`、`submitfeedback`、`saveboardstatus`、`boarddata`。
- **`意見收集箱` 工作表 7 欄 Schema**：
  `編號 | 提交時間 | 提交同事 | 類別 | 意見內容 | 狀態 | 跟進備註`
- **前端狀態**：`booking-app.js` 內單一 `state` 物件，所有寫入請求回傳最新 `bookings` 陣列即時重繪。

## 6. 開發規範與已知限制 (Conventions & Gotchas)
- **絕對禁止事項（已設自動化防線）**：
  1. **嚴禁引入 `FormApp` 或任何讀取街坊個人資料的權限**（連註釋中都不可出現 `FormApp` 字串，以免 Apps Script 靜態分析自動申請 OAuth 權限；受 `apps-script.test.mjs` 第 1 項測試強制把關）。
  2. **嚴禁將 `teamPin` 存入 `localStorage`**，僅限 `sessionStorage`。
  3. **不可更改 Google Sheet 內 `活動室預約` 與 `設定` 兩個分頁名稱**（`看板公開表` 可自由改名，程式會自動偵測 `A1 === "活動名稱"`）。
  4. **不可在 `booking/index.html` 加入指向 `../../` 的連結**，系統入口必須指往 `../portal.html` 以隔離私人工具。
- **快取與版本同步**：修改 `booking.css`、`booking-logic.js`、`booking-app.js`、`../hk-holidays.js` 或 `Code.gs` 後，必須同步更新 `booking/index.html` 的 `?v=14` 及 `booking-app.js` 內 `handleCopyAppsScript()` 的 `./apps-script/Code.gs?v=...`。
- **公式注入防護**：所有寫入 Google Sheet 及匯出 CSV 的文字必須經 `sanitizeSheetText` / `sanitizeText_` 處理開頭 `= + - @`。
- **Apps Script 限制**：瀏覽器呼叫 Apps Script Web App 使用 `POST` + `text/plain` 避免 CORS preflight；部署時「執行身分」必須為「我」、「誰可以存取」為「所有人」（安全性由 Team PIN 與 `doGet` 鎖定把關）。

## 7. 變更日誌與待辦事項 (Changelog & Roadmap)
- **最新更新日期**：`2026-12-27`（`v14`；純前端更新，無需重新部署 `Code.gs`）。
- **v14 更新摘要（2026-12-27）**：
  - 接入共用 `../hk-holidays.js`（香港政府 1823 官方 2025–2027 年公眾假期）：
    - **週曆時間表**：公眾假期顯示紅色假期條（`🔴 公眾假期 · ...`），星期日標示紅字。
    - **月曆活動總覽**：公眾假期方格顯示防溢出 `紅日 · ...` 標籤；右欄「本月活動」頂部自動列出本月香港公眾假期，單日詳情顯示完整中英文假期橫幅。
    - **全部活動清單**：凡活動場次日期為公眾假期，自動附上 `紅日` 標籤。
    - **新增／編輯預約彈窗**：選擇公眾假期時於撞期檢查列顯示非阻斷溫馨提示。
- **v11 更新摘要（2026-12-14）**：
  - 連線模式標題改為「發發發・內部活動管理及場地預約系統」；移除「系統入口」按鈕；鎖定（未入密碼）時隱藏「活動看板」，解鎖後方顯示並自動帶入 `?api=` 連線至密碼保護看板。
  - 公開／本機示範模式全面改用假名（示範活動室 A / B、職員甲 / 乙、中性佔位網址）。
  - 月曆活動總覽改為 2 行自動換行＋省略號截斷，解決長活動名溢出方格問題；週曆及月曆「今日」改用高對比暖橙配色與「今日」標籤。
  - 新增**系列活動整組編輯**（`updateGroup`）：編輯多節活動時一次載入全部場次，支援同時修改多日時間／地點／備註、新增或移除場次，並自動保留及遷移第 K 欄 `=COUNTA(...)` 公式。
  - 新增 **「💬 意見收集箱」** 分頁（強制留名，自動寫入 Google Sheet `意見收集箱` 分頁）及 **「📢 看板狀態」** 即時控制彈窗（支援快捷預設與自訂文字同步上電視）。
- **過往變更（2026-12-13 / v10）**：完成 `saveBoardCsvUrl` 自動同步看板連結至所有同事、未解鎖時鎖起 `⚙️ 總表設定`、隔離 `portal.html`、多節活動於清單與月曆合併為一海報一卡片、支援戶外場地及全部舊活動匯入。

### 待開發 / 進行中功能 (TODO)
- [x] **職員「💬 意見收集箱」分頁**（已於 `v11` 完成）。
- [x] 將 `booking-app.js` 示範模式資料內舊 `hin-office-events.netlify.app` 假海報網址改為中性佔位網址（已於 `v11` 完成）。
- [x] 支援於編輯多節活動時直接新增或刪減單一場次（已於 `v11` 完成）。
