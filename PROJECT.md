# Hin AI Apps Monorepo - 專案交接與架構指引

## 1. 專案概述與核心目標
- **定位**：個人及社區辦公室零額外月費（**HK\$0／月**）工具總庫（GitHub Pages 靜態託管 + Windows 免安裝綠色桌面程式）。
- **目標用戶**：
  - **社區辦公室團隊與街坊**：社區活動資訊看板、活動管理及場地預約系統、辦公室電視專用播放器、香港巴士站實時桌面小工具。
  - **個人日常使用**：香港私人電視資訊看板、透視與消失點練習室 PWA。
- **核心設計原則**：
  1. **零私隱洩漏（Public Repo Hygiene）**：公開儲存庫絕不存放任何真實 Google Sheet ID、Drive 資料夾 ID、Apps Script `/exec` 網址、公開 CSV 連結、Team PIN 或個人電郵。
  2. **零街坊 PII**：任何 AI 工具與 Apps Script 絕不接觸 Google Forms 街坊個人資料。
  3. **辦公室與私人工具隔離**：辦公室後台只導向專屬 `office-event-board/portal.html`，絕不連結回本 Monorepo 根頁 `index.html`。

## 2. 技術棧與環境配置 (Tech Stack)
- **託管與部署平台**：GitHub Pages（`main` 分支根目錄自動部署，網址 `https://melgo24.github.io/hin-ai-apps/`，含 `.nojekyll` 停用 Jekyll 處理）。
- **子專案技術棧一覽**：
  - `office-event-board/`：純 HTML5 / CSS3 / Vanilla ES6 JS + HKO / KMB / MTR 官方開放 API + Google Sheet Published CSV
  - `office-event-board/booking/`：純 HTML5 / CSS3 / Vanilla ES6 JS + Google Apps Script (`Code.gs`) + Google Sheets / DriveApp
  - `chromecast-tv-dashboard/`：純 HTML5 / CSS3 / Vanilla ES6 JS + 零依賴 Node.js 區域網代理 (`server.js`)
  - `perspective-lab/`：React 18 + TypeScript 5 + Vite 6 + Lucide Icons + HTML5 Canvas + PWA
  - `tsing-fat-bus-widget/` & `tsing-fat-tv-player/`：Windows PowerShell 5.1 + 原生 .NET WPF / Win32 P/Invoke + VBScript 靜默啟動器
  - `office-photo-booth/`：Node.js 22+ / TypeScript / Express / Sharp + Windows PowerShell 列印與防火牆腳本（另附即解即用 Windows x64 ZIP 與 `docs/手機拍攝操作卡.md`）
  - `community-job-board/`：Google Colab Python 3.10（`playwright`、`beautifulsoup4`、`openpyxl`、`pymupdf`）＋ Google Drive 掛載（三板原頁列印與家庭入息初篩）
- **常用運行、建置與測試指令**：
  - 活動看板及預約系統單元測試（29 項）：
    ```powershell
    node --test office-event-board/tests/*.mjs
    ```
  - Windows 巴士桌面小工具單元測試（40 項）：
    ```powershell
    powershell -NoProfile -ExecutionPolicy Bypass -File tsing-fat-bus-widget/tests/BusEtaLogic.Tests.ps1
    ```
  - Windows 電視看板播放器單元測試（34 項）：
    ```powershell
    powershell -NoProfile -ExecutionPolicy Bypass -File tsing-fat-tv-player/tests/TvPlayerLogic.Tests.ps1
    ```
  - 透視練習室開發與 GitHub Pages 建置：
    ```powershell
    cd perspective-lab
    npm run dev
    npx vite build --base=./ --outDir=web
    ```
  - 香港私人電視台本機區域網啟動（選配）：
    ```powershell
    cd chromecast-tv-dashboard
    node server.js
    ```
- **環境變數（`.env` Keys）**：
  - 本 Monorepo **無需 `.env` 檔案或付費 API 金鑰**。
  - 唯一可選環境變數：`PORT`（僅用於 `chromecast-tv-dashboard/server.js`，預設 `8787`）。

## 3. 目錄結構與關鍵檔案說明
```text
hin-ai-apps/
├── PROJECT.md                    # 本 Monorepo 交接總覽與各 App 導航索引
├── README.md                     # 儲存庫簡介（較舊，以各目錄 PROJECT.md 為準）
├── index.html                    # 個人總庫導航入口頁（包含所有辦公室及私人 App）
├── .nojekyll                     # 停用 GitHub Pages Jekyll，確保所有靜態資源正常載入
├── .gitignore                    # 排除 node_modules、dist、本機設定檔與暫存檔
├── Push_To_GitHub.bat            # 舊版一次性 GitHub 登入推送批次檔（含本機路徑技術債）
├── community-job-board/
│   ├── PROJECT.md                # 【獨立指引】社區街坊招聘廣告工具（三板原頁版）
│   └── 社區街坊招聘廣告工具_Colab版.ipynb  # Google Colab 招聘廣告自動化工具（三板原頁 PDF、家庭入息初篩、Excel 搣走總表）
├── office-event-board/
│   ├── PROJECT.md                # 【獨立指引】社區活動資訊看板
│   └── booking/
│       └── PROJECT.md            # 【獨立指引】活動管理及場地預約系統（職員後台）
├── chromecast-tv-dashboard/
│   └── PROJECT.md                # 【獨立指引】香港私人電視資訊看板
├── perspective-lab/
│   └── PROJECT.md                # 【獨立指引】透視與消失點練習室 PWA
├── tsing-fat-bus-widget/
│   └── PROJECT.md                # 【獨立指引】香港巴士站實時 Windows 桌面小工具
├── tsing-fat-tv-player/
│   └── PROJECT.md                # 【獨立指引】辦公室電視看板專用播放器
└── office-photo-booth/
    ├── README.md                 # Office Photo Booth 完整使用與開發說明
    ├── docs/手機拍攝操作卡.md      # 同事手機拍攝、憑證安裝及一人操作列印速查卡
    └── office-photo-booth-mobile-print-win-x64.zip  # Windows x64 免編譯即用發佈包
```

## 4. 已完成功能清單 (Current Features)
| 獨立專案 | 獨立交接文件 | 線上入口 / 執行方式 | 自動化測試 |
|---|---|---|---|
| **社區活動資訊看板** | [office-event-board/PROJECT.md](./office-event-board/PROJECT.md) | `/office-event-board/`（唯讀電視／公眾版）及 `/office-event-board/portal.html` | 11 項 PASS |
| **活動管理及場地預約系統** | [office-event-board/booking/PROJECT.md](./office-event-board/booking/PROJECT.md) | `/office-event-board/booking/`（Team PIN 保護職員後台） | 18 項 PASS |
| **香港私人電視資訊看板** | [chromecast-tv-dashboard/PROJECT.md](./chromecast-tv-dashboard/PROJECT.md) | `/chromecast-tv-dashboard/` 或本機 `node server.js` | 尚未建立 |
| **透視與消失點練習室** | [perspective-lab/PROJECT.md](./perspective-lab/PROJECT.md) | `/perspective-lab/web/` | 尚未建立 |
| **香港巴士站實時桌面小工具** | [tsing-fat-bus-widget/PROJECT.md](./tsing-fat-bus-widget/PROJECT.md) | Windows 雙擊 `啟動巴士小工具.vbs`（支援搜尋全港九巴／龍運站並顯示全部路線） | 40 項 PASS |
| **辦公室電視看板專用播放器** | [tsing-fat-tv-player/PROJECT.md](./tsing-fat-tv-player/PROJECT.md) | `/tsing-fat-tv-player/TsingFatTvPlayer.zip`（Windows 雙擊 `.vbs`） | 34 項 PASS |
| **社區街坊招聘廣告工具（三板原頁版）** | [community-job-board/PROJECT.md](./community-job-board/PROJECT.md) | Google Colab 執行（支援自動搜尋＋匯入／本機 HTML 匯入／Demo） | 內置 Demo 模式（無獨立單元測試） |
| **Office Photo Booth（手機拍攝及列印版）** | [office-photo-booth/README.md](./office-photo-booth/README.md) 及 [手機拍攝操作卡](./office-photo-booth/docs/手機拍攝操作卡.md) | `/office-photo-booth/office-photo-booth-mobile-print-win-x64.zip`（Windows 雙擊 `啟動PhotoBooth.bat`） | 內附 `tests/` 單元與 Playwright 測試 |

## 5. 資料結構與狀態管理 (Data & State)
- **無集中式伺服器資料庫**：各專案完全解耦運作：
  - 辦公室活動系統以用戶私有 Google Sheet（`看板公開表` / `活動室預約` / `設定`）為雲端資料源，前端僅用瀏覽器 `localStorage`（非敏感設定）與 `sessionStorage`（臨時 Team PIN）。
  - 私人電視台僅使用 `localStorage` 與本機記憶體 RSS 快取。
  - 透視練習室為純前端記憶體狀態（React `useState` / `useRef`）。
  - 兩個 Windows 桌面程式將設定儲存於本機 JSON（`settings.json` 或 `%LOCALAPPDATA%\TsingFatTvPlayer\config.json`）。
  - Colab 招聘廣告工具將紀錄總表存於 Google Drive `MyDrive/社區招聘廣告/招聘廣告紀錄總表.xlsx`。

## 6. 開發規範與已知限制 (Conventions & Gotchas)
- **介面語言與命名**：所有面向用戶之 UI 文案及註釋以香港繁體中文為主；公開專案不得出現真實 Google ID、電郵、密碼或本機 Windows 絕對路徑。
- **Windows 腳本編碼鐵律**：所有含中文的 PowerShell 5.1 `.ps1` 檔**必須使用 UTF-8 with BOM**；所有 `.vbs` 啟動器**必須為純 ASCII**，否則在繁體中文 Windows 上會出現亂碼或無法啟動。
- **GitHub Pages 靜態部署限制**：
  - 不可依賴 Netlify Functions 或 Node 後端（已全面轉用 GitHub Pages）。
  - `perspective-lab` 必須使用相對路徑 `--base=./ --outDir=web` 建置，否則在 `/hin-ai-apps/perspective-lab/web/` 子路徑下資源會 404。
- **已知技術債**：
  - `Push_To_GitHub.bat` 及 `chromecast-tv-dashboard/啟動電視看板.bat` 含開發機硬編碼路徑，後續應清理。
  - `README.md` 尚未同步最新測試總數（104 項）及 `tsing-fat-tv-player/` 條目。

## 7. 變更日誌與待辦事項 (Changelog & Roadmap)
- **最後更新日期**：`2026-12-27`（`office-event-board` 升級至 `v14`，加入香港官方公眾假期支援）。
- **v14 更新摘要（2026-12-27）**：
  - `office-event-board/` 與 `office-event-board/booking/`：新增共用模組 `hk-holidays.js`（內置香港政府 1823 官方 2025–2027 年 51 日中英對照公眾假期）及 `tests/hk-holidays.test.mjs`。預約系統週曆、月曆（含本月假期摘要與單日橫幅）、清單及新增預約撞期提示全面標示香港公眾假期；活動看板時鐘日期及九日天氣預報同步高亮公眾假期。純前端更新，無需重新部署 Apps Script。
- **v11 近期重要里程碑（2026-12-14）**：
  - `office-event-board/booking/`：API 連線版改名「發發發・內部活動管理及場地預約系統」、移除「系統入口」並於未解鎖前隱藏「活動看板」；公開示範模式假名化；月曆 2 行換行防溢出；週曆／月曆「今日」高對比橙色標示；系列活動一次過整組編輯（`updateGroup`）；新增「💬 意見收集箱」（留名存至 Google Sheet）及「📢 看板狀態」即時控制。
  - `office-event-board/`：加入密碼保護閘門（支援電視記住密碼，解鎖後顯示內部看板標題與實時巴士）；示範模式假名化；天氣與 3×3 九日預報移至左欄巴士站下；頂部新增大字「中心即時狀態欄」；預設 20 秒輪播及同步、加大字體／QR Code 與三檔大小切換。
- **過往里程碑（2026-12-13）**：完成全庫私隱安全強化（零 `FormApp`/PII、Team PIN 全鎖定讀寫與設定面板、辦公室專屬入口隔離）、活動看板 QR Code 下方可點擊按鈕、自動同步看板公開 CSV 連結至全體同事、Windows 電視看板專用播放器（DPI 修正版），以及 Google Colab 招聘廣告壁報自動生成工具。

### 待開發 / 進行中功能 (TODO)
- [ ] 從公開儲存庫移除 `Push_To_GitHub.bat`，並清理 `chromecast-tv-dashboard/啟動電視看板.bat` 內之本機絕對路徑。
- [x] 完成並合併職員後台「💬 意見收集箱」功能（已於 `v11` 完成）。
- [ ] 更新 `README.md` 以同步全部應用程式與最新測試指令。
- [ ] 修正 `perspective-lab` 的 PWA `manifest.json` 子路徑與 `sw.js` 離線快取實作。
- [ ] 建議日後在 Colab 更新 `community-job-board/社區街坊招聘廣告工具_Colab版.ipynb` 後，推送前先執行「清除所有輸出」再儲存至公開儲存庫。
