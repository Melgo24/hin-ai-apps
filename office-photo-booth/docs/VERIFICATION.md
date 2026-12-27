# V0.1 驗證紀錄

## Windows 啟動修正（2026-12-11）

使用者截圖顯示兩個入口均找不到 Node.js；另有一行被截斷為 `ode.exe` 的 CMD 錯誤。這可確認啟動停在 runtime 偵測階段，但不能僅憑截圖區分「未安裝」與「舊 PATH 未更新」，亦不能在 Linux 重現原機 CMD 的截斷原因。

修正內容：兩個 `.bat` 改為 ASCII／CRLF 入口；中文訊息與啟動流程移至 UTF-8 BOM PowerShell 檔。準備與啟動共用 Node.js 偵測，搜尋 portable runtime、PATH、Program Files 及本機使用者安裝位置，實際執行候選 runtime 驗證版本至少 22 及 x64。npm 以找到的同一 Node 執行 `npm-cli.js`，並為該程序補上 Node 所在路徑，避免 npm 腳本仍依賴舊 PATH。

本次重新執行：

- `npm test`：**17／17 通過，0 略過**（含原有 14 項及新增 3 項啟動測試）。
- `npm run build`：通過。
- 新增啟動測試先驗證失敗，再實作：檢查 CMD 檔可跨字碼頁安全讀取；實際執行 runtime 搜尋、沒有 PATH、含空格路徑、portable 優先、同 Node 執行 npm CLI，以及缺少 Node 的中文安裝指引及結束碼。

PowerShell 執行測試在 Linux x64 的 PowerShell **7.7.1** 進行，以 `BOOTH_POWERSHELL` 指定暫存安裝。沒有執行 Windows CMD、Windows PowerShell 5.1、Edge 開窗或 USB 列印；這些仍需原機重試。原有瀏覽器流程沒有變更，本次沒有重跑瀏覽器測試；下方 V0.1 的三次瀏覽器結果為先前交付紀錄。

## 已實際執行

| 項目 | 結果 |
| --- | --- |
| `npm run build` | 通過，TypeScript 嚴格模式編譯，HTML/CSS/圖示複製到本機 dist |
| `npm test` | **14／14 通過**，0 失敗、0 略過 |
| `npm run test:e2e -- --repeat-each=3` | **3／3 通過**，同一完整工作流程連續執行三次 |
| 畫面檢視 | 已讀取生成的 `v0.1-workstation.png`，確認工作台及列印紀錄正常呈現 |

環境：Linux x64、Node.js v24.22.3、Sharp 0.34.5、libvips 8.17.3、Chromium 156.0.8078.79。測試皆用生成的假相片及透明 PNG；伺服器與瀏覽器測試資料放在獨立暫存資料夾。正式 `data/` 沒有測試街坊相片。

核心測試涵蓋裁切像素與位置、直橫 300 DPI 輸出、PNG alpha／尺寸、EXIF 方向與原 metadata 清除、Manifest 多 slot 座標與驗證、並行原子寫入、單張列印序列、列印快照、故障暫停與人工恢復、斷電後不自動重印、Mock 收據、HTTP 成功與錯誤流程。測試輸出的 `paper out` 是刻意注入的故障案例，該項測試已通過。

瀏覽器測試實際建立雙框活動、匯入 4:3 相片、拖曳與縮放、切換安全線、預覽橫向成品、直向無框列印、列印校準圖、關閉設定及重新載入檢查持久紀錄。攔截並禁止所有非本機請求，確認外部請求及前端未捕捉錯誤皆為零；1440 px 工作台截圖及 1280×800 無水平溢出檢查通過。

最後驗證修正了 SSE 更新合併問題：若通知在快照請求途中到達，會再讀取最新快照，不會忽略最後一次更新而停留於「處理中」。修正後三次完整瀏覽器流程均通過。

## 未能在此環境驗證

本 Cloud 是 Linux，沒有 Windows、PowerShell 5.1、Canon 驅動或 CP1300。**Windows .bat／PowerShell 實際執行及物理列印尚未驗收**，不能把 Mock 通過當作實機通過。出血、橫直紙向、靜默送印、50 秒節奏、缺紙及降溫行為須按 [Windows 實機清單](ACCEPTANCE-V0.1.md) 進行。

V0.1 不包含 V0.2–V1.0 的功能；待用戶確認本階段後才繼續。
