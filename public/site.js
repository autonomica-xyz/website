(() => {
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement, hero = $(".hero"), canvas = $("#ant");

  $$(".copy").forEach((b) => { const label = b.textContent; b.addEventListener("click", async () => {
    const pre = b.previousElementSibling, code = pre.innerText.split("\n").filter((l) => l.trim() && l[0] !== "#").join("\n");
    /* browsers only allow clipboard writes on https and localhost, so elsewhere select the code instead */
    try { await navigator.clipboard.writeText(code); b.textContent = "Copied"; }
    catch { getSelection().selectAllChildren(pre); b.textContent = "Selected"; }
    setTimeout(() => { b.textContent = label; }, 1600);
  }); });

  addEventListener("click", (e) => { const a = e.target.closest("[data-event]"); if (a) window.gtag?.("event", a.dataset.event, { category: "navigation", label: a.dataset.event }); });

  /* the header takes the colour of whatever is right below it */
  const header = $(".top"), papers = $$(".paper");
  function tint() {
    const y = header.offsetHeight + 1;
    header.classList.toggle("light", papers.some((s) => { const r = s.getBoundingClientRect(); return r.top < y && r.bottom > y; }));
  }

  /* section edges dissolve in the ant's cells */
  function edges(p) {
    $$(".edge").forEach((e) => {
      const w = e.width = Math.ceil(innerWidth / p), k = e.getContext("2d");
      e.height = 8; e.style.width = w * p + "px";
      k.fillStyle = getComputedStyle(e.parentNode).backgroundColor;
      for (let i = 0; i < w * 8; i++) if (Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1 < (((i / w | 0) + 1) / 8.5) ** 1.5) k.fillRect(i % w, i / w | 0, 1, 1);
    });
  }
  /* only the home page has an ant */
  if (!hero) {
    const fit = () => { edges(parseFloat(getComputedStyle(root).getPropertyValue("--p"))); tint(); };
    fit();
    addEventListener("resize", fit);
    addEventListener("scroll", tint, { passive: true });
    return;
  }

  /* Langton's ant. White square: turn right. Black square: turn left. Flip it, step forward.
     This nine-square start (B. Naskręcki, 26 Dec 2026, BSD-0) never settles into the usual highway. */
  const G = 160, MID = G / 2, READY = 14000, RATE = 190;
  const on = new Uint8Array(G * G), visits = new Uint16Array(G * G), last = new Int32Array(G * G).fill(-1e6);
  [[-2, 1], [2, 7], [3, 4], [3, 14], [4, 4], [4, 7], [4, 11], [5, 5], [5, 8]].forEach(([x, y]) => { on[(MID - y) * G + MID + x] = 1; });
  let ax = MID, ay = MID, dir = 0, n = 0;
  const inside = () => ax > 0 && ay > 0 && ax < G - 1 && ay < G - 1;
  function run(steps) {
    while (steps-- > 0 && inside()) {
      const i = ay * G + ax;
      dir = (dir + (on[i] ? 3 : 1)) & 3;
      on[i] ^= 1; visits[i]++; last[i] = n++;
      if (dir & 1) ax += 2 - dir; else ay += dir - 1;
    }
  }
  canvas.width = canvas.height = G;
  const ctx = canvas.getContext("2d"), img = ctx.createImageData(G, G), px = img.data;
  const red = getComputedStyle(root).getPropertyValue("--red").match(/\w\w/g).map((h) => parseInt(h, 16));
  function draw() {
    for (let i = 0, j = 0; i < G * G; i++, j += 4) {
      const hot = Math.max(0, 1 - (n - last[i]) / 1100), cold = on[i] ? .27 + .45 * Math.min(1, visits[i] / 26) : 0;
      const h = on[i] ? hot : hot * hot * .35, c = cold * (1 - h);
      px[j] = 11 + 232 * c + (red[0] - 11) * h; px[j + 1] = 10 + 226 * c + (red[1] - 10) * h; px[j + 2] = 9 + 216 * c + (red[2] - 9) * h;
      px[j + 3] = visits[i] || on[i] ? 255 : 0;
    }
    ctx.putImageData(img, 0, 0);
    $("#step").textContent = n.toLocaleString("en");
  }
  const cell = () => { const r = canvas.getBoundingClientRect(), p = r.width / G; return { x: r.left + scrollX + ax * p, y: r.top + scrollY + ay * p, w: p }; };

  /* cells land on whole device pixels; the drawing, which grows a little right of its start, is centred */
  function size() {
    const d = devicePixelRatio, field = $(".field"), r = field.getBoundingClientRect(), p = Math.max(5, Math.floor(r.width / 64 * d) / d);
    const snap = (edge, mid) => Math.round((edge + mid) * d) / d - edge + "px";
    root.style.setProperty("--p", p + "px");
    root.style.setProperty("--g", Math.max(1, Math.round(p * d / 9)) / d + "px");
    field.style.setProperty("--fx", snap(r.left, r.width / 2 - (MID + 3) * p));
    field.style.setProperty("--fy", snap(r.top + scrollY, r.height / 2 - (MID - 1) * p));
    edges(p);
  }
  size();

  const hold = $("#hold");
  if (still) { run(READY); draw(); $(".run b").textContent = "Paused."; hold.remove(); addEventListener("resize", size); return; }

  /* The agent is the square from the logo. It works the hero, then sits on the full stop of whatever is being read. */
  const TAIL = 16, STEP = 12;
  const layer = document.body.appendChild(Object.assign(document.createElement("div"), { className: "agent" }));
  layer.setAttribute("aria-hidden", "true");
  const squares = Array.from({ length: TAIL }, () => layer.appendChild(document.createElement("i")));
  const box = (el) => { const r = el.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, w: r.width }; };
  const put = (el, x, y, w, o) => { el.style.transform = `translate(${x}px,${y}px) scale(${w / STEP})`; el.style.opacity = o; };
  let at = box($(".logo i")), frame = 0, dock = null;

  function park(b) { at = b; squares.forEach((s, i) => put(s, b.x, b.y, b.w, i ? 0 : 1)); }
  function travel(target, arrive) {
    cancelAnimationFrame(frame);
    const from = at, first = target(), t0 = performance.now();
    const ms = Math.min(950, 380 + .4 * (Math.abs(first.x - from.x) + Math.abs(first.y - from.y)));
    (function move(now) {
      const k = Math.min(1, Math.max(0, now - t0) / ms), to = target();
      if (k === 1) { park(to); arrive?.(); return; }
      const dx = to.x - from.x, dy = to.y - from.y, down = Math.abs(dy), all = down + Math.abs(dx);
      const head = (k < .5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2) * (all + TAIL * STEP);
      squares.forEach((s, i) => {
        const d = Math.min(all, Math.max(0, head - i * STEP)), q = d === all ? d : d - d % STEP;
        const x = from.x + Math.sign(dx) * Math.max(0, q - down), y = from.y + Math.sign(dy) * Math.min(q, down), w = from.w + (to.w - from.w) * q / (all || 1);
        put(s, x, y, w, i && (d === 0 || d === all) ? 0 : 1 - i / TAIL);
        if (!i) at = { x, y, w };
      });
      frame = requestAnimationFrame(move);
    })(t0);
  }

  let held = false, grown = 0;
  hold.addEventListener("click", () => {
    held = !held;
    hold.textContent = held ? "Resume" : "Pause";
    $(".run b").textContent = held ? "Paused." : "Running now.";
    if (dock?.el === hero) { cancelAnimationFrame(frame); work(); }
  });
  function work() {
    if (held) { park(cell()); return; }
    let prev = performance.now();
    (function tick(now) {
      const dt = Math.min(50, Math.max(0, now - prev));
      prev = now;
      if (n < READY) { const t = Math.min(1, (grown += dt) / 2400), e = t * t * (3 - 2 * t); run(Math.round(READY * e * e) - n); }
      else run(Math.round(dt * RATE / 1000));
      draw(); park(cell());
      if (inside()) frame = requestAnimationFrame(tick);
    })(prev);
  }

  const stops = [{ el: hero, to: cell, arrive: work }, ...$$("[data-dock]").map((el) => ({ el, to: () => box(el) }))];
  const top = (s) => s.el.getBoundingClientRect().top;

  function look() {
    const end = scrollY + innerHeight > root.scrollHeight - 8;
    header.classList.toggle("clear", scrollY < 40);
    tint();
    stops.sort((a, b) => top(a) - top(b));
    /* a tall window shows more than the hero at the top of the page, but the agent stays with the hero until you scroll */
    const next = end ? stops.at(-1) : scrollY < 40 ? stops[0] : stops.findLast((s) => top(s) < innerHeight * .62) || stops[0];
    if (next === dock) return;
    dock = next;
    layer.classList.toggle("light", !!next.el.closest(".light"));
    travel(next.to, next.arrive);
  }
  let queued = false;
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; look(); }); } }, { passive: true });
  new ResizeObserver(() => { size(); if (dock && dock.el !== hero) { cancelAnimationFrame(frame); park(dock.to()); } }).observe(document.body);

  if (hero.getBoundingClientRect().bottom < innerHeight * .4) run(READY);
  draw(); park(at);
  setTimeout(() => { root.classList.add("out"); look(); }, 400);
})();
