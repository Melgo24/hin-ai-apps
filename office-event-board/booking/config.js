// 活動室預約系統預設設定
window.ROOM_BOOKING_CONFIG = {
  // 公開／本機示範模式系統標題（假名）
  appTitle: "示範中心・活動管理及場地預約系統",

  // 連接 Google Sheet API Link 後顯示之內部系統標題
  liveAppTitle: "發發發・內部活動管理及場地預約系統",

  // 預設 Google Apps Script Web App 網址（留空即以「示範模式」運作，亦可在右上角 ⚙️ 或網址 ?api= 設定）
  appsScriptUrl: "",

  // 預設 2 間示範活動室名稱（連接 Google Sheet 並解鎖後會自動讀取「設定」分頁嘅真實房名）
  defaultRooms: [
    "示範活動室 A",
    "示範活動室 B"
  ],

  // 預設活動分類（連接 Google Sheet 後會自動讀取「設定」分頁）
  defaultCategories: [
    "社區活動",
    "工作坊",
    "健康生活",
    "講座",
    "節日活動",
    "內部會議",
    "其他"
  ],

  // 時間下拉選單範圍（08:00 - 22:30，每 30 分鐘一格）
  slotStartHour: 8,
  slotEndHour: 22,
  slotStepMin: 30,

  // 活動看板主頁路徑
  dashboardUrl: "../"
};
