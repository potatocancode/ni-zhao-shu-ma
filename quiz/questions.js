// 你找鼠嗎：課堂搶答題目
// ───────────────────────────────────────────────
// 換題只要改這個檔案。每一題是一個 { ... } 區塊：
//   icon    圖示名稱：cookie（餅乾）、bin（垃圾桶）、hole（牆洞）、warn（警示）
//           不需要圖示就寫 icon: ""，或整行刪掉
//   prompt  題目
//   options 選項，2 到 4 個；正確答案寫 correct: true（只能有一個）
//   explain 答案頁的解說（一句話最好）
//   source  答案頁的出處（可留空 ""）
// 題目會依照這裡的順序出現，選項代號 A/B/C/D 會自動加上。
// ───────────────────────────────────────────────

window.QUIZ = {
  title: "勞資鼠到三",
  subtitle: "防鼠搶答時間",
  rule: "看完題目就舉手搶答，答對得分！",

  questions: [
    {
      icon: "cookie",
      prompt: "吃剩的餅乾要怎麼收？",
      options: [
        { text: "綁緊塑膠袋，放在桌上", correct: false },
        { text: "裝進密封盒，收進櫃子", correct: true },
      ],
      explain: "老鼠咬得破塑膠袋，要用硬質密封容器。",
      source: "環境部「不讓鼠吃」：食物密封保存",
    },
    {
      icon: "bin",
      prompt: "晚上的廚餘怎麼處理？",
      options: [
        { text: "先放流理台，明天再丟", correct: false },
        { text: "丟進加蓋垃圾桶，當天清掉", correct: true },
      ],
      explain: "廚餘是老鼠的宵夜，桶子要加蓋、每天清。",
      source: "環境部「不讓鼠吃」：廚餘桶加蓋",
    },
    {
      icon: "hole",
      prompt: "牆角發現一個硬幣大的洞，怎麼補？",
      options: [
        { text: "塞報紙或用膠帶貼住", correct: false },
        { text: "用鋼絲絨加水泥或金屬網封住", correct: true },
      ],
      explain: "老鼠會咬開軟材料，要用咬不動的材料封好。",
      source: "環境部「不讓鼠來」：封堵孔洞",
    },
  ],

  // 結尾頁：防鼠三不（衛福部疾管署）
  ending: {
    heading: "記住防鼠三不",
    tips: [
      { head: "不讓鼠吃", body: "食物密封保存，廚餘桶加蓋、當天清。" },
      { head: "不讓鼠住", body: "清掉雜物堆，定期清冰箱後與櫃底。" },
      { head: "不讓鼠來", body: "10 元硬幣大的洞與管線縫都要封好。" },
    ],
    qrText: "課後掃碼玩小遊戲",
    url: "potatocancode.github.io/ni-zhao-shu-ma",
  },
};
