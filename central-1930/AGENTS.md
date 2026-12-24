# 接手規則

- 先讀上層 PROJECT.md、本目錄 README.md、PROJECT.md、HISTORICAL_SOURCES.md、ROADMAP.md、CHANGELOG.md 與測試。遵守使用者當次用量指示，勿把一次性例外當成長期許可。
- 只改 central-1930。保持繁體中文、靜態相對路徑、零月費。新照片先核權。模型改動先附史料或標記推算。
- 改前後以同視角、同尺寸截圖。保留原相投影及行走碰撞。執行 npm ci、npm run build、npm test、npm run test:browser。改動渲染或行走時加跑 npm run test:tour。以 BROWSER=msedge 及已安裝的 BROWSER=webkit 再驗證，記錄 GPU、實際緩衝及未測裝置。更新 dist/app.js 與相關截圖。
- 測試首次顯示及手機轉向時，須檢查合成後截圖，單靠 WebGL 沒有報錯不足以證明畫面正常。
- 新視點接在 navigation.js 的原有項目後面，保留舊網址。核對 19 景及畢打行三個拱口，近看舖窗時亦要檢查遮擋、玻璃與貨架。新增史料須分開記錄相片所見、推算及陳列創作。
- 使用獨立分支及 PR，勿自動合併。
