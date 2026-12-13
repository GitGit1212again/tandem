// Together: the weekly check-in and the weekly 10-minute talk, one question per screen,
// plus the "what would help me" box from the support person's side. With nobody set up as a support
// person this is a solo check-in: one set of notes, no talk.

import { h, todayKey, niceDate, toast } from "../util.js";
import { getState, update } from "../store.js";

const CHECKIN = [
  ["What went well this week?", "Each of you."],
  ["What was hard?", "Each of you."],
  ["Did {ME} feel understood, or shut out at any point?", "{SUP}: listen and use the 4 steps. No defending."],
  ["Any real questions or concerns?", "This is the set time for them. Answer honestly."],
  ["What does each of you need from the other next week?", "One thing each."],
];

const CHECKIN_SOLO = [
  ["What went well this week?", "One thing is enough."],
  ["What was hard?", "Name it without fixing it."],
  ["Which urges did I skip, delay, or give in to?", "Look at Today's log if it helps. No scoring yourself."],
  ["Any real questions or concerns?", "This is the set time for them. Write them down here instead of chasing them through the week."],
  ["What do I need next week?", "One thing."],
];

const TALK = [
  ["One thing I appreciated this week", "Each of you says one."],
  ["One thing I'd like more of", "As an ask: \"I'd like...\""],
  ["One thing I'd like to try", "No pressure to do it this week."],
];

let run = null; // {kind, i, answers:[{j,p}]}

function walk(ctx, kind, questions, title, store, solo) {
  if (!run || run.kind !== kind) run = { kind, i: 0, answers: questions.map(() => ({ j: "", p: "" })) };
  const [q, hint] = questions[run.i];
  const a = run.answers[run.i];
  const last = run.i === questions.length - 1;
  return h("div", { class: "stack" },
    h("p", { class: "eyebrow" }, title),
    h("div", { class: "steps-dots" }, ...questions.map((_, i) => h("i", { class: i === run.i ? "on" : "" }))),
    h("h2", {}, ctx.sub(q)),
    h("p", { class: "muted" }, ctx.sub(hint)),
    solo ? null : h("label", {}, ctx.sub("{ME}"), h("div", { class: "hint" }, "Optional note")),
    h("textarea", { value: a.j, "aria-label": solo ? "Notes" : undefined, oninput: e => { a.j = e.target.value; } }),
    solo ? null : h("label", {}, getState().setup.supportName || "Support person", h("div", { class: "hint" }, "Optional note")),
    solo ? null : h("textarea", { value: a.p, oninput: e => { a.p = e.target.value; } }),
    h("div", { class: "row" },
      run.i > 0 ? h("button", { class: "btn", onclick: () => { run.i--; update(() => {}); } }, "Back") : null,
      h("button", {
        class: "btn primary", onclick: () => {
          if (!last) { run.i++; update(() => {}); return; }
          const entry = { date: todayKey(), answers: run.answers };
          run = null;
          update(st => { st.together[store].push(entry); });
          toast("Saved. Same time next week.");
          ctx.go(`${ctx.route.who}/together`);
        },
      }, last ? "Finish" : "Next"),
    ),
    h("button", { class: "btn ghost block", onclick: () => { run = null; ctx.go(`${ctx.route.who}/together`); } }, "Stop for now"),
  );
}

function history(ctx, list, questions) {
  if (!list.length) return null;
  return h("div", { class: "stack" }, ...list.slice().reverse().slice(0, 6).map(e => h("details", { class: "card" },
    h("summary", {}, niceDate(e.date)),
    ...e.answers.map((a, i) => (a.j || a.p) ? h("div", { style: "margin-top:10px" },
      h("strong", {}, ctx.sub(questions[i][0])),
      a.j ? h("p", {}, ctx.solo ? "" : ctx.sub("{ME}: "), a.j) : null,
      a.p ? h("p", {}, (getState().setup.supportName || "Support person") + ": ", a.p) : null) : null))));
}

export function render(ctx) {
  const st = getState();
  const who = ctx.route.who;
  const solo = ctx.solo;
  const questions = solo ? CHECKIN_SOLO : CHECKIN;
  if (ctx.route.page === "checkin") return walk(ctx, "checkin", questions, "Weekly check-in · 15 minutes", "checkins", solo);
  if (ctx.route.page === "talk" && !solo) return walk(ctx, "talk", TALK, "Weekly 10-minute talk", "talks", false);

  const lastCheck = st.together.checkins[st.together.checkins.length - 1];
  const helps = solo ? null : who === "support"
    ? h("div", { class: "card stack" },
      h("h3", {}, "What would help me most"),
      h("p", { class: "muted" }, ctx.sub("{ME} sees this on {their} Today tab. It goes both ways.")),
      h("textarea", { value: st.supportHelps, oninput: e => update(x => { x.supportHelps = e.target.value; }, { silent: true }) }),
      h("button", { class: "btn block", onclick: () => toast("Saved") }, "Save"))
    : st.supportHelps ? h("div", { class: "card" }, h("p", { class: "eyebrow" }, ctx.sub("What would help {SUP} most")), h("p", {}, st.supportHelps)) : null;

  return h("div", { class: "stack" },
    h("h1", {}, solo ? "Check-in" : "Together"),
    h("p", { class: "muted" }, solo
      ? "Once a week, at your set time. Notes are optional; the point is a regular look back."
      : "Do these sitting together, phones down except this one. Notes are optional; talking is the point."),
    h("button", { class: "tile", style: "width:100%", onclick: () => ctx.go(`${who}/together/checkin`) },
      h("strong", {}, "Weekly check-in"),
      h("span", {}, (st.setup.checkinTime ? st.setup.checkinTime + " · " : "") + (lastCheck ? "Last one " + niceDate(lastCheck.date) : "Not done yet"))),
    solo ? null : h("button", { class: "tile", style: "width:100%", onclick: () => ctx.go(`${who}/together/talk`) },
      h("strong", {}, "Weekly 10-minute talk"),
      h("span", {}, "Appreciated, more of, to try. Pick a calm time, not in the middle of an argument.")),
    helps,
    st.together.checkins.length ? h("h3", {}, "Past check-ins") : null,
    history(ctx, st.together.checkins, questions),
  );
}
