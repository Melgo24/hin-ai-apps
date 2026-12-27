# 社區活動資訊看板 (Office Event Board) - 專案交接與架構指引

## 1. 專案概述與核心目標
- **用途**：專為社區辦公室電視及街坊瀏覽設計的**唯讀、長者友善大字體公眾資訊看板**（HK\$0／月）。
- **目標用戶**：社區街坊（透過辦公室電視或手機瀏覽）及辦公室當值職員。
- **核心業務邏輯**：
  - **頂部**：標題＋同步狀態、大字時鐘與工具掣，下層為**特大字體中心即時狀態欄**（例如「會議進行中，如有查詢請稍候」，由職員於預約系統後台隨時更新，留空自動隱藏）。
  - **左欄**：上方顯示樓下總站 5 條巴士線（`253`、`K51` 往富泰／大欖雙向、`52P`、`261X`，已移除愛琴灣區塊）實時到站時間；下方顯示香港天文台（HKO）屯門分區氣溫、天氣警告及 3×3 九日預報。
  - **右欄**：定時（預設每 **20 秒**）經密碼保護的 Google Apps Script API（`boardData`，亦保留舊公開 CSV 備援）同步即將舉行活動，支援「一張海報多時段／多日期」解析、加大字體與雙 QR Code（含 `標準 / 加大 / 特大` 三檔切換）及預設 **20 秒**自動輪播換頁。
  - **私隱與密碼保護**：無 `?api=` 之公開示範模式全用假名（假標題、假巴士 `101 / K99 / 202 / 305`、假活動）；帶 `?api=` 開啟需輸入密碼（預設共用 Team PIN，亦可於試算表另設獨立看板密碼；支援電視專用「記住此裝置密碼」），解鎖後才顯示內部真實看板標題、真實巴士站名及活動資料。

## 2. 技術棧與環境配置 (Tech Stack)
- **前端**：零框架純 HTML5 / CSS3 / Vanilla ES6 JavaScript（UMD 模組 `BoardLogic` + IIFE 主程式 `app.js`）。
- **第三方套件與官方 API**：
  - QR Code 生成：`qrcode-generator`（透過 CDN 載入 `qrcode.min.js`，於前端生成 Crisp SVG）。
  - 香港天文台開放數據 API：`data.weather.gov.hk`（`rhrread`、`fnd`、`warnsum`）。
  - 九巴官方實時到站 API：`data.etabus.gov.hk/v1/transport/kmb/stop-eta/{stopId}`。
  - 港鐵巴士實時班次 API：`rt.data.gov.hk/v1/transport/batch/mtr/bus/schedule`（`routeName=K51`）。
  - 活動資料源：Google Sheets「發佈到網絡 (CSV)」公開網址。
- **部署平台**：GitHub Pages（`https://melgo24.github.io/hin-ai-apps/office-event-board/`），無需任何建置步驟。
- **運行與測試指令**：
  - 本地預覽：直接以任意靜態 HTTP 伺服器提供 `office-event-board/`（例如 `npx serve office-event-board`）。
  - 執行單元測試（11 項）：
    ```powershell
    node --test office-event-board/tests/logic.test.mjs
    ```
- **設定與儲存鍵名（不含任何實際密鑰或連結）**：
  - `config.js` 全域物件：`window.OFFICE_BOARD_CONFIG`（預設 `appsScriptUrl` / `googleSheetUrl` 必須維持空字串 `""`，且公開預設全用假名）。
  - 網址參數（載入後立即以 `history.replaceState` 隱藏）：`?api=`、`?sheet=`、`?title=`、`?perPage=`（`3` / `4`）、`?scale=`（`normal` / `large` / `xlarge`）。
  - 瀏覽器儲存鍵：`localStorage` `office_event_board_settings_v5`（自動遷移 `v1`–`v4`）、`sessionStorage` `office_board_session_pin_v1`、`localStorage` `office_board_remember_pin_v1`（僅在用戶主動勾選「電視專用記住此裝置密碼」時寫入）。

## 3. 目錄結構與關鍵檔案說明
```text
office-event-board/
├── PROJECT.md          # 本專案交接與架構指引
├── index.html          # 公眾活動資訊看板主頁面（含設定彈窗與 no-referrer 保護）
├── portal.html         # 辦公室專屬系統入口頁（僅含「活動看板」與「活動管理系統」）
├── styles.css          # 長者友善高對比明亮風電視排版與響應式樣式（含 1080p / Chromecast 調適）
├── config.js           # 預設看板標題、輪播間隔、天文台分區與已驗證巴士站位 ID 設定
├── hk-holidays.js      # 香港政府 1823 官方公眾假期 UMD 資料庫（2025–2027，中英對照）
├── logic.js            # 純邏輯 UMD 模組（CSV 正規化、多場次日期解析、天氣/巴士解析、QR SVG 生成）
├── app.js              # 畫面渲染、定時輪詢、分頁自動輪播、設定彈窗與鍵盤快捷鍵控制
├── 活動後台範本.csv     # 11 欄活動總表範例範本（供設定彈窗匯出參考）
├── tests/
│   ├── logic.test.mjs        # 純邏輯單元測試（CSV/URL 解析、過期過濾、天氣、巴士、QR 邊距、雙語）
│   └── hk-holidays.test.mjs  # 3 項香港公眾假期資料與查詢測試
└── booking/            # 職員專用活動管理及場地預約系統（詳見 booking/PROJECT.md）
```

## 4. 已完成功能清單 (Current Features)
- **即時天氣與警告**（`app.js`、`logic.js`）：每 10 分鐘同步 HKO 屯門氣溫、濕度、紫外線、雨量、天氣警告與 9 日預報。
- **實時巴士到站**（`app.js`、`logic.js`、`config.js`）：每 30 秒同步辦公室樓下總站 5 線，可於設定切換顯示鄰近車站路線。
- **Google Sheet CSV 智慧解析與容錯**（`logic.js`、`app.js`）：
  - 自動正規化試算表 ID、`/edit`、`/pubhtml#gid=` 及包裹在 `?sheet=...` 內的網址。
  - 解析單日、多日共用時間、多行不同時段（`YYYY-MM-DD HH:mm-HH:mm 備註`）及日期範圍（`~`）。
  - 網路短暫失敗時保留上一次成功讀取的即時活動（`resolveSyncFailureEvents`），不會突然跌回示範資料。
- **雙 QR Code 與一按即開按鈕**（`app.js`、`styles.css`、`logic.js`）：以 L 級容錯 + ISO 4 模組白邊（`margin=16`）生成高掃描率 SVG，並在 QR Code 本身及下方提供可點擊的 `📄 開啟海報 ↗` 與 `📝 立即報名 ↗` 按鈕（僅接受 `http://` / `https://`）。
- **互動操作與快捷鍵**（`app.js`）：支援 `←/→` 手動換頁、`R` 立即同步、`S` 開啟設定、`F` 全螢幕、點擊頁面圓點跳頁。
- **辦公室專屬入口**（`portal.html`）：隔離個人工具，只提供「活動資訊看板」與「活動管理系統」兩個入口。

## 5. 資料結構與狀態管理 (Data & State)
- **Google Sheet 公開表 11 欄 Schema**：
  `活動名稱 | 日期 | 時間 | 地點 | 分類 | 總名額 | 已報名 | 海報連結 | 報名連結 | 簡介 | 顯示`
  - `顯示` 欄填 `否` / `false` / `0` 會自動隱藏該活動。
  - `總名額` 留空視為「不設名額上限」（`hasQuota = false`）。
- **事件物件模型（由 `BoardLogic.mapRowsToEvents` 產出）**：
  `{ title, date, dates[], sessions[{ date, endDate, time, note }], time, location, category, hasQuota, capacity, registered, remainingOverride, posterUrl, url, description }`
- **前端狀態管理**：單一記憶體 `state` 物件（`settings`, `allEvents`, `displayEvents`, `currentPage`, `rotateTimer`, `busData`, `isLiveSheet`）配合 `localStorage`（`office_event_board_settings_v4`）持久化。

## 6. 開發規範與已知限制 (Conventions & Gotchas)
- **設計風格**：明亮高對比長者友善配色（白底卡片、深藍/青綠主色、特大字體與寬闊雙 QR 間距）；字體為 `Noto Sans TC` / `Microsoft JhengHei`。
- **唯讀與私隱鐵律**：
  - 本頁面為公眾／電視唯讀介面，**絕對不可加入任何職員編輯按鈕或直接暴露後台管理入口**。
  - `index.html` 與 `portal.html` 必須保留 `<meta name="referrer" content="no-referrer" />` 與 `noindex, nofollow`。
  - Google Sheet「發佈到網絡 (CSV)」時**只能發佈第 1 個公開分頁（`看板公開表`）**，切勿發佈「整份文件」或「活動室預約」。
- **快取版本號**：更新 `styles.css`、`hk-holidays.js`、`logic.js` 或 `app.js` 後，須同步遞增 `index.html` 中的 `?v=14` 查詢參數以避開電視瀏覽器舊快取。

## 7. 變更日誌與待辦事項 (Changelog & Roadmap)
- **最新更新日期**：`2026-12-27`（`v14`；新增香港官方公眾假期模組及測試）。
- **v14 更新摘要（2026-12-27）**：
  - 新增共用模組 `hk-holidays.js`（內置香港特區政府 1823 憲報公佈之 2025–2027 年共 51 日中英對照香港公眾假期，零外部 API 依賴）及 3 項單元測試 `tests/hk-holidays.test.mjs`。
  - 看板右上角時鐘日期於公眾假期當日自動顯示紅色假期標籤（支援雙語／純中文／EN 切換）；左欄九日天氣預報自動以柔和紅底標示未來公眾假期（例如 `1/1 · 元旦`）。
- **v11 更新摘要（2026-12-14）**：
  - 看板加入密碼保護閘門（`?api=` 經 `Code.gs` `boardData` 驗證，支援獨立看板密碼及電視專用記住密碼）；解鎖後顯示內部真實看板標題及實時巴士站。
  - 公開示範模式全面假名化（移除特定地點名稱及舊 `hin-office-events.netlify.app` 假連結，改用中性假名及假巴士班次）。
  - 版面重排：刪除愛琴灣巴士區塊，將實時天氣與 3×3 九日預報移至左欄巴士站下方；頂部空出位置改為特大字體「中心即時狀態欄」（由職員於預約後台即時控制）。
  - 預設自動換頁及後台同步間隔改為 **20 秒**；加大預設活動字體與雙 QR Code，並新增 `標準 / 加大 / 特大` 三檔大小切換，確保 `1920×1080` 及 `1280×720` 單頁完整顯示無切邊。
- **過往變更（2026-12-13 / v10）**：加入 QR Code 下方一按即開按鈕（`📄 開啟海報 ↗` / `📝 立即報名 ↗`）、`normalizeGoogleSheetCsvUrl` 自動解包 `?sheet=...` 參數、建立辦公室專屬 `portal.html`。

### 待開發 / 進行中功能 (TODO)
- [x] 將 `app.js` 示範活動內的舊 `hin-office-events.netlify.app` 範例連結改為中性佔位連結（已於 `v11` 完成）。
- [ ] 視辦公室電視實際觀看距離微調多場次活動卡（> 4 場）的版面呈現。
