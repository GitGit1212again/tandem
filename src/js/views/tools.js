// The Tools tab: hub, ladder, window timer, delay timer, daily log, imaginal script, progress.

import { h, todayKey, uid, fmtClock, toast, niceDate, twoTap } from "../util.js";
import { getState, update, day } from "../store.js";
import { LADDER_EXAMPLES, WINDOW_MINUTES } from "../../data/weeks.js";
import { SHEETS } from "../../data/sheets.js";

// Timers keep running while you move around the app; views read these on each render.
const timers = {
  window: null, // {end, start}
  delay: null,  // {end, minutes}
};
let tick = null;
let exampleSet = Object.keys(LADDER_EXAMPLES)[0];

function startTicker() {
  if (tick) return;
  tick = setInterval(() => {
    document.querySelectorAll("[data-countdown]").forEach(el => {
      const t = timers[el.dataset.countdown];
      el.textContent = t ? fmtClock((t.end - Date.now()) / 1000) : "0:00";
    });
    for (const [name, t] of Object.entries(timers)) {
      if (t && Date.now() >= t.end && !t.rang) {
        t.rang = true;
        if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
        update(() => {});
      }
    }
    if (!timers.window && !timers.delay) { clearInterval(tick); tick = null; }
  }, 500);
}

function back(ctx) {
  return h("button", { class: "btn ghost small", onclick: () => ctx.go("me/tools") }, "All tools");
}

function hub(ctx) {
  const t = (title, sub, path) => h("button", { class: "tile", onclick: () => ctx.go(path) }, h("strong", {}, title), h("span", {}, sub));
  return h("div", { class: "stack" },
    h("h1", {}, "Tools"),
    h("p", { class: "eyebrow" }, "Practice"),
    h("div", { class: "tile-grid" },
      t("Ladder", "Your rungs, easiest to hardest", "me/tools/ladder"),
      t("Exposure", "A guided session with ratings", "me/tools/exposure"),
      t("Script", "Imaginal exposure", "me/tools/script"),
      t("Window", "Your daily worry time", "me/tools/window"),
      t("Delay an urge", "Wait it out", "me/tools/delay"),
      t("Today's log", "Two minutes at night", "me/tools/daily"),
      t("Progress", "How it's going", "me/tools/progress"),
    ),
    h("p", { class: "eyebrow" }, "Worksheets"),
    h("div", { class: "tile-grid" },
      ...Object.entries(SHEETS).map(([id, s]) => {
        const n = (getState().me.sheets[id] || []).length;
        return t(s.title.replace(/^Worksheet \w: /, ""), `Worksheet ${id} · ${n} saved`, `me/tools/sheet/${id}`);
      }),
    ),
    h("button", { class: "btn ghost block", onclick: () => ctx.go("me/settings") }, "Settings"),
  );
}

function ladder(ctx) {
  const st = getState();
  const rungs = [...st.me.ladder].sort((a, b) => a.rating - b.rating);
  let newText = "", newRating = 40;
  const list = rungs.length ? rungs.map(r => h("div", { class: "list-item" },
    h("span", { class: "pill" }, String(r.rating)),
    h("div", { class: "grow" },
      h("div", { class: r.under25 ? "muted" : "" }, r.text),
      r.under25 ? h("div", { class: "hint" }, "Under 25 on " + niceDate(r.under25)) : r.started ? h("div", { class: "hint" }, "Started " + niceDate(r.started)) : null),
    h("button", {
      class: "btn small", onclick: () => update(s => {
        const x = s.me.ladder.find(y => y.id === r.id);
        x.under25 = x.under25 ? "" : todayKey();
      }),
    }, r.under25 ? "Undo" : "Done"),
    h("button", {
      class: "btn small ghost", "aria-label": "Remove rung",
      onclick: twoTap(() => update(s => { s.me.ladder = s.me.ladder.filter(y => y.id !== r.id); }), "Remove?"),
    }, "✕"),
  )) : [h("p", { class: "muted" }, "No rungs yet. Add your own, or load the example rungs and change them to fit you.")];

  return h("div", { class: "stack" },
    back(ctx),
    h("h1", {}, "Your ladder"),
    h("p", { class: "muted" }, "Easiest at the top. Start with a rung around 30 to 40. Mark it Done when an exposure on it stays under 25."),
    h("div", { class: "card" }, ...list),
    h("div", { class: "card stack" },
      h("h3", {}, "Add a rung"),
      h("label", {}, "Situation, faced without the compulsion"),
      h("input", { type: "text", oninput: e => { newText = e.target.value; } }),
      h("label", {}, "How hard (0–100)"),
      h("input", { type: "number", min: "0", max: "100", step: "5", value: "40", oninput: e => { newRating = Number(e.target.value); } }),
      h("button", {
        class: "btn primary block", onclick: () => {
          if (!newText.trim()) return toast("Write the situation first");
          update(s => { s.me.ladder.push({ id: uid(), rating: newRating, text: newText.trim(), started: "", under25: "" }); });
        },
      }, "Add"),
    ),
    h("div", { class: "card stack" },
      h("h3", {}, "Example rungs"),
      h("p", { class: "muted" }, "Pick the theme closest to yours, load it, then change the rungs to fit you and delete the ones that don't apply."),
      h("select", { "aria-label": "Example theme", onchange: e => { exampleSet = e.target.value; } },
        ...Object.entries(LADDER_EXAMPLES).map(([k, v]) => h("option", { value: k, selected: exampleSet === k ? "" : null }, v.label))),
      h("button", {
        class: "btn block", onclick: () => update(s => {
          for (const [rating, text] of LADDER_EXAMPLES[exampleSet].rungs) s.me.ladder.push({ id: uid(), rating, text, started: "", under25: "" });
        }),
      }, "Load example rungs"),
    ),
  );
}

function windowTool(ctx) {
  const st = getState();
  const mins = WINDOW_MINUTES[Math.min(ctx.week, WINDOW_MINUTES.length - 1)];
  const t = timers.window;
  const used = (st.me.daily[todayKey()] || {}).windowMin || 0;

  const stop = () => {
    const minutes = Math.round((Date.now() - t.start) / 60000);
    timers.window = null;
    update(() => { const d = day(todayKey()); d.windowMin = (Number(d.windowMin) || 0) + minutes; });
  };

  return h("div", { class: "stack" },
    back(ctx),
    h("h1", {}, "Daily window"),
    h("p", {}, st.setup.windowTime ? `Your time: ${st.setup.windowTime}. This week: ${mins} minutes.` : `This week: ${mins} minutes. Set your time in Settings.`),
    h("p", { class: "muted" }, "Outside the window: \"Not now. At " + (st.setup.windowTime || "[time]") + ".\" You're allowed to use the window, but you don't have to. When it ends, stop, even mid-thought."),
    t ? h("div", { class: "card center" },
      t.rang ? h("h2", {}, "Time's up. Stop here, even mid-thought.") : h("div", { class: "big-num", "data-countdown": "window" }, fmtClock((t.end - Date.now()) / 1000)),
      h("button", { class: "btn primary block", onclick: stop }, t.rang ? "Done" : "Stop early"),
    ) : h("div", { class: "stack" },
      h("button", {
        class: "btn primary block", onclick: () => { timers.window = { start: Date.now(), end: Date.now() + mins * 60000 }; startTicker(); update(() => {}); },
      }, `Start ${mins}-minute window`),
      h("button", {
        class: "btn block", onclick: () => { update(() => { day(todayKey()).windowSkipped = true; }); toast("Window skipped today. That's an exposure."); },
      }, "Skip today's window"),
    ),
    h("p", { class: "muted" }, `Used today: ${used} minutes.`),
  );
}

function delayTool(ctx) {
  const t = timers.delay;
  const log = field => update(s => { day(todayKey())[field] += 1; });
  if (t && t.rang) {
    return h("div", { class: "stack" },
      back(ctx),
      h("h1", {}, "Time's up"),
      h("p", {}, "Is the urge still there?"),
      h("button", { class: "btn primary block", onclick: () => { timers.delay = null; log("skipped"); toast("Urge passed. That was an exposure."); } }, "It passed. I'm not doing it"),
      h("button", { class: "btn block", onclick: () => { const next = { 5: 15, 15: 30, 30: 60, 60: 60 }[t.minutes]; timers.delay = { end: Date.now() + next * 60000, minutes: next }; startTicker(); log("delayed"); } }, "Still there. Delay again"),
      h("button", { class: "btn ghost block", onclick: () => { timers.delay = null; log("gaveIn"); toast("Noted. Next time, try a longer delay."); } }, "I did it this time"),
    );
  }
  if (t) {
    return h("div", { class: "stack" },
      back(ctx),
      h("h1", {}, "Waiting it out"),
      h("div", { class: "big-num", "data-countdown": "delay" }, fmtClock((t.end - Date.now()) / 1000)),
      h("p", { class: "center muted" }, "Let the urge be there. Name it: \"That's the urge to ___.\" Don't argue with it; don't obey it."),
      h("button", { class: "btn block", onclick: () => { timers.delay = null; log("skipped"); toast("Urge passed early. Good."); } }, "The urge already passed"),
    );
  }
  return h("div", { class: "stack" },
    back(ctx),
    h("h1", {}, "Delay an urge"),
    h("p", {}, "Can't skip it? Delay it. Pick how long; often the urge passes before the time is up."),
    h("div", { class: "grid2" }, ...[5, 15, 30, 60].map(m => h("button", {
      class: "btn primary", onclick: () => { timers.delay = { end: Date.now() + m * 60000, minutes: m }; startTicker(); update(() => {}); },
    }, `${m} minutes`))),
  );
}

function dailyLog(ctx) {
  const key = todayKey();
  const d = day(key);
  const num = (label, f, attrs = {}) => h("div", {}, h("label", {}, label), h("input", {
    type: "number", min: "0", value: d[f] ?? "", ...attrs,
    oninput: e => update(() => { day(key)[f] = e.target.value === "" ? "" : Number(e.target.value); }, { silent: true }),
  }));
  const check = (label, f) => h("label", { class: "row", style: "font-weight:400" },
    h("input", { type: "checkbox", style: "width:24px;height:24px;flex:0 0 24px", checked: d[f], onchange: e => update(() => { day(key)[f] = e.target.checked; }, { silent: true }) }), label);
  const counter = (label, f) => h("div", { class: "row" },
    h("span", {}, label),
    h("button", { class: "btn small", "aria-label": "Less " + label, onclick: () => update(() => { day(key)[f] = Math.max(0, (day(key)[f] || 0) - 1); }) }, "−"),
    h("span", { class: "pill" }, String(d[f] || 0)),
    h("button", { class: "btn small", "aria-label": "More " + label, onclick: () => update(() => { day(key)[f] = (day(key)[f] || 0) + 1; }) }, "+"));

  const recent = Object.entries(getState().me.daily).sort((a, b) => b[0].localeCompare(a[0])).slice(1, 8);
  return h("div", { class: "stack" },
    back(ctx),
    h("h1", {}, "Today's log"),
    h("p", { class: "muted" }, niceDate(key) + ". Two minutes, at night. It saves as you go."),
    h("div", { class: "card stack" },
      h("div", { class: "grid2" },
        h("div", {}, h("label", {}, "Woke at"), h("input", { type: "time", value: d.woke, oninput: e => update(() => { day(key).woke = e.target.value; }, { silent: true }) })),
        num("Sleep (hours)", "sleep", { step: "0.5" })),
      h("h3", {}, "Urges"),
      counter("Delayed", "delayed"),
      counter("Skipped", "skipped"),
      counter("Gave in", "gaveIn"),
      num("Window used (minutes)", "windowMin"),
      check("Practised grounding", "grounding"),
      check("Moved 20+ minutes", "moved"),
    ),
    recent.length ? h("div", { class: "card" }, h("h3", {}, "Last few days"),
      ...recent.map(([k, v]) => h("div", { class: "list-item" },
        h("span", { class: "grow" }, niceDate(k)),
        h("span", { class: "muted" }, `skipped ${v.skipped || 0} · delayed ${v.delayed || 0} · gave in ${v.gaveIn || 0}`)))) : null,
  );
}

function script(ctx) {
  const st = getState();
  return h("div", { class: "stack" },
    back(ctx),
    h("h1", {}, "Imaginal script"),
    h("p", { class: "muted" }, "First person, present tense. The feared outcome, the not-knowing, the feelings. No reassurance, no happy ending. One page or less."),
    h("textarea", {
      style: "min-height:220px", value: st.me.script, "aria-label": "Your script",
      placeholder: "I left without going back to check. All day I don't know for sure...",
      oninput: e => update(s => { s.me.script = e.target.value; }, { silent: true }),
    }),
    h("button", { class: "btn primary block", onclick: () => ctx.go("me/tools/exposure/script") }, "Run it as an exposure"),
    h("p", { class: "muted" }, "Keep this for OCD fears, not trauma memories. If it pulls up a real past event and you feel flooded or far away, stop and press Calm."),
  );
}

function progress(ctx) {
  const st = getState();
  const rungs = st.me.ladder;
  const done = rungs.filter(r => r.under25).length;
  const sessions = st.me.sessions;
  const days = Object.values(st.me.daily);
  const sum = f => days.reduce((a, d) => a + (Number(d[f]) || 0), 0);
  const avgPeak = sessions.length ? Math.round(sessions.reduce((a, s) => a + (s.peak || 0), 0) / sessions.length) : null;
  return h("div", { class: "stack" },
    back(ctx),
    h("h1", {}, "Progress"),
    h("div", { class: "card" },
      h("div", { class: "list-item" }, h("span", { class: "grow" }, "Ladder rungs under 25"), h("span", { class: "pill" }, `${done} / ${rungs.length}`)),
      h("div", { class: "list-item" }, h("span", { class: "grow" }, "Exposure sessions"), h("span", { class: "pill" }, String(sessions.length))),
      h("div", { class: "list-item" }, h("span", { class: "grow" }, "Average peak anxiety"), h("span", { class: "pill" }, avgPeak == null ? "–" : String(avgPeak))),
      h("div", { class: "list-item" }, h("span", { class: "grow" }, "Urges skipped"), h("span", { class: "pill" }, String(sum("skipped")))),
      h("div", { class: "list-item" }, h("span", { class: "grow" }, "Urges delayed"), h("span", { class: "pill" }, String(sum("delayed")))),
      h("div", { class: "list-item" }, h("span", { class: "grow" }, "Gave in"), h("span", { class: "pill" }, String(sum("gaveIn")))),
    ),
    sessions.length ? h("div", { class: "card" }, h("h3", {}, "Recent sessions"),
      ...sessions.slice(-8).reverse().map(s => h("div", { class: "list-item" },
        h("div", { class: "grow" }, h("div", {}, s.rung || "Session"), h("div", { class: "hint" }, `${niceDate(s.date)} · expected ${s.expected}, peak ${s.peak}, end ${s.end}${s.compulsion ? " · did a compulsion" : ""}`)),
      ))) : null,
    h("p", { class: "muted" }, "Working means urges come less often or pass faster, the window goes unused more days, and sleep holds. Feeling certain isn't the measure."),
  );
}

export function render(ctx) {
  const page = ctx.route.page;
  if (page === "ladder") return ladder(ctx);
  if (page === "window") return windowTool(ctx);
  if (page === "delay") return delayTool(ctx);
  if (page === "daily") return dailyLog(ctx);
  if (page === "script") return script(ctx);
  if (page === "progress") return progress(ctx);
  return hub(ctx);
}
