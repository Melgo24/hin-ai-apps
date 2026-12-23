# Hin AI Apps & Tools（零成本工具總庫）

本儲存庫收錄所有透過 AI 協作建立、**HK$0／月**運作的社區辦公室及個人實用工具（不含任何私人試算表連結、密碼或個人資料）。

## 收錄專案一覽

| 專案資料夾 | 用途 | 技術架構 | GitHub Pages 路徑 |
|---|---|---|---|
| `office-event-board/` | 社區活動資訊看板（長者友善電視顯示） | 純前端 HTML/CSS/JS + HKO / KMB / MTR 官方 API + Google Sheet CSV | `/office-event-board/` |
| `office-event-board/booking/` | 活動室預約及看板一體化系統 | 純前端 HTML/CSS/JS + Google Apps Script (`Code.gs`) | `/office-event-board/booking/` |
| `chromecast-tv-dashboard/` | 香港私人電視資訊台（天氣 + RTHK 新聞） | 純前端 HTML/CSS/JS + HKO / RTHK RSS | `/chromecast-tv-dashboard/` |
| `perspective-lab/` | 透視與消失點練習室（PWA 繪畫工具） | Vite + React + TypeScript + HTML5 Canvas | `/perspective-lab/web/` |
| `tsing-fat-bus-widget/` | 香港巴士站實時 Windows 10/11 桌面小工具（全港九巴／龍運自動顯示該站所有路線） | Windows PowerShell 5.1 + 原生 WPF（免安裝綠色版） | 本機執行（見 `使用說明.txt`） |
| `tsing-fat-tv-player/` | 辦公室電視看板專用播放器（Windows 10/11） | Windows PowerShell 5.1 + 原生 WPF（免安裝綠色版） | 本機執行（見 `使用說明.txt`） |
| `office-photo-booth/` | Office Photo Booth 辦公室即影即有工作站（手機拍攝及列印版） | Node.js 22+ TypeScript + Windows 列印腳本 + 本機 HTTP/HTTPS 手機收相 | 本機執行（見 `docs/手機拍攝操作卡.md` 及 `office-photo-booth-mobile-print-win-x64.zip`） |
| `community-job-board/` | 社區街坊招聘廣告工具（三板原頁版，家庭入息初篩及列印） | Google Colab Python 3 + Playwright + BeautifulSoup + PyMuPDF + openpyxl | Google Colab 執行（見 `community-job-board/PROJECT.md`） |
| [`central-1930/`](./central-1930/) | 1930 年代中環畢打街 3D 漫遊、鳥瞰地標及原相對照 | Three.js + WebGL 2 + esbuild | [進入街景](https://melgo24.github.io/hin-ai-apps/central-1930/) |

## 測試指令
- 活動看板及預約系統單元測試（29 項）：`node --test office-event-board/tests/*.mjs`
- Windows 巴士小工具單元測試（40 項）：`powershell -NoProfile -ExecutionPolicy Bypass -File tsing-fat-bus-widget/tests/BusEtaLogic.Tests.ps1`
- Windows 電視看板播放器單元測試（34 項）：`powershell -NoProfile -ExecutionPolicy Bypass -File tsing-fat-tv-player/tests/TvPlayerLogic.Tests.ps1`
- 畢打街 3D 漫遊測試可在 `central-1930/` 執行 `npm ci` 及 `npm test`。
