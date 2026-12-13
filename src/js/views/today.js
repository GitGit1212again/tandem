// The Today tab: this week's steps, plus the things used every day.

import { h, niceDate, todayKey } from "../util.js";
import { getState, update } from "../store.js";
import { MY_WEEKS, SUPPORT_WEEKS } from "../../data/weeks.js";

function weekHeader(ctx, weeks) {
  const st = getState();
  const w = ctx.week;
  if (w === 0) {
    return h("div", { class: "card" },
      h("p", { class: "eyebrow" }, "Before week 1"),
      h("h2", {}, st.setup.startDate ? "Week 1 starts " + niceDate(st.setup.startDate) : "No start date yet"),
      h("p", { class: "muted" }, "The steps below are week 1's, so you can look ahead."));
  }
  if (w > weeks.length) {
    return h("div", { class: "card" },
      h("p", { class: "eyebrow" }, "After week 8"),
      h("h2", {}, "Keep what works"),
      h("p", {}, "One exposure a week, the daily window if you still need it, the weekly check-in. Week 8's steps are below if any are left."));
  }
  return h("div", {},
    h("p", { class: "eyebrow" }, `Week ${w} of ${weeks.length}`),
    h("h1", {}, ctx.sub(weeks[w - 1].focus)));
}

// A step can be tied to having a support person (`sup`) or word itself differently on your own (`solo`).
function visibleSteps(ctx, weeks, idx) {
  return weeks[idx].steps
    .map((s, i) => ({ s, i }))
    .filter(({ s }) => !(s.sup && ctx.solo))
    .map(({ s, i }) => ({ text: ctx.solo && s.solo ? s.solo : s.t, go: s.go, i }));
}

function checklist(ctx, who, weeks) {
  const st = getState();
  const idx = Math.min(Math.max(ctx.week, 1), weeks.length) - 1;
  const ticks = st[who].ticks;
  const steps = visibleSteps(ctx, weeks, idx);
  const items = steps.map(({ text, go, i }) => {
    const key = `w${idx + 1}:${i}`;
    const done = !!ticks[key];
    const path = ctx.stepPath(who, go);
    return h("li", {},
      h("input", {
        type: "checkbox", checked: done, "aria-label": ctx.sub(text),
        onchange: e => update(x => { x[who].ticks[key] = e.target.checked; }),
      }),
      h("span", { class: done ? "done" : "" }, ctx.sub(text)),
      path ? h("button", { class: "btn small go", onclick: () => ctx.go(path) }, "Open") : null,
    );
  });
  const doneCount = steps.filter(({ i }) => ticks[`w${idx + 1}:${i}`]).length;
  return h("div", { class: "card" },
    h("div", { class: "row" }, h("h3", {}, "This week"), h("span", { class: "muted", style: "flex:0 0 auto" }, `${doneCount} of ${steps.length}`)),
    h("ul", { class: "checklist" }, items));
}

function tile(title, sub, onclick) {
  return h("button", { class: "tile", onclick }, h("strong", {}, title), h("span", {}, sub));
}

export function renderMe(ctx) {
  const st = getState();
  const s = st.setup;
  const d = st.me.daily[todayKey()];
  const extras = [];
  if (s.decisionDate) extras.push(h("p", { class: "muted" }, "Decision date: " + niceDate(s.decisionDate)));
  if (st.supportHelps && !ctx.solo) {
    extras.push(h("div", { class: "card" },
      h("p", { class: "eyebrow" }, ctx.sub("What would help {SUP} most")),
      h("p", {}, st.supportHelps)));
  }

  return h("div", { class: "stack" },
    weekHeader(ctx, MY_WEEKS),
    checklist(ctx, "me", MY_WEEKS),
    h("p", { class: "eyebrow" }, "Every day"),
    h("div", { class: "tile-grid" },
      ctx.week >= 3 ? tile("Exposure", "Today's practice, with a timer", () => ctx.go("me/tools/exposure")) : null,
      tile("Window", s.windowTime ? "Your time: " + s.windowTime : "Set your daily window", () => ctx.go("me/tools/window")),
      tile("Delay an urge", "5, 15, 30 or 60 minutes", () => ctx.go("me/tools/delay")),
      tile("Today's log", d ? "Started for today" : "Two minutes at night", () => ctx.go("me/tools/daily")),
      tile("Calm", "Grounding and breathing", () => ctx.go("me/calm")),
    ),
    ...extras,
  );
}

export function renderSupport(ctx) {
  const s = getState().setup;
  return h("div", { class: "stack" },
    weekHeader(ctx, SUPPORT_WEEKS),
    h("div", { class: "card accent" },
      h("p", { class: "eyebrow" }, "Today"),
      h("p", { class: "say" }, ctx.sub("Phone down. Ask how {ME}'s doing. Listen.")),
    ),
    h("button", { class: "btn primary block", onclick: () => ctx.go("support/tools/again") }, ctx.sub("{ME} wants to ask again")),
    h("button", { class: "btn warm block", onclick: () => ctx.go("support/calm") }, ctx.sub("{ME} is in a flashback")),
    h("button", { class: "btn block", onclick: () => ctx.go("support/tools/phonefree") }, "Phone-free time"),
    checklist(ctx, "support", SUPPORT_WEEKS),
    h("div", { class: "card" },
      h("h3", {}, "Signal words"),
      h("p", {}, h("strong", {}, s.loopWord || "(not set yet)"), ctx.sub(" means {ME} is in the loop: stay close, respond to {ME}, not the question.")),
      h("p", {}, h("strong", {}, s.flashWord || "(not set yet)"), ctx.sub(" means a flashback: stop, comfort, help {them} ground.")),
      s.checkinTime ? h("p", { class: "muted" }, "Weekly check-in: " + s.checkinTime) : null,
    ),
  );
}
