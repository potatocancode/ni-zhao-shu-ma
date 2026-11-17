// 「你找鼠嗎」遊戲內容。所有文字集中在這裡，方便修改與查證。
// 座標 x / y 是場景寬高的百分比（中心點）；場景插畫在 scenes.js（viewBox 300×400）。
// source：每一句知識的出處。標示「一般防鼠常識」的句子沒有找到官方原文，可再補強。
window.GAME_DATA = {
  rooms: [
    {
      id: "kitchen",
      name: "廚房",
      seconds: 15,
      spots: [
        {
          id: "sink", x: 30, y: 86, clue: "droppings",
          title: "流理台下方",
          text: "水管旁溫暖又陰暗，是老鼠的通道與窩點。",
          source: "一般防鼠常識",
        },
        {
          id: "fridge", x: 62, y: 80, clue: "grease",
          title: "冰箱後方",
          text: "冰箱馬達溫暖又少人清掃，老鼠常在此築巢。",
          source: "一般防鼠常識",
        },
      ],
      decoys: [
        { x: 61, y: 42, shape: "outlet", text: "只是插座，沒事～" },
        { x: 80, y: 34, shape: "dot", text: "冰箱磁鐵，不是老鼠。" },
      ],
    },
    {
      id: "living",
      name: "客廳",
      seconds: 15,
      spots: [
        {
          id: "hole", x: 66, y: 86, clue: "hole",
          title: "牆壁孔洞",
          text: "只要 10 元硬幣大小（約 2 公分）的洞，老鼠就鑽得進來。",
          source: "環境部（新聞報導引述）",
        },
      ],
      decoys: [
        { x: 34, y: 64, shape: "remote", text: "遙控器而已。" },
        { x: 52, y: 46, shape: "outlet", text: "只是插座，沒事～" },
        { x: 20, y: 93, shape: "dot", text: "掉在地上的黑色鈕扣。" },
      ],
    },
    {
      id: "storage",
      name: "儲藏室",
      seconds: 15,
      spots: [
        {
          id: "pantry", x: 27, y: 44, clue: "bag",
          title: "食物櫃",
          text: "塑膠袋擋不住鼠牙，食物要放密封硬盒。",
          source: "環境部「不讓鼠吃」：食物密封保存",
        },
        {
          id: "clutter", x: 82, y: 92, clue: "nest",
          title: "雜物堆",
          text: "久放的紙箱與舊衣，是老鼠的現成床墊。",
          source: "環境部「不讓鼠住」：減少雜物堆積",
        },
      ],
      decoys: [
        { x: 17, y: 66, shape: "can", text: "罐頭密封得很好，老鼠咬不開。" },
        { x: 62, y: 93, shape: "dot", text: "只是一團黑色毛線。" },
      ],
    },
  ],

  quiz: [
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

  titles: [
    { min: 5, name: "鼠跡神探", sub: "老鼠在你家無處可躲！" },
    { min: 3, name: "細心屋主", sub: "差一點就全抓到了。" },
    { min: 0, name: "老鼠的好房東", sub: "但你現在知道了！" },
  ],

  // 疾管署「防鼠三不」：不讓鼠來、不讓鼠住、不讓鼠吃
  tips: [
    { head: "不讓鼠吃", body: "食物密封保存，廚餘桶加蓋、當天清。" },
    { head: "不讓鼠住", body: "清掉雜物堆，定期清冰箱後與櫃底。" },
    { head: "不讓鼠來", body: "10 元硬幣大的洞與管線縫都要封好。" },
  ],

  safety: "看到鼠糞別直接掃或吸！先戴口罩、手套並開窗，噴稀釋漂白水（100cc 加 1 公升水），等 5 分鐘再擦掉。",

  sources: [
    { name: "衛生福利部（疾管署）：防鼠三不、鼠類排泄物清理", url: "https://mohw.gov.tw/cp-16-59150-1.html" },
    { name: "自由時報：環境部提醒老鼠可鑽 2 公分縫隙", url: "https://news.ltn.com.tw/news/Taipei/breakingnews/5451387" },
    { name: "聯合新聞網：環境部防鼠提醒", url: "https://udn.com/news/story/7266/9411574" },
    { name: "NOWnews：清理鼠糞勿用掃把、吸塵器", url: "https://www.nownews.com/news/6781934" },
  ],
};
