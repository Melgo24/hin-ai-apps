// 青發街簡約公屋活動資訊看板預設設定（亦可在右上角撳 ⚙️ 即時修改）
window.OFFICE_BOARD_CONFIG = {
  // 看板名稱（顯示喺左上角）
  boardTitle: "青發街簡約公屋活動資訊看板",

  // 預設 Google Sheet 連結（支援「發佈到網絡 CSV 連結」或「任何知道連結的人可檢視」連結）
  // 留空會顯示內置社區示範活動，方便即場預覽效果
  googleSheetUrl: "",

  // 香港天文台預設分區氣溫
  weatherDistrict: "屯門",

  // 右邊活動列表每頁顯示行數（建議 3 行，長者遠睇同掃雙 QR Code 最清晰）
  perPage: 3,

  // 右邊活動列表自動換頁間隔（毫秒）
  rotateIntervalMs: 12000,

  // Google Sheet 自動同步間隔（分鐘）
  syncIntervalMin: 2,

  // 巴士實時到站自動更新間隔（秒）
  busRefreshSec: 30,

  // 天氣預報自動更新間隔（分鐘）
  weatherRefreshMin: 10,

  // 預設淨係顯示「青發街簡約公屋」樓下站全部 5 條線（253 / K51 雙向 / 52P / 261X），空間最大最清晰；
  // 如日後想加埋出面青山公路「愛琴灣」路線（52X/53/61M/252），可於 ⚙️ 開啟
  showNearbyBus: false,

  // 是否顯示已過期活動（預設只顯示今日及即將舉行活動）
  showPastEvents: false,

  // 底部跑馬燈公告（清空所有文字時，底部跑馬燈會自動隱藏以釋放更多畫面高度）
  announcements: [
    "歡迎街坊參加青發街社區活動！用手機相機掃描右側「活動海報」或「立即報名」QR Code 即可瀏覽及登記。",
    "如需協助報名，歡迎於辦公時間親臨辦事處向職員查詢。"
  ],
  tickerDurationSec: 55,

  // 已驗證之實時巴士站位設定
  busStops: {
    terminusName: "青發街簡約公屋總站",
    // 九巴總站路線
    terminusKmb: [
      { route: "253", stopId: "C51FDD82B9A3576E", fallbackDest: "屯門公路轉車站(循環線)", fallbackNote: "全日循環線" },
      { route: "52P", stopId: "D3071E4C5434ADE7", fallbackDest: "旺角(柏景灣)", fallbackNote: "平日早繁" },
      { route: "261X", stopId: "562DC5FB6008797C", fallbackDest: "粉嶺(祥華)", fallbackNote: "早晚繁忙" }
    ],
    // 港鐵巴士 K51 直接停靠「青發街簡約公屋」站位
    terminusMtrK51: [
      { stopId: "K51-D055", dest: "富泰（經屯門／兆康站）" },
      { stopId: "K51-U205", dest: "大欖" }
    ],
    // 可選擴充：青山公路・愛琴灣
    nearbyName: "青山公路・愛琴灣（步行約3分鐘）",
    nearbyKmbStopId: "9DC117C78DBDB1A7",
    nearbyKmbRoutes: [
      { route: "52X", fallbackDest: "旺角(柏景灣)" },
      { route: "53", fallbackDest: "荃灣(如心廣場)" },
      { route: "61M", fallbackDest: "荔景(北)" },
      { route: "252", fallbackDest: "掃管笏(循環線)" }
    ]
  }
};
