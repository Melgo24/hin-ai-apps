# 重返香港 1930 年代｜中環畢打街與郵政總局

[進入街景](https://melgo24.github.io/hin-ai-apps/central-1930/) · [原相對照](https://melgo24.github.io/hin-ai-apps/central-1930/?view=photo) · [鳥瞰地圖](https://melgo24.github.io/hin-ai-apps/central-1930/?view=map)

從第三代郵政總局出發，沿畢打街向南走到皇后大道中，或在遮打道口看看亞歷山大行和於仁行。V5.2 共有 19 個取景點，保留原有 12 個取景點和 10 個鳥瞰地標，另設[鐘樓特寫](./?view=clock)、[郵局拱廊](./?view=arcade)、[碼頭上蓋](./?view=deck)、[碼頭望海](./?view=harbour)、[於仁行櫥窗](./?view=pacific)、[華人行商舖](./?view=theatre)及[畢打行拱廊](./?view=pedderhall)。按問號揀低、中、高畫質及幀率顯示。無 WebGL 2 時可看三張模型截圖。

[戰後霓虹夜景 · AI 重構](./neon.html) · [考證紀錄](./HISTORICAL_SOURCES.md) · [架構與測試](./PROJECT.md) · [發展路線](./ROADMAP.md)

## 開始漫遊

用支援 WebGL 2 的瀏覽器開啟上方連結即可，不用安裝 Blender。手機可用左手搖桿行走、右手拖曳環視、雙指縮放。按右上角的問號可選取景點及查看參考資料。

| 操作 | 桌面版 |
| --- | --- |
| 行走及加快 | W、A、S、D，按住 Shift 加快 |
| 環視及縮放 | 滑鼠拖曳及滾輪 |
| 開啟選單及切換取景點 | H、T |
| 鳥瞰及落街 | V，再按地標或街道路面 |
| 歷史照片與模型對照 | B，左右拖動分界線 |
| 黑白與彩色 | C |
| 顯示或隱藏行人 | J |
| 隱藏介面及返回起點 | P、R |

## 復原範圍

街景按歷史照片及建築紀錄推算。建築的尺寸、街道角度、色彩、屋頂及遠景仍有不確定之處。車輛及人物是靜態示意。這是可自由行走的 3D 模型，尚未作原址 AR 定位或測繪校正。

- [城市景昔 · 大約在 1930 年代的中環畢打街](https://www.cityintime.hk/tc/article/central-pedder-street-ca-1930/)
- [政府檔案處 · 郵政總局](https://www.grs.gov.hk/ws/online/postman/tc/ref2.html)
- [布里斯托大學 · 1933 年遮打道口 FH01-313](https://hpcbristol.net/visual/FH01-313)
- [古物諮詢委員會 · 畢打行歷史評估](https://www.aab.gov.hk/filemanager/aab/common/historicbuilding/en/207_Appraisal_En.pdf)
- [Gwulo · 畢打街南望](https://gwulo.com/media/53042)

[對照用的郵政總局舊相](dist/pedder-reference.webp)來自專案提供者，攝影者、拍攝日期和授權狀態未核實。以上連結為建築考證資料。相片的權利歸原權利人所有。

## 本機使用及開發

下載專案後，保留 index.html 和 dist 資料夾的相對位置。可直接開啟 index.html，也可在本目錄執行以下指令，然後開啟 [本機街景](http://127.0.0.1:8080/)。

```sh
python -m http.server 8080 --bind 127.0.0.1
```

編譯及測試需要 Node.js 和 npm。在本目錄執行以下指令。

```sh
npm ci
npm run build
npm test
npm run test:browser
npm run test:tour
```

- 瀏覽器測試使用已安裝的 Chrome，亦可以環境變數 BROWSER 指定 msedge。使用者只需解壓後開啟 index.html。
- test:tour 另測十個場景各 12 秒及延遲恢復。BROWSER=webkit 可用 Playwright WebKit，先執行 npx playwright-core install webkit。這個引擎測試不能替代 iPhone 實測。
- main.js 控制鏡頭、地標及原相對照，navigation.js 記錄步行界線、地面高度和取景點。
- waterfront.js、terrain.js、vessels.js 建立卜公碼頭、山景及船隻。
- city.js、blocks.js、district.js 和 gpo.js 建立街道、建築及交通工具。
- residents.js、vegetation.js 和 photo.js 處理行人、植物和成像效果。
- verify.mjs 檢查動線、碰撞、幾何資料、行人開關及四種畫面尺寸的原相對位。
- GitHub Pages 使用本目錄的 index.html 及 dist 內的資源。修改程式後，請一併提交重新編譯的 dist/app.js。

3D 引擎使用 [Three.js](dist/three-LICENSE.txt)，以 esbuild 打包。
