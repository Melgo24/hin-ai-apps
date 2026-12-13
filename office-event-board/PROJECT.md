# 青發街簡約公屋活動資訊看板 (Office Event Board) - 專案交接與架構指引

## 1. 專案概述與核心目標
- **用途**：專為社區辦公室電視及街坊瀏覽設計的**唯讀、長者友善大字體公眾資訊看板**（HK\$0／月）。
- **目標用戶**：青發街簡約公屋街坊（透過辦公室電視或手機瀏覽）及辦公室當值職員。
- **核心業務邏輯**：
  - **左欄**：即時顯示香港天文台（HKO）屯門分區氣溫、天氣警告、未來 9 日預報，以及樓下「青發街簡約公屋站」5 條巴士線（`253`、`K51` 往富泰／大欖雙向、`52P`、`261X`）實時到站時間（可於設定開啟鄰近「青山公路・愛琴灣」4 條九巴線）。
  - **右欄**：定時從已發佈的 Google Sheet「看板公開表」CSV 同步即將舉行活動，支援「一張海報多時段／多日期」解析、名額狀態標籤、自動輪播換頁，並為每項活動即時生成「活動海報」與「立即報名」雙 QR Code 及一按即開連結按鈕。
  - **專屬入口頁 (`portal.html`)**：僅連結本看板（`./`）與職員預約後台（`./booking/`），與個人專案完全隔離。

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
  - `config.js` 全域物件：`window.OFFICE_BOARD_CONFIG`（預設 `googleSheetUrl` 必須維持空字串 `""`）。
  - 網址參數（載入後立即以 `history.replaceState` 隱藏）：`?sheet=`、`?title=`、`?bus=`（`all` / `terminus`）、`?perPage=`（`3` / `4`）。
  - 瀏覽器 `localStorage` Key：`office_event_board_settings_v4`（向下相容自動遷移 `v1`–`v3`）。

## 3. 目錄結構與關鍵檔案說明
```text
office-event-board/
├── PROJECT.md          # 本專案交接與架構指引
├── index.html          # 公眾活動資訊看板主頁面（含設定彈窗與 no-referrer 保護）
├── portal.html         # 辦公室專屬系統入口頁（僅含「活動看板」與「活動管理系統」）
├── styles.css          # 長者友善高對比明亮風電視排版與響應式樣式（含 1080p / Chromecast 調適）
├── config.js           # 預設看板標題、輪播間隔、天文台分區與已驗證巴士站位 ID 設定
├── logic.js            # 純邏輯 UMD 模組（CSV 正規化、多場次日期解析、天氣/巴士解析、QR SVG 生成）
├── app.js              # 畫面渲染、定時輪詢、分頁自動輪播、設定彈窗與鍵盤快捷鍵控制
├── 活動後台範本.csv     # 11 欄活動總表範例範本（供設定彈窗匯出參考）
├── tests/
│   └── logic.test.mjs  # 11 項純邏輯單元測試（CSV/URL 解析、過期過濾、天氣、巴士、QR 邊距）
└── booking/            # 職員專用活動管理及場地預約系統（詳見 booking/PROJECT.md）
```

## 4. 已完成功能清單 (Current Features)
- **即時天氣與警告**（`app.js`、`logic.js`）：每 10 分鐘同步 HKO 屯門氣溫、濕度、紫外線、雨量、天氣警告與 9 日預報。
- **實時巴士到站**（`app.js`、`logic.js`、`config.js`）：每 30 秒同步青發街總站 5 線（`253`、`K51` 雙向、`52P`、`261X`），可於設定切換顯示鄰近愛琴灣 4 線（`52X`、`53`、`61M`、`252`）。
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
- **快取版本號**：更新 `styles.css`、`logic.js` 或 `app.js` 後，須同步遞增 `index.html` 中的 `?v=10` 查詢參數以避開電視瀏覽器舊快取。
- **已知技術債**：`app.js` 內置示範活動（`buildDemoEvents`）及 `活動後台範本.csv` 中仍殘留已停用舊網域 `https://hin-office-events.netlify.app/#poster-...` 作為假連結範例，可後續改為通用範例網址。

## 7. 變更日誌與待辦事項 (Changelog & Roadmap)
- **最新掃描日期**：`2026-12-13`（對應 commit `118c79a`；`tests/logic.test.mjs` 11 / 11 PASS）。
- **最新變更**：加入 QR Code 下方一按即開按鈕（`📄 開啟海報 ↗` / `📝 立即報名 ↗`）、`normalizeGoogleSheetCsvUrl` 自動解包 `?sheet=...` 參數、建立辦公室專屬 `portal.html`。

### 待開發 / 進行中功能 (TODO)
- [ ] 將 `app.js` 示範活動及 `活動後台範本.csv` 內的舊 `hin-office-events.netlify.app` 範例連結改為中性佔位連結。
- [ ] 視辦公室電視實際觀看距離微調多場次活動卡（> 4 場）的版面呈現。
