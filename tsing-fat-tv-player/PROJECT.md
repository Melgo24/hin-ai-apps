# 青發街電視看板專用播放器 (Tsing Fat TV Player) - 專案交接與架構指引

## 1. 專案概述與核心目標
- **用途**：專為辦公室「雙螢幕延伸投影／點對點無線 HDMI 遠距離電視」設計的**免安裝 Windows 10 / 11 專用播放器**（HK\$0／月）。
- **目標用戶**：需要將活動資訊看板長期鎖定喺遠處第 2 個螢幕（電視），同時主螢幕照常日常辦公的職員。
- **核心業務邏輯**：
  - 以**完全隔離的 Chromium Kiosk 設定檔**（Edge 或 Chrome `--user-data-dir` + `--kiosk --app`）鎖定第 2 個螢幕全螢幕置頂播放活動看板，主螢幕日常開啟 Chrome／Word／Excel 絕不會誤跳或遮擋電視。
  - 運行期間透過 Win32 `SetThreadExecutionState` 通知系統**強制保持螢幕長亮不休眠**（免 Admin 權限改電源設定）；關閉時自動恢復省電。
  - 主螢幕角落提供迷你控制台，每 4 秒實時擷取第 2 個螢幕真實畫面縮圖，支援一鍵重新整理、一鍵歸位第 2 Mon、暫停／啟動及內嵌修改看板網址。

## 2. 技術棧與環境配置 (Tech Stack)
- **開發語言與 UI**：Windows 內置 PowerShell `5.1` + 原生 .NET WPF（XAML）+ `System.Drawing` (`CopyFromScreen`) + WinForms Screen API + Win32 P/Invoke（`kernel32.dll` `SetThreadExecutionState`、`user32.dll` `EnumWindows` / `SetWindowPos` / `ShowWindow`）。
- **瀏覽器渲染引擎**：本機已安裝之 Microsoft Edge (`msedge.exe`) 或 Google Chrome (`chrome.exe`)，以獨立設定檔啟動。
- **打包與發布**：預打包免安裝綠色版 `TsingFatTvPlayer.zip` 直接託管於 GitHub Pages（`/tsing-fat-tv-player/TsingFatTvPlayer.zip`）。
- **運行與測試指令**：
  - 同事啟動：解壓後雙擊 `啟動電視看板播放器.vbs`（建立桌面圖示則雙擊 `建立桌面捷徑.vbs`）。
  - 單螢幕開發測試模式（允許強制喺主螢幕測試播放）：
    ```powershell
    powershell.exe -NoProfile -STA -ExecutionPolicy Bypass -File tsing-fat-tv-player/TvPlayer.ps1 -AllowSingleScreenTest
    ```
  - 執行 34 項自動化單元測試：
    ```powershell
    powershell -NoProfile -ExecutionPolicy Bypass -File tsing-fat-tv-player/tests/TvPlayerLogic.Tests.ps1
    ```
- **環境變數（`.env` Keys）**：無；所有使用者網址只存放於本機 `%LOCALAPPDATA%\TsingFatTvPlayer\config.json`。

## 3. 目錄結構與關鍵檔案說明
```text
tsing-fat-tv-player/
├── PROJECT.md                  # 本專案交接與架構指引
├── TvPlayerLogic.ps1           # 核心純邏輯（URL 驗證、CSV 自動包裹 ?sheet=、雙螢幕挑選、DIP 邊界夾緊、狀態格式化）
├── TvPlayer.ps1                # WPF 主控制台、4 秒 Watchdog、螢幕即時縮圖擷取、隔離 Kiosk 進程管理與內嵌設定面板
├── InstallShortcut.ps1         # 桌面捷徑建立腳本
├── 啟動電視看板播放器.vbs      # 靜默無黑窗啟動器（純 ASCII）
├── 建立桌面捷徑.vbs            # 一鍵建立桌面圖示啟動器（純 ASCII）
├── tv.ico                      # 自訂青綠色電視圖示檔
├── 使用說明.txt                # 同事 3 步安裝與控制台按鈕說明
├── TsingFatTvPlayer.zip        # 已封裝好嘅辦公室直接下載版（需隨程式修改同步重建）
└── tests/
    └── TvPlayerLogic.Tests.ps1 # 34 項單元測試（URL 防注入、負座標副螢幕偵測、150% DPI 夾緊、設定讀寫）
```

## 4. 已完成功能清單 (Current Features)
- **自動辨識第 2 個螢幕並保護主螢幕**（`TvPlayerLogic.ps1`、`TvPlayer.ps1`）：自動模式只選取非主螢幕（支援負座標左側螢幕）；未插好副螢幕時進入待機提示，**絕不劫持佔用主螢幕**（僅當傳入 `-AllowSingleScreenTest` 時除外）。
- **隔離進程＋防搶焦點鎖位**（`TvPlayer.ps1`）：以 `%LOCALAPPDATA%\TsingFatTvPlayer\KioskProfile` 啟動獨立 Edge/Chrome Kiosk，並以 `SWP_NOACTIVATE` + `HWND_TOPMOST` 置頂鎖於第 2 個螢幕。
- **Win32 防熄 Mon 引擎**（`TvPlayer.ps1`）：`ES_CONTINUOUS | ES_DISPLAY_REQUIRED | ES_SYSTEM_REQUIRED` 強制長亮，結束時重置 `ES_CONTINUOUS`。
- **DPI 安全主控台與實時縮圖監控**（`TvPlayer.ps1`）：統一使用 `[System.Windows.SystemParameters]::WorkArea`（WPF DIP 邏輯座標），每 4 秒 `CopyFromScreen` 縮放繪製預覽縮圖，支援展開／收起預覽及縮至工作列。
- **內嵌式無彈窗設定面板**（`TvPlayer.ps1`）：首次執行若仍為預設示範網址會自動展開；支援一鍵 **`📋 貼上剪貼簿`**，貼入 Google Sheet `看板公開表` CSV 時自動組裝為 `...?sheet=<encoded>`。
- **舊實例自動接管**（`TvPlayer.ps1`）：雙擊啟動時自動結束殘留的舊 `TvPlayer.ps1` 進程並透過 Mutex（`Local\TsingFatTvDashboardPlayer_v2`）避免雙開衝突。

## 5. 資料結構與狀態管理 (Data & State)
- **本機設定檔（`%LOCALAPPDATA%\TsingFatTvPlayer\config.json`，永不寫入程式資料夾）**：
  `{ boardUrl, preferredScreenIndex, keepAwake, panelTopmost, autoStartPlayback, panelLeft, panelTop, previewExpanded }`
- **隔離瀏覽器資料夾**：`%LOCALAPPDATA%\TsingFatTvPlayer\KioskProfile`
- **啟動錯誤日誌**：`%LOCALAPPDATA%\TsingFatTvPlayer\last_error.log`

## 6. 開發規範與已知限制 (Conventions & Gotchas)
- **DPI 座標系鐵律（CRITICAL）**：WPF `$window.Left` / `Top` 與 `Clamp-WindowToBounds` 的工作區邊界**必須使用 WPF DIP（`[System.Windows.SystemParameters]::WorkArea`）**，嚴禁混入 WinForms `Screen.PrimaryScreen.WorkingArea`（實體像素），否則在 125% / 150% 縮放筆電上主控台會飛出螢幕外！
- **腳本編碼規範**：所有 `.ps1` 檔**必須是 UTF-8 with BOM**；所有 `.vbs` 檔**必須為純 ASCII**。
- **打包同步規範（Gotcha）**：每次修改 `TvPlayer.ps1`、`TvPlayerLogic.ps1` 等執行檔後，**必須重新打包 `TsingFatTvPlayer.zip` 並一同提交**，否則同事從 GitHub Pages 下載的 `.zip` 仍會是舊版本。
- **私隱與資源清理**：
  - 絕不可將含真實 Google Sheet 參數的 `config.json` 打包進 `TsingFatTvPlayer.zip` 或儲存庫。
  - `Capture-ScreenThumbnail` 必須在 `finally` 區塊完整 `Dispose()` 所有 GDI `Bitmap`、`Graphics` 與 `MemoryStream`，防止每 4 秒截圖造成記憶體洩漏。
- **物理限制**：此程式能防止電腦及 Windows 休眠熄 Mon，但若**電視機本身**開啟了「無訊號／閒置自動關機 (Eco Timer)」或**無線 HDMI 接收器**供電不足斷訊，仍需於電視機設定關閉節能關機並使用獨立 5V/2A 火牛供電。

## 7. 變更日誌與待辦事項 (Changelog & Roadmap)
- **最新掃描日期**：`2026-12-13`（對應 commit `e1fd70c`；`TvPlayerLogic.Tests.ps1` **34 / 34 全部 PASS**；`.zip` 已同步發布）。

### 待開發 / 進行中功能 (TODO)
- [ ] 在主控台加入螢幕下拉選擇器（當連接多於 2 個螢幕時可手動指定 Mon 2 或 Mon 3）。
- [ ] 加入一鍵「開啟第 2 Mon 音量／全螢幕狀態檢查」或自動化打包腳本防忘記更新 `.zip`。
