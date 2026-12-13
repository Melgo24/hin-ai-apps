# 香港私人電視資訊看板 (Chromecast TV Dashboard) - 專案交接與架構指引

## 1. 專案概述與核心目標
- **用途**：個人客廳電視（Chromecast / TV Bro 或電腦全螢幕）專用的 **Apple TV 深色玻璃擬態（Glassmorphism）天氣與即時新聞儀表板**（HK\$0／月）。
- **目標用戶**：個人家居日常使用（與社區辦公室系統完全獨立）。
- **核心業務邏輯**：
  - 隨香港日夜時段及實時天氣圖示動態切換環境光暈主題（晴朗、多雲、雨天、夜間）。
  - 左欄即時顯示香港天文台自選分區氣溫、濕度、紫外線、過去一小時雨量、天氣警告、天氣概況與未來 5 日預報。
  - 右欄輪播香港電台（RTHK）`港聞` / `國際` / `財經` 即時新聞頭條，底部配備無縫跑馬燈（可穿插自訂家庭公告）。

## 2. 技術棧與環境配置 (Tech Stack)
- **前端**：零依賴純 HTML5 / CSS3 / Vanilla ES6 JavaScript。
- **本機代理伺服器（選配）**：零依賴 Node.js 內置模組（`http`、`https`、`fs`、`path`、`os`）撰寫之 `server.js`，直接抓取 RTHK RSS 並提供 `/api/news?cat=...`（附 3 分鐘記憶體快取，免除瀏覽器 CORS 與第三方次數限制）。
- **第三方數據源**：
  - 香港天文台開放數據 API：`data.weather.gov.hk`（`rhrread`、`fnd`、`warnsum`）。
  - 香港電台 RTHK 即時新聞 RSS：`rthk.hk/rthk/news/rss/c_expressnews_{clocal,cinternational,cfinance}.xml`。
  - 純靜態雲端模式（GitHub Pages）新聞轉譯：`api.rss2json.com`。
- **部署平台**：GitHub Pages（`/chromecast-tv-dashboard/`）或區域網本機運行。
- **運行指令**：
  - 區域網啟動（Chromecast 推薦，啟動後自動列印本機 LAN IP）：
    ```powershell
    cd chromecast-tv-dashboard
    node server.js
    ```
  - 或雙擊 `啟動電視看板.bat`。
- **環境變數（`.env` Keys）**：
  - `PORT`（選填，整數，預設 `8787`）：指定 `server.js` 監聽連接埠。無其他密鑰需求。

## 3. 目錄結構與關鍵檔案說明
```text
chromecast-tv-dashboard/
├── PROJECT.md         # 本專案交接與架構指引
├── index.html         # 電視看板主頁面結構與設定彈窗 (S)
├── styles.css         # Apple TV 深色玻璃擬態樣式、4 套動態環境光暈主題與跑馬燈動畫
├── config.js          # 預設分區、自訂公告、輪播間隔與跑馬燈速度設定
├── app.js             # 時鐘、HKO 天氣渲染、雙模式新聞抓取（本地 Proxy / rss2json）與快捷鍵控制
├── server.js          # 零依賴 Node.js 靜態檔伺服器 + RTHK RSS 本地代理 (/api/news)
└── 啟動電視看板.bat    # Windows 一鍵啟動 server.js 批次檔
```

## 4. 已完成功能清單 (Current Features)
- **動態日夜與天氣主題背景**（`app.js`、`styles.css`）：依時間與天文台天氣代碼自動切換 `theme-sunny` / `theme-cloudy` / `theme-rain` / `theme-night`。
- **香港標準時間大字時鐘與日期**（`app.js`）：使用 `Intl.DateTimeFormat` 鎖定 `Asia/Hong_Kong` 時區每秒更新。
- **香港天文台即時天氣與 5 日預報**（`app.js`）：支援自選全港自動氣象站分區、自動顯示生效中之天氣警告標籤、每 10 分鐘自動更新。
- **RTHK 三分類即時新聞輪播**（`app.js`、`server.js`）：自動輪播焦點頭條（含進度條動畫）與切換 `港聞` / `國際` / `財經`，點擊列表行可即時切換。
- **無縫快訊跑馬燈**（`app.js`、`styles.css`）：整合自訂公告與即時新聞標題，可調滾動速度（20–180 秒）。
- **設定面板與鍵盤控制**（`index.html`、`app.js`）：支援 `S` 開啟設定、`F` 切換全螢幕、`←/→` 切換新聞分類、`↑/↓` 切換焦點頭條。

## 5. 資料結構與狀態管理 (Data & State)
- **預設設定**：`window.TV_DASHBOARD_CONFIG`（`config.js`）。
- **本機持久化**：`localStorage` Key `hk_tv_dashboard_settings_v1`，結構為：
  `{ district: string, announcements: string[], tickerDurationSec: number, autoRotate: boolean }`
- **執行期狀態**：
  - 前端 `app.js` 單一 `state` 物件（`settings`, `districts`, `weatherData`, `forecastData`, `newsByCat`, `activeCat`, `activeStoryIdx`, `hasLocalApi`）。
  - 後端 `server.js` 記憶體 `newsCache` Map（`cat -> { ts, items }`，`CACHE_TTL_MS = 3 分鐘`）。

## 6. 開發規範與已知限制 (Conventions & Gotchas)
- **設計風格**：深色半透明玻璃卡（`backdrop-filter`）、高對比白字與柔和動態環境光球，專為 16:9 電視遠距觀看設計。
- **雙模式新聞限制（Gotcha）**：
  - 放上 GitHub Pages 等純靜態託管時，`hasLocalApi` 為 `false`，會轉用第三方免費 `api.rss2json.com`；該服務有免費配額限制，若電視長時間 24/7 開啟可能會遇到限流，建議在家用區域網啟動 `server.js` 直連 RTHK RSS。
- **安全與衛生已知限制**：
  - `啟動電視看板.bat` 內含開發機備用 Node 路徑（非通用環境），建議清理改為只依賴系統 `PATH`。
  - `server.js` 具基本目錄遍歷防禦（`path.normalize` + `startsWith(ROOT)`），但僅應於受信任家用區域網使用，切勿直接對外網暴露。
  - 目前**尚未建立自動化單元測試**，亦未在 `index.html` 加入 `<meta name="referrer" content="no-referrer" />`。

## 7. 變更日誌與待辦事項 (Changelog & Roadmap)
- **最新掃描日期**：`2026-12-13`（功能穩定運作中，目前無自動化測試套件）。

### 待開發 / 進行中功能 (TODO)
- [ ] 移除 `啟動電視看板.bat` 內的開發機硬編碼路徑。
- [ ] 於 `index.html` 補上 `<meta name="referrer" content="no-referrer" />`。
- [ ] 為 `parseRss` 與新聞／天氣格式化邏輯補充基本 `node --test` 單元測試。
- [ ] 研究於靜態託管模式下新增第二個備用 RSS 轉譯來源，降低 `rss2json` 限流影響。
