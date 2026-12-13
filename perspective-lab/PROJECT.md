# 透視與消失點練習室 (Perspective Lab) - 專案交接與架構指引

## 1. 專案概述與核心目標
- **用途**：專為手機及桌面設計的**互動式繪畫透視與消失點練習 PWA**（100% 離線前端運算，HK\$0／月）。
- **目標用戶**：學習一點、兩點、三點透視及相片結構分析的個人繪畫練習者。
- **核心業務邏輯**：
  - 匯入相片（或使用內置 1/2/3 點街景練習圖與空白畫紙），支援純客戶端邊緣偵測自動推算消失點與水平線。
  - 支援手動拖拉輔助線並即時運算角度誤差與可信度（`VPVerificationResult`），在畫布上顯示輻射透視網格、自訂延伸線及互動式 3D 透視方塊（含 5 步繪畫教學示範），並可匯出高畫質 PNG 參考圖。

## 2. 技術棧與環境配置 (Tech Stack)
- **前端框架**：React `18.3.1` + TypeScript `5.6.3`。
- **建置工具**：Vite `6.0.3`（`@vitejs/plugin-react` `^4.3.4`）。
- **圖示與繪圖引擎**：`lucide-react` `^0.468.0` + 原生 HTML5 2D Canvas API。
- **PWA 與部署**：`public/manifest.json`、`public/sw.js`；預編譯靜態成品輸出至 `perspective-lab/web/` 並由 GitHub Pages（`/perspective-lab/web/`）託管。
- **運行與建置指令**：
  ```powershell
  cd perspective-lab
  npm install
  npm run dev                          # 本地開發伺服器（vite --host, port 5173）
  npm run build                        # TypeScript 檢查＋預設打包（tsc -b && vite build -> dist/）
  npm run preview                      # 本地預覽打包成品（vite preview --host）
  npx vite build --base=./ --outDir=web  # GitHub Pages 專用相對路徑建置（直接輸出至 web/）
  ```
- **環境變數（`.env` Keys）**：本專案為純前端離線應用，**無需任何環境變數或外部 API 金鑰**。

## 3. 目錄結構與關鍵檔案說明
```text
perspective-lab/
├── PROJECT.md                   # 本專案交接與架構指引
├── package.json                 # 專案依賴與 Vite/TSC 指令設定
├── vite.config.ts               # Vite 設定（port 5173，host: true；注意未內設 base）
├── tsconfig.json                # TypeScript 編譯選項
├── index.html                   # 開發入口 HTML 與 PWA Meta 設定
├── public/
│   ├── manifest.json            # PWA 清單（待修正絕對路徑）
│   ├── sw.js                    # Service Worker 骨架（待實作實際快取寫入）
│   └── icon.svg                 # 應用 SVG 圖示
├── src/
│   ├── main.tsx                 # React 掛載入口與 Service Worker 註冊
│   ├── App.tsx                  # 全局狀態容器、圖片上載縮放（<=2000px）、模式切換與導出協調
│   ├── index.css                # 深色工作台全局樣式與手機觸控欄佈局
│   ├── types/
│   │   └── perspective.ts       # 核心 TypeScript 型別與介面定義（VP、Horizon、Box、Verification）
│   ├── components/
│   │   ├── TopModeBar.tsx       # 頂部列：選相／相機、1/2/3 點切換、自動偵測、縮放與匯出 PNG
│   │   ├── PerspectiveCanvas.tsx # 核心互動 2D Canvas（手勢縮放平移、拉線、拖曳消失點、3D 方塊渲染）
│   │   ├── BottomDock.tsx       # 底部工具列與抽屜（網格密度、鎖定水平線、方塊比例、圖層透明度）
│   │   └── LearningCoach.tsx    # 消失點誤差診斷回饋與 5 步立體方塊繪畫教學導師面板
│   └── utils/
│       ├── geometry.ts          # 幾何運算引擎（交點求解、角度誤差評估、水平線投影與驗證分級）
│       ├── autoDetect.ts        # 純前端電腦視覺（降採樣 <=360px、Sobel 梯度、PCA 直線擬合、RANSAC 投票）
│       └── sampleImages.ts      # 程式化生成一點／兩點／三點街景範例圖與空白透視紙
└── web/                         # GitHub Pages 直接託管的相對路徑預編譯成品（含 index.html 與 assets/）
```

## 4. 已完成功能清單 (Current Features)
- **多模式透視工作台**（`App.tsx`、`TopModeBar.tsx`、`PerspectiveCanvas.tsx`）：即時切換 `1pt`、`2pt`、`3pt` 模式，與 `find-vp`、`rays`、`box`、`pan` 工具。
- **相片匯入與內置練習圖庫**（`App.tsx`、`sampleImages.ts`）：支援本機相簿／手機拍照上載（自動壓縮長邊至 `<= 2000px` 確保手機流暢），及 4 款內置練習圖。
- **純前端 AI 輔助透視自動偵測**（`autoDetect.ts`）：於瀏覽器本地端執行 Sobel 邊緣偵測、方向分箱連通追蹤、PCA 直線擬合與雙線交點投票推算 VP1/VP2 及水平線。
- **手繪輔助線與誤差教學回饋**（`geometry.ts`、`LearningCoach.tsx`）：以角誤差評估 `good` / `fair` / `poor`、標記過短線段與離群線段。
- **互動式 3D 透視方塊練習器**（`PerspectiveCanvas.tsx`、`BottomDock.tsx`）：支援單點/兩點方塊比例調整、輔助建築線顯示及 5 步分步畫法示範（`tutorialStep: 0..5`）。
- **參考圖匯出**：一鍵將相片、網格、水平線與方塊疊加輸出成 PNG。

## 5. 資料結構與狀態管理 (Data & State)
- **核心介面（`src/types/perspective.ts`）**：
  - `VanishingPoint`（`vp1` / `vp2` / `vp3` 座標、顏色、網格顯示與密度 `gridDensity`、`lockToHorizon`）
  - `HorizonState`（中心 `y`、傾角 `angleDeg`、`lockedHorizontal`、`lockedPosition`）
  - `GuideSegment`、`CustomRay`、`PerspectiveBoxState`、`ImageSource`、`VPVerificationResult`
- **狀態管理方式**：集中由 `src/App.tsx` 以 React `useState` / `useRef` 管理單次作業會話（Session-only，無後端或瀏覽器持久化儲存）。

## 6. 開發規範與已知限制 (Conventions & Gotchas)
- **UI 風格**：深色繪圖室主題（背景 `#0f1117`，VP1 `#f43f5e` 紅、VP2 `#38bdf8` 藍、VP3 `#34d399` 綠），兼顧手機單指／觸控筆操作。
- **建置限制（重要 Gotcha）**：`vite.config.ts` 未設定 `base: './'`，**發布上 GitHub Pages 時必須執行 `npx vite build --base=./ --outDir=web`** 並提交 `web/` 目錄；若直接執行 `npm run build` 只會更新未上線的 `dist/` 且路徑為 `/`。
- **已知技術債與未完成缺陷**：
  1. `public/manifest.json`（及編譯後的 `web/manifest.json`）使用根絕對路徑 `"start_url": "/"` 與 `"/icon.svg"`，在 GitHub Pages 子路徑（`/hin-ai-apps/perspective-lab/web/`）安裝 PWA 會找不到圖示與起始頁（應改為 `"./"` 與 `"./icon.svg"`）。
  2. `public/sw.js` 的 `fetch` 監聽器只嘗試 `fetch()` 後 `caches.match()`，但從未呼叫 `cache.put()` 寫入快取，目前離線快取實質上為空轉。
  3. 專案內目前**尚未建立單元測試**（`geometry.ts` 與 `autoDetect.ts` 可直接以 `vitest` 或 `node --test` 測試）。

## 7. 變更日誌與待辦事項 (Changelog & Roadmap)
- **最新掃描日期**：`2026-12-13`（`web/` 預編譯成品已透過相對路徑部署於 GitHub Pages 正常運作）。

### 待開發 / 進行中功能 (TODO)
- [ ] 修改 `public/manifest.json` 與 `vite.config.ts`（設定 `base: './'` 或雙環境切換），改用 `"./"` 與 `"./icon.svg"` 並重新建置 `web/`。
- [ ] 於 `public/sw.js` 補全靜態資源 `install` 預快取與動態 `cache.put()` 邏輯，實現真正離線使用。
- [ ] 為 `src/utils/geometry.ts` 幾何演算法補充自動化單元測試。
