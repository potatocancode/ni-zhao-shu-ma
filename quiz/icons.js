// 搶答簡報專用圖示（64×64，沿用遊戲插畫的描邊色 #5b4636）
// 遊戲原本的圖示（cookie / bin / hole / warn）也能直接用
(function () {
  const OL = "#5b4636";
  const icon = (inner) =>
    `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">${inner}</svg>`;

  window.QUIZ_ICONS = {
    // 盾牌：防鼠三不
    shield: icon(`
      <path d="M32 5L54 13V30C54 44 44 54 32 59C20 54 10 44 10 30V13Z" fill="#5db37e" stroke="${OL}" stroke-width="2.5"/>
      <path d="M32 11L48 17V30C48 41 41 49 32 53Z" fill="#7cc795"/>
      <text x="32" y="41" text-anchor="middle" font-family="Noto Sans TC, sans-serif" font-weight="900" font-size="24" fill="#fff8ea" stroke="${OL}" stroke-width="1.2" paint-order="stroke">3</text>`),
    // 門牙：老鼠的兩顆大門牙
    teeth: icon(`
      <circle cx="13" cy="14" r="9" fill="#8e8781" stroke="${OL}" stroke-width="2.5"/><circle cx="13" cy="14" r="5" fill="#f2b8b0"/>
      <circle cx="51" cy="14" r="9" fill="#8e8781" stroke="${OL}" stroke-width="2.5"/><circle cx="51" cy="14" r="5" fill="#f2b8b0"/>
      <path d="M32 12C47 12 54 22 54 32C54 42 44 48 32 48C20 48 10 42 10 32C10 22 17 12 32 12Z" fill="#a19a93" stroke="${OL}" stroke-width="2.5"/>
      <circle cx="23" cy="28" r="3" fill="${OL}"/><circle cx="41" cy="28" r="3" fill="${OL}"/>
      <ellipse cx="32" cy="37" rx="4" ry="3" fill="#e58c8a" stroke="${OL}" stroke-width="1.5"/>
      <path d="M27 43H31.5V57C31.5 59 27 59 27 57Z" fill="#f3dc8e" stroke="${OL}" stroke-width="2"/>
      <path d="M32.5 43H37V57C37 59 32.5 59 32.5 57Z" fill="#f3dc8e" stroke="${OL}" stroke-width="2"/>
      <path d="M12 34L2 32M12 38L3 40M52 34L62 32M52 38L61 40" stroke="${OL}" stroke-width="1.5"/>`),
    // 病毒
    virus: icon(`
      <g stroke="${OL}" stroke-width="2.5">
        <path d="M32 8V16M32 48V56M8 32H16M48 32H56M15 15L21 21M43 43L49 49M49 15L43 21M21 43L15 49"/>
      </g>
      <g fill="#5db37e" stroke="${OL}" stroke-width="2"><circle cx="32" cy="7" r="3.5"/><circle cx="32" cy="57" r="3.5"/><circle cx="7" cy="32" r="3.5"/><circle cx="57" cy="32" r="3.5"/><circle cx="14" cy="14" r="3.5"/><circle cx="50" cy="50" r="3.5"/><circle cx="50" cy="14" r="3.5"/><circle cx="14" cy="50" r="3.5"/></g>
      <circle cx="32" cy="32" r="17" fill="#7cc795" stroke="${OL}" stroke-width="2.5"/>
      <circle cx="26" cy="28" r="3.5" fill="#4b9a68"/><circle cx="37" cy="36" r="4.5" fill="#4b9a68"/><circle cx="36" cy="24" r="2" fill="#4b9a68"/>`),
    // 放大鏡＋問號：真假老鼠
    magnifier: icon(`
      <path d="M40 40L56 56" stroke="${OL}" stroke-width="8"/>
      <path d="M40 40L56 56" stroke="#c98a4b" stroke-width="4"/>
      <circle cx="26" cy="26" r="19" fill="#e9f1f0" stroke="${OL}" stroke-width="3"/>
      <path d="M19 21C19 14 33 14 33 21C33 26 26 26 26 31" fill="none" stroke="#e05a47" stroke-width="3.5"/>
      <circle cx="26" cy="37" r="2.2" fill="#e05a47"/>`),
    // 日曆：年份題
    calendar: icon(`
      <rect x="8" y="12" width="48" height="44" rx="6" fill="#fff8ea" stroke="${OL}" stroke-width="2.5"/>
      <path d="M8 18C8 15 11 12 14 12H50C53 12 56 15 56 18V25H8Z" fill="#e05a47" stroke="${OL}" stroke-width="2.5"/>
      <path d="M20 7V17M44 7V17" stroke="${OL}" stroke-width="3"/>
      <text x="32" y="49" text-anchor="middle" font-family="Noto Sans TC, sans-serif" font-weight="900" font-size="20" fill="${OL}">?</text>`),
  };
})();
