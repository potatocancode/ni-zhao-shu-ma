// 搶答簡報：→ / 空白鍵 / 點擊 下一頁，← 上一頁，F 全螢幕，Home 回封面
(function () {
  const Q = window.QUIZ;
  const S = window.SCENES || { icons: {}, rat: "" };
  const stage = document.getElementById("stage");
  const LETTERS = ["A", "B", "C", "D"];
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // **重點字** → 螢光筆標示
  const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<em class="hl">$1</em>');
  const ICONS = Object.assign({}, S.icons, window.QUIZ_ICONS || {});

  // 投影片清單：封面、每題（題目、答案）、結尾
  const slides = [{ type: "cover" }];
  Q.questions.forEach((q, i) => {
    slides.push({ type: "q", i, reveal: false });
    slides.push({ type: "q", i, reveal: true });
  });
  slides.push({ type: "end" });

  const tape = `<div class="tape"></div>`;
  const pageNo = (n) => `<div class="page-no">${n + 1} / ${slides.length}</div>`;

  function cover() {
    return `${tape}
      <div class="cover">
        <div class="cover-rat">${S.rat}</div>
        <h1>${esc(Q.title)}</h1>
        <p class="cover-sub">${esc(Q.subtitle)}</p>
        <p class="cover-meta">共 ${Q.questions.length} 題・${esc(Q.rule)}</p>
      </div>`;
  }

  function question(s) {
    const q = Q.questions[s.i];
    const opts = q.options.slice(0, 4);
    const icon = q.icon && ICONS[q.icon] ? `<div class="q-icon">${ICONS[q.icon]}</div>` : "";
    return `${tape}
      <header class="q-head">
        <span class="q-no">第 ${s.i + 1} 題</span><span class="q-total"> / ${Q.questions.length}</span>
        <span class="q-state">${s.reveal ? "揭曉答案" : "搶答開始"}</span>
      </header>
      <section class="q-body">
        ${icon}
        <h2 class="q-prompt${q.prompt.replace(/\*/g, "").length > 22 ? " long" : ""}">${rich(q.prompt)}</h2>
      </section>
      <div class="opts opts-${opts.length}">
        ${opts.map((o, k) => `
          <div class="opt${s.reveal ? (o.correct ? " right" : " dim") : ""}">
            <span class="opt-letter">${s.reveal && o.correct ? "✓" : LETTERS[k]}</span>
            <span class="opt-text">${esc(o.text)}</span>
          </div>`).join("")}
      </div>
      <div class="explain${s.reveal ? " show" : ""}">
        <p class="explain-text${q.explain.length > 30 ? " long" : ""}"><b>正解 ${LETTERS[opts.findIndex((o) => o.correct)] || ""}</b>${esc(q.explain)}</p>
        ${q.source ? `<p class="explain-src">資料來源：${esc(q.source)}</p>` : ""}
      </div>`;
  }

  function ending() {
    const e = Q.ending;
    return `${tape}
      <div class="end">
        <div class="end-main">
          <h2>${esc(e.heading)}</h2>
          <ul class="tips">${e.tips.map((t) => `<li><b>${esc(t.head)}</b>${esc(t.body)}</li>`).join("")}</ul>
        </div>
        <div class="end-qr">
          <img src="qr.png" alt="遊戲 QR Code">
          <p>${esc(e.qrText)}</p>
          <small>${esc(e.url)}</small>
        </div>
      </div>`;
  }

  let cur = 0;
  function show(n) {
    cur = Math.max(0, Math.min(slides.length - 1, n));
    const s = slides[cur];
    stage.className = "slide-" + s.type;
    stage.innerHTML = (s.type === "cover" ? cover() : s.type === "end" ? ending() : question(s)) + pageNo(cur);
    history.replaceState(null, "", "#" + (cur + 1));
  }

  function fit() {
    const k = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.transform = `translate(-50%, -50%) scale(${k})`;
  }

  document.addEventListener("keydown", (e) => {
    if (["ArrowRight", "PageDown", " ", "Enter"].includes(e.key)) { e.preventDefault(); show(cur + 1); }
    else if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); show(cur - 1); }
    else if (e.key === "Home") show(0);
    else if (e.key === "End") show(slides.length - 1);
    else if (e.key === "f" || e.key === "F") {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen?.();
    }
  });
  document.addEventListener("click", () => show(cur + 1));
  document.addEventListener("contextmenu", (e) => { e.preventDefault(); show(cur - 1); });
  addEventListener("resize", fit);
  addEventListener("hashchange", () => show((parseInt(location.hash.slice(1), 10) || 1) - 1));

  fit();
  show((parseInt(location.hash.slice(1), 10) || 1) - 1);
})();
