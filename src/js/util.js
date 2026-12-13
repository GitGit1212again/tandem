// Small DOM and date helpers shared by every view.

export function h(tag, attrs, ...kids) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === "class") node.className = v;
    else if (k === "html") node.innerHTML = v;
    else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
    else if (k === "value") node.value = v;
    else if (k === "checked") node.checked = !!v;
    else node.setAttribute(k, v === true ? "" : v);
  }
  for (const kid of kids.flat()) {
    if (kid == null || kid === false) continue;
    node.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  }
  return node;
}

export function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

export function todayKey(d = new Date()) {
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, "0"), day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function parseKey(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function niceDate(key) {
  if (!key) return "";
  return parseKey(key).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
}

// Week 1 starts on the start date. Before it: 0. Capped at 8 (the plan length); later weeks report 9 = "after".
export function weekNumber(startKey, now = new Date()) {
  if (!startKey) return 0;
  const days = Math.floor((parseKey(todayKey(now)) - parseKey(startKey)) / 86400000);
  if (days < 0) return 0;
  return Math.min(9, Math.floor(days / 7) + 1);
}

export function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

export function fmtClock(sec) {
  const s = Math.max(0, Math.round(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

// Two-tap confirm for buttons, instead of confirm(): the first tap asks, the second within 3 seconds acts.
export function twoTap(onConfirm, askLabel = "Sure?") {
  let armed = false, timer = 0;
  return e => {
    const btn = e.currentTarget;
    if (armed) { clearTimeout(timer); armed = false; onConfirm(); return; }
    armed = true;
    const label = btn.textContent;
    btn.textContent = askLabel;
    timer = setTimeout(() => { armed = false; btn.textContent = label; }, 3000);
  };
}

export function toast(msg) {
  const t = h("div", { class: "toast", role: "status" }, msg);
  document.body.append(t);
  setTimeout(() => t.remove(), 2200);
}

// Light lock only: keeps a casual glance out, not a determined reader.
export function hashPin(pin) {
  let x = 2166136261;
  for (const ch of "tandem:" + pin) {
    x ^= ch.charCodeAt(0);
    x = Math.imul(x, 16777619) >>> 0;
  }
  return x.toString(16);
}

export function slider(value, onInput) {
  const out = h("span", { class: "slider-val" }, String(value));
  const input = h("input", {
    type: "range", min: "0", max: "100", step: "5", value: String(value),
    "aria-label": "Rating from 0 to 100",
    oninput: e => { out.textContent = e.target.value; onInput(Number(e.target.value)); },
  });
  return h("div", { class: "slider-wrap" }, input, out);
}

export function sparkline(values) {
  const W = 300, H = 70, max = 100;
  if (values.length < 2) return h("div", { class: "muted" }, "Ratings will show here as a line.");
  const pts = values.map((v, i) => `${(i / (values.length - 1)) * W},${H - 4 - (v / max) * (H - 8)}`).join(" ");
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.setAttribute("class", "spark");
  svg.setAttribute("preserveAspectRatio", "none");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Anxiety ratings over the session: " + values.join(", "));
  svg.innerHTML = `<line x1="0" x2="${W}" y1="${H / 2}" y2="${H / 2}"/><polyline points="${pts}"/>`;
  return svg;
}
