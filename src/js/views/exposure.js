// A guided exposure session: before → during (rating every 5 minutes) → after.

import { h, todayKey, uid, fmtClock, slider, sparkline, toast } from "../util.js";
import { getState, update } from "../store.js";

const PROMPT_EVERY = 5 * 60 * 1000;

// One session at a time, kept outside the store until it's saved.
let s = null;
let tick = null;

function fresh(kind) {
  return { phase: "before", kind, rungId: "", rung: kind === "script" ? "Imaginal script" : "", minutes: 30, expected: 50, ratings: [], start: 0, nextPrompt: 0, end: 50, compulsion: false, learned: "" };
}

function startTick() {
  if (tick) return;
  tick = setInterval(() => {
    if (!s || s.phase !== "during") { clearInterval(tick); tick = null; return; }
    const el = document.querySelector("[data-elapsed]");
    if (el) el.textContent = fmtClock((Date.now() - s.start) / 1000);
    if (Date.now() >= s.nextPrompt && !s.prompting) {
      s.prompting = true;
      if (navigator.vibrate) navigator.vibrate(150);
      update(() => {});
    }
  }, 500);
}

function before(ctx) {
  const rungs = [...getState().me.ladder].filter(r => !r.under25).sort((a, b) => a.rating - b.rating);
  const pick = h("select", {
    "aria-label": "Rung",
    onchange: e => { const r = rungs.find(x => x.id === e.target.value); s.rungId = r ? r.id : ""; s.rung = r ? r.text : ""; },
  }, h("option", { value: "" }, "Choose a rung…"), ...rungs.map(r => h("option", { value: r.id, selected: s.rungId === r.id ? "" : null }, `${r.rating} · ${r.text}`)));

  return h("div", { class: "stack" },
    h("h1", {}, s.kind === "script" ? "Script exposure" : "Exposure"),
    s.kind === "script"
      ? h("div", { class: "card" }, h("p", { class: "eyebrow" }, "Your script"), h("p", {}, getState().me.script || "No script yet. Write it in Tools → Script."))
      : h("div", {},
        h("label", {}, "Which rung?"),
        rungs.length ? pick : h("p", { class: "muted" }, "Your ladder is empty. You can type the situation instead."),
        h("label", {}, "Or type the situation"),
        h("input", { type: "text", value: s.rung, oninput: e => { s.rung = e.target.value; s.rungId = ""; } })),
    h("label", {}, "How long (minutes)"),
    h("input", { type: "number", min: "10", max: "90", step: "5", value: String(s.minutes), oninput: e => { s.minutes = Number(e.target.value) || 30; } }),
    h("label", {}, "How upset do you expect to be?"),
    slider(s.expected, v => { s.expected = v; }),
    h("div", { class: "card" },
      h("p", { class: "eyebrow" }, "During this, I won't"),
      h("p", {}, "Check, wash, ask, review, argue with the thought in my head, or distract myself on purpose. Slow breathing is fine."),
    ),
    h("button", {
      class: "btn primary block", onclick: () => {
        if (!s.rung.trim()) return toast("Pick or type the situation first");
        s.phase = "during";
        s.start = Date.now();
        s.nextPrompt = Date.now() + PROMPT_EVERY;
        s.ratings = [];
        s.prompting = true; // first rating right at the start
        if (s.rungId) update(st => { const r = st.me.ladder.find(x => x.id === s.rungId); if (r && !r.started) r.started = todayKey(); });
        else update(() => {});
        startTick();
      },
    }, "Start"),
    h("button", { class: "btn ghost block", onclick: () => { s = null; ctx.go("me/tools"); } }, "Cancel"),
  );
}

function during(ctx) {
  let current = s.ratings[s.ratings.length - 1] ?? s.expected;
  const target = s.minutes * 60000;
  const elapsed = Date.now() - s.start;
  const peak = s.ratings.length ? Math.max(...s.ratings) : 0;

  const prompt = s.prompting ? h("div", { class: "card warm stack" },
    h("h3", {}, "How anxious right now?"),
    slider(current, v => { current = v; }),
    h("button", { class: "btn primary block", onclick: () => { s.ratings.push(current); s.prompting = false; s.nextPrompt = Date.now() + PROMPT_EVERY; update(() => {}); } }, "Save rating"),
  ) : null;

  return h("div", { class: "stack" },
    h("p", { class: "eyebrow" }, s.kind === "script" ? "Script exposure" : "Exposure"),
    h("h2", {}, s.rung),
    h("div", { class: "big-num", "data-elapsed": "1" }, fmtClock(elapsed / 1000)),
    h("p", { class: "center muted" }, `of ${s.minutes} minutes · peak so far ${peak}`),
    prompt,
    sparkline(s.ratings),
    h("div", { class: "card" },
      h("p", {}, "Let the thought be there. When the urge comes, name it: \"That's the urge to ___.\" If your mind starts reassuring you: \"Maybe it is, maybe it isn't.\""),
      h("p", { class: "muted" }, "Stay until the anxiety drops to about half its peak, or the time is up."),
    ),
    !s.prompting ? h("button", { class: "btn block", onclick: () => { s.prompting = true; update(() => {}); } }, "Rate now") : null,
    h("button", { class: elapsed >= target || (peak > 0 && peak - current >= peak / 2) ? "btn primary block" : "btn block", onclick: () => { s.phase = "after"; s.end = s.ratings[s.ratings.length - 1] ?? s.expected; update(() => {}); } }, "Finish"),
    h("button", { class: "btn ghost block", onclick: () => ctx.go("me/calm") }, "I'm flooded: Calm"),
  );
}

function after(ctx) {
  const peak = s.ratings.length ? Math.max(...s.ratings) : s.end;
  return h("div", { class: "stack" },
    h("h1", {}, "Nice work staying with it"),
    h("p", {}, `Expected ${s.expected}. Peak ${peak}.`),
    h("label", {}, "How anxious at the end?"),
    slider(s.end, v => { s.end = v; }),
    h("label", { class: "row", style: "font-weight:400" },
      h("input", { type: "checkbox", style: "width:24px;height:24px;flex:0 0 24px", checked: s.compulsion, onchange: e => { s.compulsion = e.target.checked; } }),
      "I did a compulsion during it"),
    h("p", { class: "hint" }, "If you did, no punishment. Redo it as soon as you can, ideally today."),
    h("label", {}, "One line on what you learned"),
    h("input", { type: "text", placeholder: "I could stand it. / What I feared didn't happen.", oninput: e => { s.learned = e.target.value; } }),
    h("div", { class: "card" }, h("p", {}, "For the next hour: no checking, washing or reviewing, or the exposure gets undone.")),
    h("button", {
      class: "btn primary block", onclick: () => {
        const rec = { id: uid(), date: todayKey(), kind: s.kind, rungId: s.rungId, rung: s.rung, expected: s.expected, ratings: s.ratings, peak, end: s.end, compulsion: s.compulsion, learned: s.learned };
        s = null;
        update(st => { st.me.sessions.push(rec); });
        toast("Saved");
        ctx.go("me/tools/progress");
      },
    }, "Save session"),
  );
}

export function render(ctx) {
  const kind = ctx.route.arg === "script" ? "script" : "ladder";
  if (!s || (s.phase === "before" && s.kind !== kind)) s = fresh(kind);
  if (s.phase === "during") { startTick(); return during(ctx); }
  if (s.phase === "after") return after(ctx);
  return before(ctx);
}
