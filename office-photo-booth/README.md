# Office Photo Booth · V0.2 手機拍攝版

為 Windows 10/11 及 Canon SELPHY CP1300 而設的全離線活動印相工作站。介面使用香港繁體中文；純工作人員操作。

本版完成本機核心印相流程：活動與橫直 Canva PNG → 匯入相片 → 拖曳／縮放裁切 → Layout Manifest 合成 → Mock Printer 或 PowerShell/.NET USB 靜默列印。預設為 **Mock Printer，不會出紙**。

可先用 `examples/` 的兩款透明測試相框及 `測試相片-4比3.jpg` 試跑；它們由程式生成，不含真人資料。[查看工作台截圖](docs/v0.1-workstation.png)。

## 同事手機拍攝

預設簡易拍攝只需掃碼輸入活動 PIN，用原裝相機或相簿選相，配框預覽後確認傳送。簡易模式經 HTTP 傳送，請使用受信任的活動 Wi-Fi。實時取景疊框可選 HTTPS 模式。

Windows x64 手機拍攝更新包已附本機執行套件及編譯成品。使用現有 Node.js 即可開機，更新方法、拍攝網卡及防火牆設定、iPhone／Android 憑證安裝、掃碼及收相步驟見 [手機拍攝操作卡](docs/手機拍攝操作卡.md)。

## A7 III 收相及領相編號更新

已有舊版活動時，先關閉舊工作站及啟動視窗。將新版 ZIP 完整解壓到新資料夾，如需保留舊活動，可將舊版整個 `data` 複製到新資料夾。使用 Windows x64 手機拍攝更新包可直接雙擊「啟動PhotoBooth.bat」。

1. 建立活動，加入橫直兩張透明 PNG。每張上限 25 MB。表格會顯示是哪個檔案讀不到，或本機服務是否斷線。遇到中斷時，先確認啟動視窗仍在運行，重新整理後檢查活動是否已建立。
2. 在目標活動展開「A7 III 自動收相設定」，從 Windows 檔案總管複製現有收相資料夾的完整路徑，貼上後按「啟用到此活動」。程式會匯入該層現有及新增的 JPG/JPEG，略過 RAW。來源檔案會保留原位。請使用該場活動的專用資料夾。
3. 畫面會顯示實際收相活動。切換瀏覽活動時，相機會繼續傳到原先指定的活動。按「停止自動收相」可停用。重新啟動工作站會載入上次設定。
4. 每張相片入池時按活動編號，由 #001 開始。選相後填寫「所屬單位」，按「儲存單位」或直接送印。收相池顯示目前單位，每次列印紀錄保留送印當刻的號碼與單位。重印沿用原號，校準圖不佔號。舊活動的相片沿用收相次序補上編號，之前未有記錄的單位顯示「未填單位」。

在 Windows 收相資料夾刪走或移走相片後，撳活動「收相池」旁的「重新整理」。程式會將目前相機資料夾已移走的相片從收相池收起，保留工作站內的副本、原有排隊號及列印紀錄。手動匯入的相片會繼續顯示。未能讀取整個資料夾時，收相池會維持原狀。

## 從原始碼準備 Windows 版本

由項目負責人於活動前完成，需要一次連網安裝套件。活動運作完全離線，沒有 CDN、遠端字型、雲端儲存、遙測或 API。

1. 使用 Windows 10/11 x64，到 [Node.js 官方下載頁](https://nodejs.org/en/download) 選 **Windows Installer（.msi）／x64／LTS（22 或以上）**，安裝時保留 npm 及 Add to PATH 選項。安裝後關閉舊的啟動視窗。將專案放到可寫入的本機資料夾，避免 OneDrive／網絡磁碟同步活動相片。
2. 雙擊 **`準備程式_負責人.bat`**。它會自動尋找 Node.js，執行 `npm ci --include=dev --include=optional`、編譯及核心測試。請在 Windows 準備 `node_modules`，不要沿用 Linux/macOS 的原生 Sharp 套件。
3. 安裝 Canon 官方 CP1300 USB 驅動，以 USB-mini 線連接印表機；在 Windows 驅動偏好設定選 **Postcard / 4×6 吋、無邊界**。啟動前清空該印表機的 Windows 列印佇列。
4. 雙擊 **`啟動PhotoBooth.bat`**。開啟 Edge／Chrome app 視窗 `http://127.0.0.1:8080`。活動期間保留啟動終端視窗；關閉瀏覽器不會停止伺服器。
5. 建立活動、匯入相片，先用 Mock Printer 完成一次流程，再在「印表機設定」選實機及偵測到的 CP1300，儲存並印校準圖。

準備完成後整個資料夾可複製到相同 Windows x64 架構的電腦；對方仍須安裝 Canon 驅動。可把相同版本的官方 Windows `node.exe` 放入 `runtime/node.exe`，啟動檔會優先使用它。V1.0 才會提供免 Node 安裝的 Electron `.exe`；本交付不包含 Windows runtime 或 Canon 驅動。

如希望首次準備也使用免安裝 Node.js，請把官方 Windows x64 ZIP 的**全部內容**解壓到 `runtime/`，使 `runtime/node.exe` 及 `runtime/node_modules/npm/bin/npm-cli.js` 同時存在。只放 `node.exe` 可啟動已準備好的程式，但不能安裝套件。

### 出現「未找到 Node.js」或錯誤指令

先按上方步驟安裝 Node.js；亦可能已安裝但舊視窗仍使用舊 PATH。更新版會額外搜尋 `Program Files/nodejs` 等常見位置，並把找到的 Node.js 目錄加入本次程序 PATH，讓 npm 編譯與測試使用同一版本。若安裝在自訂位置，可把該位置加入 Windows PATH，關閉舊視窗後重開，或使用完整的 `runtime/` 免安裝套件。

更新套件時請解壓**完整 ZIP**，不能只複製兩個 `.bat`：它們會呼叫 `scripts/windows-entry.ps1` 及 `scripts/windows-common.ps1`。兩個 `.bat` 僅含 ASCII 及 CRLF；中文訊息移到含 UTF-8 BOM 的 PowerShell 檔，避免 CMD 受目前中文字碼頁影響。這次更新沒有附帶 Node.js 安裝程式；仍需先完成 Node.js 準備。

## 60 秒操作

1. **建立活動**：輸入名稱，拖入一款 `1800×1200` 橫向及一款 `1200×1800` 直向透明 PNG；兩款都留空可試無框。不接受只有一款或尺寸錯誤的相框。
2. **匯入相片**：支援 JPG、PNG、WebP，每檔最多 25 MB、50 MP；可選多張，逐張處理。手機拍攝頁亦支援 HEIC。
3. **微調**：選相片後切橫／直方向，拖曳調位置，縮放 100–400%；方向鍵微移，Shift＋方向鍵大幅移動。可開啟 60 px 安全線及選「無框」。
4. **印相**：按「合成並模擬列印」或實機模式的「合成並列印」。列印紀錄顯示處理狀態；「查看合成成品」可檢查及儲存實際 300 DPI JPEG。

原圖匯入時會校正 EXIF 方向、轉成乾淨 JPEG 並剝離原有 EXIF（包括 GPS）；不保留上傳檔案的原始位元組。成品只帶合成器新建的 300 DPI／色彩資料。活動相框亦會去除原有 metadata。

## 列印行為與限制

- 全站只有一條列印執行線。每項工作建立不可變的 JPEG 副本；調整同一相片不會改動已排隊的工作。完成或失敗後會刪除工作副本。
- Windows 使用內建 PowerShell 5.1、`System.Drawing.Printing.PrintDocument` 及 `StandardPrintController`，不呼叫列印對話框或外部付費工具。印表機與路徑經獨立引數傳入，沒有拼接 PowerShell 指令。
- 自動偵測名稱包含 `SELPHY CP1300` 的印表機，亦可手選系統已安裝的印表機。必須有驅動提供的約 4×6 吋紙型，否則拒絕送印。
- 每張送印後最少等 50 秒，而且須等 Windows 列印佇列清空，再處理下一張。約 180 秒仍未清空、缺紙、離線或驅動報錯會暫停後續工作。
- **驅動回報及佇列清空不等於能證明物理出紙**。實機紀錄顯示「已送印・請查出紙」。降溫、故障與出血範圍須按下方 Windows 清單驗收；未接 CP1300 的 Linux 測試無法證明這些項目。
- 暫停後先檢查實際出紙、處理缺紙／色帶／USB，清空 Windows 列印佇列，再按「已檢查，繼續處理」。只恢復等待中的工作；失敗工作不自動重印。
- 程式重啟會將原有等候中／處理中工作標示「中斷・請查出紙」，不自動續印，避免斷電後重複出紙。需要補印時，先查實際出紙，再重新按列印。

## 開發與測試

```sh
npm ci --include=optional
npm run build
npm test
npm run test:e2e
npm start
```

`npm test` 使用 Node test runner／tsx；`npm run test:e2e` 使用 Playwright。Linux 預設用 `/usr/bin/chromium`；其他系統先 `npx playwright install chromium`，或設定 `BOOTH_CHROMIUM` 為已安裝 Chromium／Chrome 路徑。瀏覽器測試資料使用系統暫存資料夾，包含生成的假相片，不使用街坊資料。

啟動測試會在 Windows 自動使用內建 PowerShell，檢查 Node.js 偵測、無 PATH 情況、含空格路徑及缺少 Node.js 的提示。Linux 如有 PowerShell 可設定 `BOOTH_POWERSHELL`；未有 PowerShell 時這兩項執行測試會列為略過，CMD 入口的字碼相容檢查仍會執行。

一般啟動預設 `8080`。本 Cloud 的 `8080` 為系統保留，因此測試用 `3001`；如需開發啟動，可執行：

```sh
PHOTOBOOTH_PORT=3000 PHOTOBOOTH_DATA_DIR=/tmp/booth-dev npm start
```

主控台及操作員 API 只接受本機 loopback。拍攝頁使用所選網卡的 8443 埠。簡易模式使用 HTTP；實時疊框使用 HTTPS，並在 8080 提供公開 CA。資料、私鑰及列印 API 不會公開到拍攝端。

## 檔案結構

```text
office-photo-booth/
├── 啟動PhotoBooth.bat
├── 準備程式_負責人.bat
├── src/
│   ├── server/       # 本機 HTTP API、SSE、輸入／存取驗證
│   ├── imaging/      # EXIF、相框驗證、裁切、slots[] 合成、校準圖
│   ├── printing/     # 單張序列化、Mock、PowerShell adapter
│   ├── storage/      # 活動 CRUD、寫入鎖、fsync + 暫存檔 rename
│   └── public/       # HK 繁中主控台；本機 HTML/CSS/TS
├── scripts/          # 編譯、Windows 印表機及開窗腳本
├── tests/            # 圖片、儲存、列印、HTTP、瀏覽器測試
├── docs/             # 計劃、驗收、原始需求、工作台截圖
└── data/
    ├── config.json
    └── events/<uuid>/
        ├── event.json
        ├── frames/{frame-landscape.png,frame-portrait.png,layout.json}
        ├── raw/            # 校正方向、已剝 EXIF 的匯入 JPEG
        ├── framed/         # 最新合成成品
        ├── thumbs/
        ├── inbox_camera/   # 可在自動收相設定中指定為來源
        ├── print_jobs/     # 列印中不可變副本，處理後刪除
        └── mock-<uuid>.json # Mock 收據，沒有圖片內容
```

`event.json` 一律使用同活動寫入鎖，寫入獨立暫存檔、`fsync`、關檔後 `rename`。活動建立失敗會清除未完成資料夾。儲存或讀取錯誤不會用空白紀錄覆蓋舊資料。電源／硬碟仍須可靠；原子 rename 不能保證硬件斷電後所有實體扇區的持久性。

## 分階段交付

本版待 Windows／CP1300 實機驗收，詳見 [V0.1 驗收清單](docs/ACCEPTANCE-V0.1.md)。手機拍攝已加入本版。Windows 防火牆及 iOS／Android 手機信任流程仍需於實機驗收。

| 版本 | 後續範圍 |
| --- | --- |
| V0.2 | 拍攝／街坊網卡、8443 TLS 全 IP-SAN、手機 PIN 實時疊框、HEIC、FTP 拒收 ARW、熱資料夾、防火牆 |
| V0.3 | 隊列完整控制、重印紀錄、領相編號、HTTP 單相 Token 下載、Wi-Fi QR 牌仔 |
| V0.4 | 18 紙／36 色帶警示、多活動管理、雙重確認私隱清理、統計 CSV、副屏 |
| V1.0 | Electron Windows `.exe`、2×2 與雙條 1×4、Canva 範本、Router 操作卡 |

活動保留至手動刪除。清理範圍及升級步驟請見「使用更新版.txt」。
