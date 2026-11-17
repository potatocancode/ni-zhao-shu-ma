// 場景插畫：扁平風格 SVG，viewBox 300×400（與場景 3:4 比例一致）。
// data.js 的百分比座標換算：x% × 3、y% × 4。可疑點的痕跡另外由 CSS 疊在上面。
(() => {
  const OL = "#5b4636"; // 外框線色
  const svg = (inner, vb = "0 0 300 400") =>
    `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">${inner}</svg>`;

  const floor = (fill, seam) => `
    <rect y="352" width="300" height="48" fill="${fill}"/>
    <path d="M0 368H300M0 384H300" stroke="${seam}" stroke-width="1.5"/>
    <path d="M60 352V368M170 352V368M250 352V368M20 368V384M120 368V384M210 368V384M80 384V400M190 384V400M280 384V400" stroke="${seam}" stroke-width="1.5"/>`;

  const kitchen = svg(`
    <rect width="300" height="400" fill="#f3e7d3"/>
    ${floor("#c99e6e", "#b0855a")}
    <rect x="0" y="344" width="300" height="8" fill="#e2d3bc"/>
    <!-- 吊燈 -->
    <path d="M232 0V22" stroke="${OL}" stroke-width="2"/>
    <path d="M216 40Q232 18 248 40Z" fill="#e0742d" stroke="${OL}" stroke-width="2"/>
    <ellipse cx="232" cy="42" rx="5" ry="3" fill="#ffe6a8"/>
    <!-- 吊櫃 -->
    <rect x="15" y="48" width="150" height="64" rx="4" fill="#8fb3a8" stroke="${OL}" stroke-width="2"/>
    <path d="M90 48V112" stroke="${OL}" stroke-width="2"/>
    <circle cx="82" cy="98" r="3" fill="${OL}"/><circle cx="98" cy="98" r="3" fill="${OL}"/>
    <!-- 磁磚牆面 -->
    <rect x="12" y="112" width="162" height="84" fill="#e8efe9"/>
    <path d="M12 133H174M12 154H174M12 175H174M39 112V196M66 112V196M93 112V196M120 112V196M147 112V196" stroke="#cfdcd3" stroke-width="1.5"/>
    <!-- 掛勾與廚具 -->
    <path d="M30 124H150" stroke="${OL}" stroke-width="2.5"/>
    <path d="M48 124V150" stroke="${OL}" stroke-width="2"/><ellipse cx="48" cy="155" rx="7" ry="5" fill="#b9b3a8" stroke="${OL}" stroke-width="2"/>
    <path d="M70 124V146" stroke="${OL}" stroke-width="2"/><rect x="64" y="146" width="12" height="14" rx="2" fill="#b9b3a8" stroke="${OL}" stroke-width="2"/>
    <!-- 流理台 -->
    <rect x="10" y="196" width="166" height="12" rx="3" fill="#e9e2d6" stroke="${OL}" stroke-width="2"/>
    <path d="M118 196V178Q118 170 126 170H134" fill="none" stroke="${OL}" stroke-width="3"/>
    <path d="M100 196H150" stroke="#9aa4a8" stroke-width="3"/>
    <!-- 水壺 -->
    <path d="M28 196V182Q28 172 42 172Q56 172 56 182V196Z" fill="#e0742d" stroke="${OL}" stroke-width="2"/>
    <path d="M56 180L64 176" stroke="${OL}" stroke-width="2.5"/>
    <path d="M36 172Q42 164 48 172" fill="none" stroke="${OL}" stroke-width="2"/>
    <!-- 下櫃 -->
    <rect x="18" y="208" width="150" height="136" fill="#8fb3a8" stroke="${OL}" stroke-width="2"/>
    <path d="M93 208V344" stroke="${OL}" stroke-width="2"/>
    <rect x="82" y="228" width="5" height="22" rx="2" fill="${OL}"/><rect x="99" y="228" width="5" height="22" rx="2" fill="${OL}"/>
    <rect x="18" y="336" width="150" height="8" fill="#6f8f85"/>
    <!-- 冰箱 -->
    <rect x="204" y="80" width="80" height="264" rx="8" fill="#f4f4ef" stroke="${OL}" stroke-width="2"/>
    <path d="M204 170H284" stroke="${OL}" stroke-width="2"/>
    <rect x="212" y="118" width="5" height="36" rx="2" fill="#9aa4a8"/>
    <rect x="212" y="184" width="5" height="50" rx="2" fill="#9aa4a8"/>
    <rect x="252" y="96" width="22" height="26" fill="#fff" stroke="${OL}" stroke-width="1.5" transform="rotate(6 263 109)"/>
    <path d="M256 112l5-8 5 6 4-4" fill="none" stroke="#e0742d" stroke-width="1.5" transform="rotate(6 263 109)"/>
    <rect x="208" y="338" width="72" height="6" fill="#d8d8d0"/>
  `);

  const living = svg(`
    <rect width="300" height="400" fill="#efe3d0"/>
    <path d="M20 0V344M60 0V344M100 0V344M140 0V344M180 0V344M220 0V344M260 0V344" stroke="#e8dac4" stroke-width="10"/>
    ${floor("#b98b5e", "#a17650")}
    <rect x="0" y="342" width="300" height="10" fill="#e2d3bc" stroke="${OL}" stroke-width="1.5"/>
    <!-- 地毯 -->
    <ellipse cx="100" cy="374" rx="94" ry="16" fill="#e7c9a0" stroke="${OL}" stroke-width="2"/>
    <ellipse cx="100" cy="374" rx="70" ry="10" fill="none" stroke="#d4ae7e" stroke-width="2"/>
    <!-- 窗戶與窗簾 -->
    <rect x="34" y="48" width="100" height="96" fill="#bfd8e2" stroke="${OL}" stroke-width="2"/>
    <path d="M84 48V144M34 96H134" stroke="${OL}" stroke-width="2"/>
    <path d="M44 60L60 76M100 60L118 78" stroke="#fff" stroke-width="3" opacity=".7"/>
    <path d="M24 40H144" stroke="${OL}" stroke-width="3"/>
    <path d="M26 42H44Q40 100 46 152H26Z" fill="#e7a86b" stroke="${OL}" stroke-width="2"/>
    <path d="M142 42H124Q128 100 122 152H142Z" fill="#e7a86b" stroke="${OL}" stroke-width="2"/>
    <!-- 掛畫 -->
    <rect x="160" y="64" width="44" height="34" fill="#fff8ec" stroke="${OL}" stroke-width="2"/>
    <path d="M164 92L176 78L186 88L192 82L200 92Z" fill="#8fb3a8"/>
    <circle cx="192" cy="74" r="4" fill="#e0742d"/>
    <!-- 電視 -->
    <rect x="216" y="150" width="68" height="64" rx="4" fill="#3b3734" stroke="${OL}" stroke-width="2"/>
    <rect x="222" y="156" width="56" height="50" rx="2" fill="#4c5a63"/>
    <path d="M230 164L244 160" stroke="#7b8b94" stroke-width="3"/>
    <rect x="244" y="214" width="12" height="10" fill="${OL}"/>
    <!-- 電視櫃 -->
    <rect x="214" y="224" width="76" height="112" rx="3" fill="#c69c6d" stroke="${OL}" stroke-width="2"/>
    <path d="M214 262H290M214 300H290" stroke="${OL}" stroke-width="2"/>
    <circle cx="252" cy="243" r="3" fill="${OL}"/><circle cx="252" cy="281" r="3" fill="${OL}"/><circle cx="252" cy="318" r="3" fill="${OL}"/>
    <rect x="220" y="336" width="6" height="6" fill="${OL}"/><rect x="278" y="336" width="6" height="6" fill="${OL}"/>
    <!-- 沙發 -->
    <rect x="22" y="232" width="154" height="56" rx="14" fill="#d9825b" stroke="${OL}" stroke-width="2"/>
    <path d="M99 238V284" stroke="#b9663f" stroke-width="2"/>
    <rect x="14" y="278" width="170" height="40" rx="8" fill="#c96f48" stroke="${OL}" stroke-width="2"/>
    <rect x="6" y="256" width="24" height="70" rx="10" fill="#d9825b" stroke="${OL}" stroke-width="2"/>
    <rect x="168" y="256" width="24" height="70" rx="10" fill="#d9825b" stroke="${OL}" stroke-width="2"/>
    <rect x="16" y="326" width="6" height="16" fill="${OL}"/><rect x="176" y="326" width="6" height="16" fill="${OL}"/>
    <rect x="132" y="244" width="30" height="26" rx="6" fill="#f3d27a" stroke="${OL}" stroke-width="2" transform="rotate(-8 147 257)"/>
    <!-- 盆栽 -->
    <path d="M196 342L200 312H214L218 342Z" fill="#b5654a" stroke="${OL}" stroke-width="2"/>
    <path d="M207 312Q196 290 186 288Q196 300 204 312M207 312Q208 284 214 274Q214 294 208 312M207 312Q222 296 230 296Q220 306 210 312" fill="#7aa86b" stroke="${OL}" stroke-width="1.5"/>
  `);

  const storage = svg(`
    <rect width="300" height="400" fill="#e6dccb"/>
    ${floor("#b49a7a", "#9e8566")}
    <rect x="0" y="344" width="300" height="8" fill="#d6c8b1"/>
    <!-- 燈泡 -->
    <path d="M160 0V26" stroke="${OL}" stroke-width="2"/>
    <circle cx="160" cy="44" r="40" fill="#fff3c9" opacity=".45"/>
    <rect x="154" y="26" width="12" height="8" fill="#9aa4a8" stroke="${OL}" stroke-width="1.5"/>
    <circle cx="160" cy="42" r="9" fill="#ffe6a8" stroke="${OL}" stroke-width="1.5"/>
    <!-- 食物櫃 -->
    <rect x="18" y="56" width="126" height="290" fill="#d8c3a0" stroke="${OL}" stroke-width="2"/>
    <rect x="26" y="62" width="110" height="278" fill="#cbb48c"/>
    <rect x="18" y="110" width="126" height="7" fill="#b8956a" stroke="${OL}" stroke-width="1.5"/>
    <rect x="18" y="190" width="126" height="7" fill="#b8956a" stroke="${OL}" stroke-width="1.5"/>
    <rect x="18" y="270" width="126" height="7" fill="#b8956a" stroke="${OL}" stroke-width="1.5"/>
    <!-- 上層：罐子、穀片、米袋 -->
    <rect x="30" y="84" width="18" height="26" rx="3" fill="#f5efe2" stroke="${OL}" stroke-width="1.5"/><rect x="30" y="80" width="18" height="6" fill="#e0742d" stroke="${OL}" stroke-width="1.5"/>
    <rect x="56" y="72" width="24" height="38" fill="#e8c35a" stroke="${OL}" stroke-width="1.5"/><path d="M60 86H76" stroke="${OL}" stroke-width="1.5"/>
    <rect x="88" y="88" width="16" height="22" rx="3" fill="#f5efe2" stroke="${OL}" stroke-width="1.5"/><rect x="88" y="84" width="16" height="6" fill="#8fb3a8" stroke="${OL}" stroke-width="1.5"/>
    <path d="M112 110V86Q112 78 124 78Q136 78 136 86V110Z" fill="#efe7d6" stroke="${OL}" stroke-width="1.5"/>
    <!-- 中層：罐頭、瓶子（中間留給被咬破的零食袋） -->
    <rect x="28" y="166" width="20" height="24" rx="2" fill="#c0c5c9" stroke="${OL}" stroke-width="1.5"/>
    <rect x="30" y="146" width="16" height="20" rx="2" fill="#c0c5c9" stroke="${OL}" stroke-width="1.5"/>
    <path d="M110 190V160Q110 152 114 150V140H120V150Q124 152 124 160V190Z" fill="#9cc08a" stroke="${OL}" stroke-width="1.5"/>
    <rect x="126" y="168" width="14" height="22" fill="#e0742d" stroke="${OL}" stroke-width="1.5"/>
    <!-- 下層：面紙、玻璃罐（左側留給罐頭干擾物） -->
    <rect x="70" y="246" width="38" height="24" rx="2" fill="#f5efe2" stroke="${OL}" stroke-width="1.5"/><path d="M82 246Q89 238 96 246" fill="#fff" stroke="${OL}" stroke-width="1.5"/>
    <rect x="116" y="248" width="20" height="22" rx="4" fill="#d9ece6" stroke="${OL}" stroke-width="1.5"/>
    <!-- 最下層：籃子 -->
    <rect x="34" y="300" width="94" height="40" rx="4" fill="#c69c6d" stroke="${OL}" stroke-width="2"/>
    <path d="M34 313H128M34 326H128" stroke="#a87e52" stroke-width="2"/>
    <!-- 掃把 -->
    <path d="M168 96L172 304" stroke="#b9a47a" stroke-width="6"/>
    <path d="M160 300H184L192 338H152Z" fill="#d9b866" stroke="${OL}" stroke-width="2"/>
    <path d="M160 312L158 336M168 312L167 336M176 312L177 336M182 312L185 336" stroke="#b39445" stroke-width="1.5"/>
    <!-- 雜物堆 -->
    <rect x="188" y="290" width="56" height="58" fill="#c8a272" stroke="${OL}" stroke-width="2"/>
    <path d="M188 304H244" stroke="#e8d7a6" stroke-width="6"/>
    <rect x="242" y="278" width="50" height="70" fill="#d4b083" stroke="${OL}" stroke-width="2"/>
    <path d="M267 278V348" stroke="#e8d7a6" stroke-width="6"/>
    <rect x="202" y="238" width="66" height="52" fill="#c8a272" stroke="${OL}" stroke-width="2"/>
    <path d="M202 238L190 222L214 230M268 238L282 220L258 230" fill="#d4b083" stroke="${OL}" stroke-width="2"/>
    <path d="M214 232Q232 214 252 232Q240 246 222 244Z" fill="#8fb3a8" stroke="${OL}" stroke-width="1.5"/>
    <path d="M198 290Q206 300 200 316" fill="none" stroke="#e7a86b" stroke-width="5"/>
  `);

  const intro = svg(`
    <ellipse cx="120" cy="216" rx="116" ry="12" fill="#cfe0bf"/>
    <rect x="162" y="32" width="22" height="44" fill="#b5654a" stroke="${OL}" stroke-width="2.5"/>
    <path d="M16 104L120 26L224 104Z" fill="#c8664b" stroke="${OL}" stroke-width="2.5"/>
    <rect x="34" y="100" width="172" height="114" fill="#f6e9d3" stroke="${OL}" stroke-width="2.5"/>
    <rect x="52" y="120" width="44" height="40" fill="#ffe3a3" stroke="${OL}" stroke-width="2.5"/>
    <path d="M74 120V160M52 140H96" stroke="${OL}" stroke-width="2"/>
    <rect x="144" y="120" width="44" height="40" fill="#ffe3a3" stroke="${OL}" stroke-width="2.5"/>
    <path d="M166 120V160M144 140H188" stroke="${OL}" stroke-width="2"/>
    <rect x="100" y="152" width="40" height="62" rx="3" fill="#8fb3a8" stroke="${OL}" stroke-width="2.5"/>
    <circle cx="132" cy="186" r="3" fill="${OL}"/>
    <path class="intro-tail" d="M140 212Q156 214 160 204Q164 196 172 200" fill="none" stroke="#b59c94" stroke-width="3.5"/>
    <path d="M170 214A15 15 0 0 1 200 214Z" fill="#14100d" stroke="${OL}" stroke-width="2"/>
    <g class="intro-eyes"><circle cx="180" cy="207" r="3" fill="#f5c451"/><circle cx="190" cy="207" r="3" fill="#f5c451"/><circle cx="181" cy="206" r="1" fill="#fff"/><circle cx="191" cy="206" r="1" fill="#fff"/></g>
  `, "0 0 240 232");

  // 老鼠：側面朝右
  const rat = svg(`
    <path d="M30 40C14 46 10 28 2 34" fill="none" stroke="#b59c94" stroke-width="3.5"/>
    <ellipse cx="58" cy="38" rx="32" ry="17" fill="#8e8781" stroke="${OL}" stroke-width="2"/>
    <ellipse cx="62" cy="46" rx="20" ry="7" fill="#b3aca6"/>
    <ellipse cx="90" cy="34" rx="18" ry="14" fill="#8e8781" stroke="${OL}" stroke-width="2"/>
    <path d="M100 28Q114 34 106 42Q100 44 96 40" fill="#8e8781" stroke="${OL}" stroke-width="2"/>
    <circle cx="84" cy="19" r="9" fill="#8e8781" stroke="${OL}" stroke-width="2"/>
    <circle cx="84" cy="19" r="5" fill="#f2b8b0"/>
    <circle cx="96" cy="30" r="2.6" fill="#222"/>
    <circle cx="110" cy="35" r="2.6" fill="#e58c8a"/>
    <path d="M104 38L116 34M104 39L117 41" stroke="${OL}" stroke-width="1"/>
    <ellipse cx="44" cy="54" rx="6" ry="3" fill="#f2b8b0"/><ellipse cx="76" cy="54" rx="6" ry="3" fill="#f2b8b0"/>
  `, "0 0 120 60");

  // 第三關情境圖示與介面圖示（同一套外框線風格）
  const icon = (inner) => svg(inner, "0 0 64 64");
  const icons = {
    cookie: icon(`
      <path d="M32 6A26 26 0 1 0 58 32A8 8 0 0 1 48 24A8 8 0 0 1 40 14A8 8 0 0 1 32 6Z" fill="#d9a35b" stroke="${OL}" stroke-width="2.5"/>
      <circle cx="22" cy="24" r="3.5" fill="${OL}"/><circle cx="36" cy="36" r="3.5" fill="${OL}"/>
      <circle cx="20" cy="42" r="3" fill="${OL}"/><circle cx="44" cy="46" r="3" fill="${OL}"/><circle cx="30" cy="16" r="2.5" fill="${OL}"/>`),
    bin: icon(`
      <path d="M26 10H38" stroke="${OL}" stroke-width="3"/>
      <rect x="12" y="14" width="40" height="8" rx="3" fill="#6f8f85" stroke="${OL}" stroke-width="2.5"/>
      <path d="M16 22H48L44 56H20Z" fill="#8fb3a8" stroke="${OL}" stroke-width="2.5"/>
      <path d="M26 28V50M32 28V50M38 28V50" stroke="#6f8f85" stroke-width="2.5"/>`),
    hole: icon(`
      <rect x="4" y="6" width="56" height="42" fill="#efe3d0"/>
      <rect x="4" y="46" width="56" height="8" fill="#e2d3bc" stroke="${OL}" stroke-width="2"/>
      <rect x="4" y="54" width="56" height="6" fill="#c99e6e"/>
      <path d="M22 54A10 10 0 0 1 42 54Z" fill="#14100d" stroke="${OL}" stroke-width="2"/>
      <circle cx="47" cy="57" r="1.6" fill="#9c8461"/><circle cx="51" cy="56" r="1.2" fill="#9c8461"/>`),
    soundOff: icon(`
      <path d="M10 26H20L32 14V50L20 38H10Z" fill="currentColor"/>
      <path d="M42 24L56 40M56 24L42 40" stroke="currentColor" stroke-width="4"/>`),
    soundOn: icon(`
      <path d="M10 26H20L32 14V50L20 38H10Z" fill="currentColor"/>
      <path d="M40 24Q46 32 40 40M46 18Q56 32 46 46" fill="none" stroke="currentColor" stroke-width="4"/>`),
    warn: icon(`
      <path d="M32 6L60 56H4Z" fill="#f5c451" stroke="${OL}" stroke-width="3"/>
      <path d="M32 24V40" stroke="${OL}" stroke-width="5"/><circle cx="32" cy="48" r="3" fill="${OL}"/>`),
  };

  window.SCENES = { kitchen, living, storage, intro, rat, icons };
})();
