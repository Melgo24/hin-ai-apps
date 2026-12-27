// 社區活動資訊看板預設設定（公開示範模式全用假名；輸入密碼並連接 Google Sheet 後顯示真實資料）
window.OFFICE_BOARD_CONFIG = {
  // 示範模式看板名稱（解鎖後由 Google Sheet「設定」分頁提供真實標題）
  boardTitle: "社區資訊看板（示範版）",
  boardTitleEn: "Community Event Board (Demo)",
  liveFallbackTitle: "社區活動資訊看板",
  liveFallbackTitleEn: "Community Event Board",

  // 示範模式巴士站名稱
  demoBusStopName: "示範巴士總站",
  demoBusStopNameEn: "Demo Bus Terminus",

  // 預設顯示語言："bi"（同畫面中英雙語）| "zh"（純中文）| "en"（English）
  defaultLang: "bi",

  // 預設 Google Apps Script Web App 網址（需密碼驗證）
  appsScriptUrl: "",

  // 備援公開 CSV 連結（留空顯示假名示範活動）
  googleSheetUrl: "",

  // 香港天文台預設分區氣溫
  weatherDistrict: "屯門",

  // 右邊活動列表每頁顯示行數（建議 3 行，長者遠睇同掃雙 QR Code 最清晰）
  perPage: 3,

  // 預設字體與 QR Code 顯示大小（normal / large / xlarge）
  displayScale: "large",

  // 右邊活動列表自動換頁間隔（毫秒，預設 20 秒）
  rotateIntervalMs: 20000,

  // Google Sheet 活動與即時狀態自動同步間隔（秒，預設 20 秒）
  syncIntervalSec: 20,

  // 巴士實時到站自動更新間隔（秒，預設 20 秒）
  busRefreshSec: 20,

  // 天氣預報自動更新間隔（分鐘）
  weatherRefreshMin: 10,

  // 是否顯示已過期活動（預設只顯示今日及即將舉行活動）
  showPastEvents: false,

  // 底部跑馬燈公告（清空所有文字時，底部跑馬燈會自動隱藏以釋放更多畫面高度）
  announcements: [
    "歡迎參加社區中心活動！用手機相機掃描右側「活動海報」或「立即報名」QR Code 即可瀏覽及登記。",
    "如需協助報名，歡迎於辦公時間親臨辦事處向職員查詢。"
  ],
  announcementsEn: [
    "Welcome to our community activities! Scan the Poster or Register QR code on the right with your phone camera.",
    "Need help registering? Visit our office during opening hours to speak with staff."
  ],
  tickerDurationSec: 55,

  // 已驗證之總站實時巴士站位設定（只在解鎖後使用真實站名，示範模式不顯示真實路線）
  busStops: {
    // 九巴總站路線
    terminusKmb: [
      { route: "253", stopId: "C51FDD82B9A3576E", fallbackDest: "屯門公路轉車站(循環線)", fallbackDestEn: "Tuen Mun Rd BBI (Circular)", fallbackNote: "全日循環線", fallbackNoteEn: "Daily Circular" },
      { route: "52P", stopId: "D3071E4C5434ADE7", fallbackDest: "旺角(柏景灣)", fallbackDestEn: "Mong Kok (Park Avenue)", fallbackNote: "平日早繁", fallbackNoteEn: "AM Peak" },
      { route: "261X", stopId: "562DC5FB6008797C", fallbackDest: "粉嶺(祥華)", fallbackDestEn: "Fanling (Cheung Wah)", fallbackNote: "Peak Hours" }
    ],
    // 港鐵巴士 K51 直接停靠總站站位
    terminusMtrK51: [
      { stopId: "K51-D055", dest: "富泰（經屯門／兆康站）", destEn: "Fu Tai (via Tuen Mun / Siu Hong)" },
      { stopId: "K51-U205", dest: "大欖", destEn: "Tai Lam" }
    ]
  }
};
