# 香港巴士站實時時間 Windows 桌面小工具 (HK Bus Stop Widget) - 專案交接與架構指引

## 1. 專案概述與核心目標
- **用途**：專為 Windows 10 / 11 電腦設計的**免安裝、不佔工作列原生桌面浮動巴士實時班次小工具**（HK\$0／月）。
- **目標用戶**：一般辦公室同事或香港通勤用戶（放工或出門前一眼睇晒指定巴士站**所有路線**的實時到站時間）。
- **核心業務邏輯**：
  - 透過九巴／龍運官方開放數據 API，自動抓取所選車站**全部途經路線**的實時班次，按「路線＋方向＋目的地」自動分組去重，同時顯示**剩餘分鐘＋實際到達鐘數 (`HH:mm`)**。
  - 有即將到達班次的路線自動排在上方（按自然路線號碼排序），暫無班次／繁忙時段限定路線排在下方，亦可一鍵勾選「只顯示現有班次路線」。
  - 內置**全港九巴／龍運車站搜尋器**（支援中英文關鍵字搜尋與本機 7 日快取 `stops-cache.json`），點選即切換並加入頂部常用車站分頁。

## 2. 技術棧與環境配置 (Tech Stack)
- **開發語言與 UI**：Windows 內置 PowerShell `5.1` + 原生 .NET WPF（XAML）+ WinForms 系統匣（System Tray）+ P/Invoke `user32.dll` (`DestroyIcon`)。
- **啟動與捷徑**：純 ASCII VBScript 無黑窗靜默啟動器（`啟動巴士小工具.vbs`、`建立桌面捷徑.vbs`）。
- **第三方開放 API**：
  - 全港九巴／龍運車站清單：`https://data.etabus.gov.hk/v1/transport/kmb/stop`（首次搜尋時載入並本機快取 7 日）
  - 單站全部路線實時到站：`https://data.etabus.gov.hk/v1/transport/kmb/stop-eta/{stopId}`
- **運行與測試指令**：
  - 啟動小工具：雙擊 `啟動巴士小工具.vbs`（或執行 `powershell.exe -NoProfile -STA -ExecutionPolicy Bypass -WindowStyle Hidden -File BusWidget.ps1`）。
  - 建立桌面捷徑：雙擊 `建立桌面捷徑.vbs`。
  - 執行自動化單元測試：
    ```powershell
    powershell -NoProfile -ExecutionPolicy Bypass -File tsing-fat-bus-widget/tests/BusEtaLogic.Tests.ps1
    ```
- **環境變數（`.env` Keys）**：零第三方依賴，**無需 `.env` 或任何 API 金鑰**。

## 3. 目錄結構與關鍵檔案說明
```text
tsing-fat-bus-widget/
├── PROJECT.md                  # 本專案交接與架構指引
├── BusEtaLogic.ps1             # 核心純邏輯（全站自動路線分組、自然排序、全港車站搜尋與快取、設定讀寫）
├── BusWidget.ps1               # 原生 WPF 浮動卡片介面、車站搜尋面板、動態分頁列、捲動列表、系統匣與開機自啟
├── InstallShortcut.ps1         # 桌面捷徑建立腳本
├── 啟動巴士小工具.vbs          # 靜默無黑窗啟動器（純 ASCII）
├── 建立桌面捷徑.vbs            # 一鍵建立桌面圖示啟動器（純 ASCII）
├── bus.ico                     # 自訂巴士圖示檔
├── 使用說明.txt                # 終端用戶安裝與操作指引
└── tests/
    └── BusEtaLogic.Tests.ps1   # 自動化單元測試（動態路線分組去重、搜尋消歧、設定兼容、XAML 載入驗證）
```

## 4. 已完成功能清單 (Current Features)
- **全站所有路線自動顯示**（`Get-KmbStopAllRoutesEta`）：毋須手動輸入路線號碼，選好巴士站即自動列出該站全部九巴／龍運路線及頭 3 班到站時間。
- **全港車站搜尋與常用分頁管理**：內置可摺疊搜尋面板（`🔍`），支援中英文站名搜尋、同站名對面線／月台尾碼區分、新增及移除常用車站分頁。
- **捲動路線卡片與「只顯示有班次」篩選**：多路線大站自動啟用 `ScrollViewer`（上限 420px），避免視窗撐出螢幕。
- **深色／淺色主題、置頂顯示、位置記憶防出界、系統匣控制與開機自啟**。

## 5. 資料結構與狀態管理 (Data & State)
- **本機設定持久化（`settings.json`，已納入 `.gitignore`）**：儲存 `ActiveStopId`、`SavedStops[]`（`StopId`/`Name`/`Label`）、`HideNoService`、`Theme`、`Topmost`、`Left`、`Top`；向後兼容舊版 `settings.json`。
- **本機車站快取（`stops-cache.json`，已納入 `.gitignore`）**：快取九巴全港車站清單 7 日，避免頻繁請求觸發 CDN 限流。

## 6. 開發規範與已知限制 (Conventions & Gotchas)
- **檔案編碼鐵律（CRITICAL）**：
  1. 任何含繁體中文的 `.ps1` **必須以 UTF-8 with BOM 儲存**，否則 PowerShell 5.1 會誤當系統 ANSI 解析而出現亂碼或語法錯誤。
  2. 所有 `.vbs` 檔**必須為純 ASCII 字符**。
- **GDI 資源釋放**：刷新系統匣圖示時透過 `NativeIconHelper::DestroyIcon` 釋放舊 HICON Handle，防止 GDI 句柄洩漏。

## 7. 變更日誌 (Changelog)
- **v2.0（2026-12-15）**：全面升級為全港九巴／龍運通用版，改為自動列出所選車站所有路線，新增內置車站搜尋器、多站收藏分頁管理、本機車站清單快取及捲動列表；移除特定地點名稱。
