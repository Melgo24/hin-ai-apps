// 個人電視儀表板預設設定（你亦可以直接喺畫面右上角撳 ⚙️ 即時修改）
window.TV_DASHBOARD_CONFIG = {
  // 預設香港天文台測溫分區（例如：香港天文台、九龍城、沙田、將軍澳、屯門、大埔、觀塘、深水埗）
  defaultDistrict: "香港天文台",

  // 自訂跑馬燈公告（可隨意增減；留空陣列則只顯示即時新聞跑馬燈）
  customAnnouncements: [
    "歡迎返到屋企 · Chromecast 私人電視資訊台運作中",
    "溫馨提示：按鍵盤 ← / → 切換新聞分類，按 S 開啟設定，按 F 全螢幕"
  ],

  // 自動輪播新聞頭條間隔（毫秒）
  headlineRotateMs: 12000,

  // 自動切換新聞分類間隔（毫秒；設為 0 則停用自動切分類）
  categoryRotateMs: 48000,

  // 天氣與新聞自動重新整理間隔（分鐘）
  weatherRefreshMin: 10,
  newsRefreshMin: 10,

  // 跑馬燈速度（秒，愈細愈快；預設 65 秒）
  tickerDurationSec: 65
};
