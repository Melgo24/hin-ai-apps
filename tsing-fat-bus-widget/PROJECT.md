# 青發街巴士時間 Windows 桌面小工具 (Tsing Fat Bus Widget) - 專案交接與架構指引

## 1. 專案概述與核心目標
- **用途**：專為社區辦公室 Windows 10 / 11 電腦設計的**免安裝、不佔工作列原生桌面浮動巴士實時班次小工具**（HK\$0／月）。
- **目標用戶**：社區辦公室當值及外勤同事（出門搭車或放工前一眼睇晒樓下到站時間）。
- **核心業務邏輯**：
  - 每 30 秒非同步向九巴及港鐵巴士官方 API 抓取實時班次，同時顯示**剩餘分鐘＋實際開車鐘數 (`HH:mm`)**。
  - **主分頁（青發街簡約公屋巴士站）**：精準追蹤 5 條線——九巴 `253`（循環線僅取去程 `ExpectedSeq=1` 發車，避免混入返程抵站班次）、`52P`、`261X`，以及港鐵巴士 `K51` 雙向（`K51-D055` 往富泰、`K51-U205` 往大欖）。
  - **鄰近分頁（青山公路・愛琴灣，步 3 分）**：九巴 `52X`、`53`、`61M`、`252`。

## 2. 技術棧與環境配置 (Tech Stack)
- **開發語言與 UI**：Windows 內置 PowerShell `5.1` + 原生 .NET WPF（XAML）+ WinForms 系統匣（System Tray）+ P/Invoke `user32.dll` (`DestroyIcon`)。
- **啟動與捷徑**：純 ASCII VBScript 無黑窗靜默啟動器（`啟動巴士小工具.vbs`、`建立桌面捷徑.vbs`）。
- **第三方開放 API**：
  - 九巴實時到站：`https://data.etabus.gov.hk/v1/transport/kmb/stop-eta/{stopId}`
  - 港鐵巴士實時班次：`https://rt.data.gov.hk/v1/transport/batch/mtr/bus/schedule`
- **運行與測試指令**：
  - 啟動小工具：雙擊 `啟動巴士小工具.vbs`（或執行 `powershell.exe -NoProfile -STA -ExecutionPolicy Bypass -WindowStyle Hidden -File BusWidget.ps1`）。
  - 建立桌面捷徑：雙擊 `建立桌面捷徑.vbs`。
  - 執行 43 項自動化單元測試：
    ```powershell
    powershell -NoProfile -ExecutionPolicy Bypass -File tsing-fat-bus-widget/tests/BusEtaLogic.Tests.ps1
    ```
- **環境變數（`.env` Keys）**：零第三方依賴，**無需 `.env` 或任何 API 金鑰**。

## 3. 目錄結構與關鍵檔案說明
```text
tsing-fat-bus-widget/
├── PROJECT.md                  # 本專案交接與架構指引
├── BusEtaLogic.ps1             # 核心純邏輯（站位設定、HK 時區轉換、KMB/MTR 解析、ExpectedSeq 去重）
├── BusWidget.ps1               # 原生 WPF 浮動卡片介面、系統匣選單、主題切換、螢幕邊界夾緊與開機自啟
├── InstallShortcut.ps1         # 桌面捷徑建立腳本
├── 啟動巴士小工具.vbs          # 靜默無黑窗啟動器（純 ASCII）
├── 建立桌面捷徑.vbs            # 一鍵建立桌面圖示啟動器（純 ASCII）
├── bus.ico                     # 自訂巴士圖示檔
├── 使用說明.txt                # 終端同事安裝與操作指引
└── tests/
    └── BusEtaLogic.Tests.ps1   # 43 項單元測試（KMB seq 過濾、MTR 備註解析、部分失敗合併、設定讀寫）
```

## 4. 已完成功能清單 (Current Features)
- **雙站點分頁切換**（`BusWidget.ps1`、`BusEtaLogic.ps1`）：一鍵切換「青發街總站（5 線）」與「愛琴灣（4 線）」。
- **實時非同步抓取與局部容錯**：單一 API 請求失敗時僅標記失敗路線或保留上次成功數據，不會令整個畫面空白。
- **深色／淺色玻璃風主題切換**：右上角即時切換，並自動調整文字對比色。
- **置頂（Always on Top）與開機自動啟動**：一鍵開關 Windows `Startup` 資料夾 `.lnk` 捷徑。
- **拖曳位置記憶與防出界**：關閉與拖曳時自動夾緊在現有螢幕工作區內並寫入本機 `settings.json`。
- **系統匣控制（System Tray）**：不佔工作列空間，右下角小圖示支援右鍵顯示／隱藏、重新整理與安全結束。

## 5. 資料結構與狀態管理 (Data & State)
- **站位與路線配置（`Get-WidgetRoutesConfig`）**：回傳含 `TerminusKmb`、`TerminusMtrK51`、`NearbyStopId`、`NearbyKmb` 的雜湊表。
- **班次資料物件（`Get-KmbRouteEta` / `Get-MtrK51Eta` 產出）**：
  `{ RouteKey, Operator, Route, Dest, HasEta, FetchFailed, PrimaryText, SecondaryText, Remark, Etas[] }`
- **本機設定持久化（`settings.json`，已納入 `.gitignore`）**：儲存 `ActiveTab`、`Theme`（`Dark`/`Light`）、`Topmost`、`Left`、`Top`。

## 6. 開發規範與已知限制 (Conventions & Gotchas)
- **檔案編碼鐵律（CRITICAL）**：
  1. 任何含繁體中文的 `.ps1`（`BusEtaLogic.ps1`、`BusWidget.ps1`、`InstallShortcut.ps1`、`tests/BusEtaLogic.Tests.ps1`）**必須以 UTF-8 with BOM 儲存**，否則 PowerShell 5.1 會誤當系統 ANSI 解析而導致語法錯誤。
  2. 所有 `.vbs` 檔**必須為純 ASCII 字符**（檔名可用中文，但檔內程式碼與路徑處理一律純 ASCII + 用 `WScript.ScriptFullName` 動態取目錄）。
- **不可更動之路線邏輯**：KMB `253`（`ExpectedSeq = 1`）與 `261X`（`ExpectedSeq = 1`）的 `ExpectedSeq` 過濾不可移除，否則循環線／分段線會混入抵站收車班次。
- **GDI 資源釋放**：刷新系統匣圖示時必須透過 `NativeIconHelper::DestroyIcon` 釋放舊 HICON Handle，防止長時間運行造成 GDI 句柄洩漏。
- **Windows Defender / SmartScreen 提示**：首次喺未安裝機執行本地 `.ps1`/`.vbs` 仍受 PowerShell `-ExecutionPolicy Bypass`（僅限該進程，不改系統權限）啟動。

## 7. 變更日誌與待辦事項 (Changelog & Roadmap)
- **最新掃描日期**：`2026-12-13`（`BusEtaLogic.Tests.ps1` **43 / 43 全部 PASS**；已打包壓縮檔供 Google Drive 分發）。

### 待開發 / 進行中功能 (TODO)
- [ ] 在 GitHub Pages 目錄內提供一鍵直接下載的 `.zip` 壓縮包（目前僅放了散裝檔案，`.zip` 暫只存在 Google Drive）。
- [ ] 若未來九巴／港鐵更新青發街站位 Stop ID，只需修改 `BusEtaLogic.ps1` 的 `Get-WidgetRoutesConfig` 並補測即可。
