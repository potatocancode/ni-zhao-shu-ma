(() => {
  "use strict";

  const D = window.GAME_DATA;
  const app = document.getElementById("app");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TOTAL = D.rooms.reduce((n, r) => n + r.spots.length, 0);
  const HINT_AFTER_MS = 8000;
  const CARD_AUTO_CLOSE_MS = 4000;
  const MISS_COOLDOWN_MS = 500;

  const state = {
    muted: true,
    found: new Set(),
    quizCorrect: 0,
    roomIdx: 0,
    busy: false,
    lockUntil: 0,
    lastProgress: 0,
    hintShown: false,
    startedAt: 0,
  };

  // ---------- 計時器：以 performance.now 累加，可暫停 ----------
  // 每幀最多累加 100ms，切到背景分頁或手機鎖屏時不會被「偷走」時間。
  const timer = { total: 0, elapsed: 0, last: 0, running: false, raf: 0, onTick: null, onEnd: null };

  function startTimer(seconds, onTick, onEnd) {
    stopTimer();
    Object.assign(timer, {
      total: seconds * 1000, elapsed: 0, last: performance.now(),
      running: true, onTick, onEnd,
    });
    timer.raf = requestAnimationFrame(loop);
  }
  function loop(now) {
    if (timer.running) timer.elapsed += Math.min(now - timer.last, 100);
    timer.last = now;
    const left = Math.max(0, timer.total - timer.elapsed);
    if (timer.onTick) timer.onTick(left);
    if (left <= 0) {
      const end = timer.onEnd;
      stopTimer();
      if (end) end();
      return;
    }
    timer.raf = requestAnimationFrame(loop);
  }
  function pauseTimer() { timer.running = false; }
  function resumeTimer() { timer.last = performance.now(); timer.running = true; }
  function stopTimer() {
    cancelAnimationFrame(timer.raf);
    timer.running = false;
    timer.onTick = timer.onEnd = null;
  }

  // ---------- 音效（WebAudio 合成，色塊版不需要音檔） ----------
  let actx = null;
  function unlockAudio() {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === "suspended") actx.resume();
    } catch (e) { actx = null; }
  }
  function sfx(kind) {
    if (state.muted || !actx) return;
    const presets = {
      squeak: [1800, 2600, 0.12, "square"],
      good: [660, 990, 0.18, "triangle"],
      bad: [260, 180, 0.2, "sawtooth"],
      miss: [320, 300, 0.06, "sine"],
    };
    const [f1, f2, dur, type] = presets[kind];
    const t = actx.currentTime;
    const o = actx.createOscillator();
    const g = actx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f1, t);
    o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.08, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(actx.destination);
    o.start(t);
    o.stop(t + dur);
  }
  const muteBtn = () =>
    `<button class="mute" data-action="mute" aria-pressed="${!state.muted}" aria-label="${state.muted ? "開啟音效" : "關閉音效"}">${window.SCENES.icons[state.muted ? "soundOff" : "soundOn"]}</button>`;

  document.addEventListener("click", (e) => {
    const b = e.target.closest('[data-action="mute"]');
    if (!b) return;
    e.stopPropagation();
    state.muted = !state.muted;
    unlockAudio();
    b.outerHTML = muteBtn();
  });

  // ---------- 第一關：誰住在你家？ ----------
  function renderIntro() {
    stopTimer();
    app.innerHTML = `
      <section class="screen intro">
        <div class="topbar">${muteBtn()}</div>
        <h1 class="logo">你找鼠嗎</h1>
        <div class="house">${window.SCENES.intro}</div>
        <p class="tagline">除了你之外，<br>這間房子可能還住著其他房客……</p>
        <button class="btn primary big" id="start">開始調查</button>
        <p class="meta">花兩分鐘，找出家裡 5 個老鼠藏身處</p>
      </section>`;
    document.getElementById("start").addEventListener("click", () => {
      unlockAudio();
      resetGame();
      renderRoom(0);
    });
  }

  function resetGame() {
    state.found = new Set();
    state.quizCorrect = 0;
    state.startedAt = performance.now();
  }

  // ---------- 第二關：尋找老鼠的藏身處 ----------
  function renderRoom(i) {
    const room = D.rooms[i];
    Object.assign(state, { roomIdx: i, busy: false, lockUntil: 0, lastProgress: 0, hintShown: false });

    app.innerHTML = `
      <header class="hud">
        <div class="hud-row">
          <span class="stage">第二關・${room.name} <small>${i + 1}/${D.rooms.length}</small></span>
          <span class="count">找到 <b id="found">${state.found.size}</b> / ${TOTAL}</span>
          ${muteBtn()}
        </div>
        <div class="timebar" role="progressbar" aria-label="剩餘時間"><div class="timefill" id="tf"></div></div>
        <p class="instr">點出老鼠留下的痕跡</p>
      </header>
      <div class="scene-wrap">
        <div class="scene" id="scene" role="group" aria-label="${room.name}">
          <div class="art">${window.SCENES[room.id]}</div>
          ${room.decoys.map((d, k) => `
            <button class="decoy" data-k="${k}" style="left:${d.x}%;top:${d.y}%" aria-label="可疑的東西"><span class="shape shape-${d.shape}"></span></button>`).join("")}
          ${room.spots.map((s) => `
            <button class="spot" data-id="${s.id}" style="left:${s.x}%;top:${s.y}%" aria-label="可疑的東西"><span class="clue clue-${s.clue}"></span></button>`).join("")}
        </div>
      </div>`;

    const scene = document.getElementById("scene");
    const tf = document.getElementById("tf");
    scene.addEventListener("click", (e) => onSceneClick(e, scene));

    startTimer(room.seconds, (left) => {
      tf.style.width = (left / timer.total) * 100 + "%";
      tf.classList.toggle("warn", left <= 5000);
      if (!state.hintShown && timer.elapsed - state.lastProgress > HINT_AFTER_MS) {
        const next = scene.querySelector(".spot:not(.found)");
        if (next) next.classList.add("hint");
        state.hintShown = true;
      }
    }, () => roomTimeUp(scene));
  }

  function onSceneClick(e, scene) {
    if (state.busy) return;
    const spotEl = e.target.closest(".spot");
    if (spotEl) {
      if (!spotEl.classList.contains("found")) foundSpot(spotEl, scene);
      return;
    }
    if (performance.now() < state.lockUntil) return;
    state.lockUntil = performance.now() + MISS_COOLDOWN_MS;
    const decoyEl = e.target.closest(".decoy");
    const room = D.rooms[state.roomIdx];
    const text = decoyEl ? room.decoys[decoyEl.dataset.k].text : "這裡很乾淨～";
    sfx("miss");
    toast(scene, e, decoyEl, text);
  }

  function toast(scene, e, anchor, text) {
    const rect = scene.getBoundingClientRect();
    let x, y;
    if (anchor || e.detail === 0) {
      const el = anchor || e.target;
      const r = el.getBoundingClientRect();
      x = r.left + r.width / 2; y = r.top + r.height / 2;
    } else {
      x = e.clientX; y = e.clientY;
    }
    const t = document.createElement("div");
    t.className = "toast";
    t.textContent = text;
    t.style.left = Math.min(Math.max(((x - rect.left) / rect.width) * 100, 18), 82) + "%";
    t.style.top = ((y - rect.top) / rect.height) * 100 + "%";
    scene.appendChild(t);
    setTimeout(() => t.remove(), 1100);
  }

  function foundSpot(spotEl, scene) {
    const room = D.rooms[state.roomIdx];
    const spot = room.spots.find((s) => s.id === spotEl.dataset.id);
    state.busy = true;
    pauseTimer();
    state.found.add(spot.id);
    spotEl.classList.remove("hint");
    spotEl.classList.add("found");
    spotEl.setAttribute("aria-label", spot.title + "（已找到）");
    document.getElementById("found").textContent = state.found.size;
    sfx("squeak");

    ratRun(scene, spotEl, () => {
      showCard(spot, () => {
        state.busy = false;
        const allFound = room.spots.every((s) => state.found.has(s.id));
        if (allFound) return roomClear(scene);
        state.lastProgress = timer.elapsed;
        state.hintShown = false;
        scene.querySelectorAll(".spot.hint").forEach((el) => el.classList.remove("hint"));
        resumeTimer();
      });
    });
  }

  function ratRun(scene, spotEl, done) {
    if (reduceMotion) return done();
    const r = document.createElement("div");
    r.className = "rat";
    r.innerHTML = window.SCENES.rat;
    r.style.left = spotEl.style.left;
    r.style.top = spotEl.style.top;
    scene.appendChild(r);
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      r.remove();
      done();
    };
    r.addEventListener("animationend", finish, { once: true });
    setTimeout(finish, 1000); // 背景分頁時 animationend 可能不觸發
  }

  function showCard(spot, onClose) {
    const ov = document.createElement("div");
    ov.className = "overlay";
    ov.tabIndex = -1;
    ov.innerHTML = `
      <div class="card" role="dialog" aria-modal="true" aria-labelledby="card-title">
        <div class="card-img">${window.SCENES.rat}</div>
        <p class="card-kicker">發現藏身處！</p>
        <h2 id="card-title">${spot.title}</h2>
        <p>${spot.text}</p>
        <small>點任何地方繼續</small>
      </div>`;
    app.appendChild(ov);
    ov.focus();
    let closed = false;
    const close = () => {
      if (closed) return;
      closed = true;
      clearTimeout(t);
      ov.remove();
      onClose();
    };
    const t = setTimeout(close, CARD_AUTO_CLOSE_MS);
    ov.addEventListener("click", close);
    ov.addEventListener("keydown", (e) => {
      if (["Enter", " ", "Escape"].includes(e.key)) { e.preventDefault(); close(); }
    });
  }

  function roomClear() {
    stopTimer();
    state.busy = true;
    const last = state.roomIdx === D.rooms.length - 1;
    sheet(`<p class="sheet-title">這間房的老鼠窩全被你找到了！</p>`, null);
    setTimeout(() => goNextRoom(), last ? 1400 : 1100);
  }

  function roomTimeUp(scene) {
    state.busy = true;
    const room = D.rooms[state.roomIdx];
    const missed = room.spots.filter((s) => !state.found.has(s.id));
    missed.forEach((s) => {
      const el = scene.querySelector(`.spot[data-id="${s.id}"]`);
      el.classList.remove("hint");
      el.classList.add("missed");
      el.insertAdjacentHTML("beforeend", `<span class="missed-label">${s.title}</span>`);
    });
    const last = state.roomIdx === D.rooms.length - 1;
    sheet(`
      <p class="sheet-title">時間到！你漏掉了：</p>
      <ul class="missed-list">${missed.map((s) => `<li><b>${s.title}</b>：${s.text}</li>`).join("")}</ul>`,
      last ? "進入第三關" : "下一個房間");
  }

  function sheet(html, buttonText) {
    const s = document.createElement("div");
    s.className = "sheet";
    s.innerHTML = html + (buttonText ? `<button class="btn primary" id="sheet-next">${buttonText}</button>` : "");
    app.appendChild(s);
    if (buttonText) {
      const b = document.getElementById("sheet-next");
      b.focus();
      b.addEventListener("click", goNextRoom);
    }
  }

  function goNextRoom() {
    if (state.roomIdx + 1 < D.rooms.length) renderRoom(state.roomIdx + 1);
    else renderQuiz(0);
  }

  // ---------- 第三關：你能阻止老鼠入住嗎？ ----------
  function renderQuiz(i) {
    const q = D.quiz[i];
    const opts = q.options.slice();
    if (Math.random() < 0.5) opts.reverse(); // 正解左右隨機

    app.innerHTML = `
      <header class="hud">
        <div class="hud-row">
          <span class="stage">第三關・阻止入住 <small>${i + 1}/${D.quiz.length}</small></span>
          ${muteBtn()}
        </div>
        <div class="timebar" role="progressbar" aria-label="剩餘時間"><div class="timefill" id="tf"></div></div>
        <p class="instr">你能阻止老鼠入住嗎？</p>
      </header>
      <section class="quiz">
        <div class="situation">
          <span class="sit-icon">${window.SCENES.icons[q.icon]}</span>
          <h2>${q.prompt}</h2>
        </div>
        <div class="options">
          ${opts.map((o) => `<button class="opt" data-correct="${o.correct}">${o.text}</button>`).join("")}
        </div>
        <div class="feedback" id="fb" aria-live="polite"></div>
      </section>`;

    const tf = document.getElementById("tf");
    let answered = false;
    const answer = (btn) => {
      if (answered) return;
      answered = true;
      stopTimer();
      const correct = !!btn && btn.dataset.correct === "true";
      if (correct) state.quizCorrect++;
      sfx(correct ? "good" : "bad");
      app.querySelectorAll(".opt").forEach((b) => {
        b.disabled = true;
        if (b.dataset.correct === "true") b.classList.add("is-correct");
        else if (b === btn) b.classList.add("is-wrong");
      });
      const verdict = !btn ? "時間到！" : correct ? "答對了！" : "差一點！";
      const last = i === D.quiz.length - 1;
      document.getElementById("fb").innerHTML = `
        <p class="verdict ${correct ? "ok" : "no"}">${verdict}</p>
        <p>${q.explain}</p>
        <button class="btn primary" id="qnext">${last ? "看結果" : "下一題"}</button>`;
      const nb = document.getElementById("qnext");
      nb.focus();
      nb.addEventListener("click", () => (last ? renderResult() : renderQuiz(i + 1)));
    };
    app.querySelectorAll(".opt").forEach((b) => b.addEventListener("click", () => answer(b)));

    startTimer(10, (left) => {
      tf.style.width = (left / timer.total) * 100 + "%";
      tf.classList.toggle("warn", left <= 3000);
    }, () => answer(null));
  }

  // ---------- 第四關：揭曉結果 ----------
  function renderResult() {
    stopTimer();
    const n = state.found.size;
    const title = D.titles.find((t) => n >= t.min);
    const secs = Math.round((performance.now() - state.startedAt) / 1000);
    app.innerHTML = `
      <section class="screen result">
        <div class="topbar">${muteBtn()}</div>
        <p class="kicker">調查結果</p>
        <p class="score">你發現了 <b>${n}</b> / ${TOTAL} 處老鼠藏身處</p>
        <p class="score small">防鼠情境答對 <b>${state.quizCorrect}</b> / ${D.quiz.length} 題</p>
        <div class="badge">
          <span class="badge-name">${title.name}</span>
          <span class="badge-sub">${title.sub}</span>
        </div>
        <ul class="spot-list" aria-label="老鼠藏身處">
          ${D.rooms.flatMap((r) => r.spots).map((s) => {
            const ok = state.found.has(s.id);
            return `<li class="${ok ? "ok" : "no"}"><span aria-hidden="true">${ok ? "✓" : "✗"}</span>${s.title}<span class="sr">${ok ? "（已找到）" : "（漏掉了）"}</span></li>`;
          }).join("")}
        </ul>
        <h2 class="tips-head">記住防鼠三不</h2>
        <ol class="tips">
          ${D.tips.map((t) => `<li><b>${t.head}</b>${t.body}</li>`).join("")}
        </ol>
        <p class="safety"><span class="safety-icon">${window.SCENES.icons.warn}</span><span>${D.safety}</span></p>
        <div class="actions">
          <button class="btn primary" id="retry">再挑戰一次</button>
          <button class="btn ghost" id="home">回到首頁</button>
        </div>
        <details class="sources">
          <summary>資料來源</summary>
          <ul>${D.sources.map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${s.name}</a></li>`).join("")}</ul>
        </details>
        <p class="meta playtest">本次遊玩時間：${secs} 秒（試玩記錄用）</p>
      </section>`;
    document.getElementById("retry").addEventListener("click", () => { resetGame(); renderRoom(0); });
    document.getElementById("home").addEventListener("click", renderIntro);
  }

  renderIntro();
})();
