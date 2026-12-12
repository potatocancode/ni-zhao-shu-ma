// 勞資鼠到三：課堂搶答題目
// ───────────────────────────────────────────────
// 換題只要改這個檔案。每一題是一個 { ... } 區塊：
//   icon    圖示名稱：
//           shield（盾牌）、teeth（門牙）、virus（病毒）、magnifier（放大鏡）、calendar（日曆）
//           cookie（餅乾）、bin（垃圾桶）、hole（牆洞）、warn（警示）
//           不需要圖示就寫 icon: ""
//   prompt  題目；用 **兩個星號** 包住的字會用黃色螢光筆標示，例如 **不包括**
//   options 選項，2 到 4 個；正確答案寫 correct: true（只能有一個）
//   explain 答案頁的解說（一句話最好）
//   source  答案頁的出處（可留空 ""）
// 題目會依照這裡的順序出現，選項代號 A/B/C/D 會自動加上。
// 題目出自第五組簡報，由簡單到困難排列。
// ───────────────────────────────────────────────

window.QUIZ = {
  title: "勞資鼠到三",
  subtitle: "防鼠搶答時間",
  rule: "看完題目就舉手搶答，答對得分！",

  questions: [
    {
      icon: "shield",
      prompt: "居家防鼠「三不」**不包括**哪一個？",
      options: [
        { text: "不讓鼠來", correct: false },
        { text: "不讓鼠吃", correct: false },
        { text: "不讓鼠住", correct: false },
        { text: "不讓鼠叫", correct: true },
      ],
      explain: "防鼠三不：封閉鼠道不讓鼠來、斷絕糧食不讓鼠吃、整理環境不讓鼠住。",
      source: "07 老鼠的防範與防治",
    },
    {
      icon: "teeth",
      prompt: "老鼠的門牙有什麼特別之處？",
      options: [
        { text: "一輩子都會不斷生長", correct: true },
        { text: "每年會換一次新牙", correct: false },
        { text: "成年後就會掉光", correct: false },
        { text: "只有上排有門牙", correct: false },
      ],
      explain: "門牙終生生長，老鼠得一直啃咬來磨短，所以會咬壞電線和家具。",
      source: "02 老鼠的器官與身體構造",
    },
    {
      icon: "virus",
      prompt: "漢他病毒最主要是怎麼傳染給人的？",
      options: [
        { text: "一定要被老鼠咬到才會感染", correct: false },
        { text: "吸入被鼠尿、鼠糞污染的粉塵", correct: true },
        { text: "被蚊子叮咬", correct: false },
        { text: "和感染者握手", correct: false },
      ],
      explain: "不一定要被咬才會感染，吸入被污染的粉塵或氣膠就可能感染。",
      source: "04 老鼠攜帶的主要疾病與傳播途徑",
    },
    {
      icon: "magnifier",
      prompt: "下列哪一種「鼠」，其實**不是**真正的老鼠？",
      options: [
        { text: "溝鼠", correct: false },
        { text: "小家鼠", correct: false },
        { text: "亞洲家鼠", correct: false },
        { text: "錢鼠（臭鼩）", correct: true },
      ],
      explain: "錢鼠屬於真盲缺目尖鼠科，以昆蟲為主食，並不是老鼠。",
      source: "03 老鼠的種類與棲息地",
    },
    {
      icon: "calendar",
      prompt: "2026 年台北大安區長者感染漢他病毒死亡，是台灣近**幾年**來的首例死亡個案？",
      options: [
        { text: "5 年", correct: false },
        { text: "10 年", correct: false },
        { text: "25 年", correct: true },
        { text: "50 年", correct: false },
      ],
      explain: "這是台灣近 25 年來首例漢他病毒死亡個案。",
      source: "06 案例探討：台北鼠災",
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
