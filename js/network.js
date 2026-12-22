"use strict";
(() => {
  // [name, status, description, related indexes]. Change statuses to match reality.
  const N = [
    ["Mathematics","Exploring","Reasoning and foundations.",[2,3,11]],["English","Learning","Reading and communication.",[6]],
    ["Logical Thinking","Exploring","Testing assumptions.",[3,4]],["Python / Programming","Practicing","Small scripts and exercises.",[7,12]],
    ["AI Literacy","Learning","Using AI and checking its output.",[3,12]],["Economics","Exploring","Incentives and trade-offs.",[10,11]],
    ["General Knowledge","Exploring","Broad context.",[5,13]],["Web Development","Practicing","Static sites and browser apps.",[8,9]],
    ["Cybersecurity","Exploring","Safer front-end habits.",[9]],["Web3","Exploring","Curiosity about decentralised systems.",[5]],
    ["Business","Exploring","Small-business problems.",[11]],["Statistics","Exploring","Reading data honestly.",[13]],
    ["Automation","Exploring","Removing repetitive work.",[10]],["Science","Exploring","Evidence and experiments.",[2]]
  ];
  const linked = (a, b) => N[a][3].includes(b) || N[b][3].includes(a);
  const P = N.map((_, i) => { // core nodes inside, secondary outside
    const core = i < 7, k = core ? i : i - 7, y = 1 - (k + 0.5) / 3.5, r = Math.sqrt(1 - y * y), a = k * 2.4 + (core ? 0 : 1), s = core ? 0.8 : 1.35;
    return [r * Math.cos(a) * s, y * s, r * Math.sin(a) * s];
  });
  const $ = (id) => document.getElementById(id), canvas = $("net"), ctx = canvas.getContext("2d");
  let sel = -1, ry = 0, rx = 0, zoom = 1, goal = null, w = 0, h = 0, pts = [], raf = 0;
  const pointers = new Map();
  let moved = 0;
  function draw() {
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);
    pts = P.map(([x, y, z]) => {
      const x1 = x * Math.cos(ry) + z * Math.sin(ry), z1 = z * Math.cos(ry) - x * Math.sin(ry);
      const y1 = y * Math.cos(rx) - z1 * Math.sin(rx), z2 = y * Math.sin(rx) + z1 * Math.cos(rx);
      const k = Math.min(w, h) * 0.3 * zoom * 4 / (4 - z2);
      return [w / 2 + x1 * k, h / 2 + y1 * k, z2];
    });
    N.forEach((_, a) => N.forEach((_, b) => {
      if (b <= a || !linked(a, b)) return;
      const on = sel === a || sel === b;
      ctx.strokeStyle = on ? "#93c5fd" : `rgba(148,163,184,${sel < 0 ? 0.3 : 0.08})`;
      ctx.beginPath(); ctx.moveTo(pts[a][0], pts[a][1]); ctx.lineTo(pts[b][0], pts[b][1]); ctx.stroke();
    }));
    ctx.font = "11px monospace"; ctx.textAlign = "center";
    pts.forEach(([x, y], i) => {
      ctx.globalAlpha = sel < 0 || sel === i || linked(sel, i) ? 1 : 0.25;
      ctx.fillStyle = sel === i ? "#f1f5f9" : "#60a5fa";
      ctx.beginPath(); ctx.arc(x, y, sel === i ? 9 : i < 7 ? 6 : 4, 0, 7); ctx.fill();
      ctx.fillStyle = "#cbd5e1"; ctx.fillText(N[i][0], x, y - 12);
    });
    ctx.globalAlpha = 1;
  }
  function step() { // animates only while moving toward a selected node
    const d = Math.atan2(Math.sin(goal[0] - ry), Math.cos(goal[0] - ry));
    ry += d * 0.12; rx += (goal[1] - rx) * 0.12; zoom += (1.3 - zoom) * 0.12; draw();
    if (Math.abs(d) + Math.abs(goal[1] - rx) + Math.abs(1.3 - zoom) > 0.01) raf = requestAnimationFrame(step); else goal = null;
  }
  const stop = () => { cancelAnimationFrame(raf); goal = null; };
  function select(i) {
    stop(); sel = i;
    [...$("chips").children].forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
    const info = $("info");
    if (i < 0) { info.replaceChildren(el("p", "Select a topic to see details.")); zoom = 1; return draw(); }
    const [name, status, text] = N[i], rel = N.filter((_, j) => linked(i, j)).map((n) => n[0]);
    info.replaceChildren(el("h3", name), el("p", "Status: " + status), el("p", text), el("p", "Connected to: " + rel.join(", ")));
    const [x, y, z] = P[i];
    goal = [Math.atan2(-x, z), Math.atan2(y, Math.hypot(x, z))];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { [ry, rx] = goal; zoom = 1.3; goal = null; draw(); }
    else step();
  }
  const zoomBy = (f) => { stop(); zoom = Math.max(0.5, Math.min(2.2, zoom * f)); draw(); };
  const turn = (dx, dy) => { stop(); ry += dx; rx = Math.max(-1.5, Math.min(1.5, rx - dy)); draw(); };
  N.forEach((n, i) => $("chips").append(el("button", n[0], { type: "button", onclick: () => select(i) })));
  $("zin").onclick = () => zoomBy(1.2);
  $("zout").onclick = () => zoomBy(1 / 1.2);
  $("reset").onclick = () => { ry = rx = 0; select(-1); };
  if (!ctx) { canvas.hidden = true; return select(-1); } // fallback: topic buttons still work
  canvas.onpointerdown = (e) => { if (!pointers.size) moved = 0; pointers.set(e.pointerId, e); canvas.setPointerCapture(e.pointerId); };
  canvas.onpointermove = (e) => {
    const old = pointers.get(e.pointerId);
    if (!old) return;
    const other = [...pointers.values()].find((p) => p.pointerId !== e.pointerId);
    const dx = e.clientX - old.clientX, dy = e.clientY - old.clientY;
    moved += Math.abs(dx) + Math.abs(dy);
    pointers.set(e.pointerId, e);
    if (!other) return turn(dx * 0.01, dy * 0.01);
    const dist = (p) => Math.hypot(p.clientX - other.clientX, p.clientY - other.clientY);
    if (dist(old) > 0) zoomBy(dist(e) / dist(old));
  };
  canvas.onpointerup = (e) => {
    if (pointers.size === 1 && moved < 8) {
      const r = canvas.getBoundingClientRect();
      const i = pts.findIndex(([x, y]) => Math.hypot(x - e.clientX + r.left, y - e.clientY + r.top) < 22);
      if (i >= 0) select(i);
    }
    pointers.delete(e.pointerId);
  };
  canvas.onpointercancel = (e) => pointers.delete(e.pointerId);
  canvas.addEventListener("wheel", (e) => { if (e.ctrlKey || document.activeElement === canvas) { e.preventDefault(); zoomBy(e.deltaY < 0 ? 1.1 : 0.9); } }, { passive: false });
  canvas.onkeydown = (e) => {
    const m = { ArrowLeft: [-0.15, 0], ArrowRight: [0.15, 0], ArrowUp: [0, -0.15], ArrowDown: [0, 0.15] }[e.key];
    if (m) { e.preventDefault(); turn(...m); }
  };
  new ResizeObserver(() => {
    const d = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight; canvas.width = w * d; canvas.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0); draw();
  }).observe(canvas);
  select(-1);
})();
for (const [name, text, url] of RESOURCES) {
  const p = el("p"); p.append(link(url, "Open " + name));
  document.getElementById("resources").append(card(name, el("p", text), p));
}
