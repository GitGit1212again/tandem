// First-run setup (one question per screen) and the Settings page.

import { h, todayKey, hashPin, toast } from "../util.js";
import { getState, update, makeShareCode, backupText, restoreBackup, isSolo } from "../store.js";

let step = 0;

function field(label, hint, input) {
  return h("div", {}, h("label", {}, label, hint ? h("div", { class: "hint" }, hint) : null), input);
}

function text(key, attrs = {}) {
  return h("input", {
    type: "text", value: getState().setup[key] || "", ...attrs,
    oninput: e => update(s => { s.setup[key] = e.target.value; }, { silent: true }),
  });
}

function pronounSelect() {
  const sel = h("select", { onchange: e => update(s => { s.setup.pronoun = e.target.value; }, { silent: true }) },
    ...[["they", "they / them"], ["she", "she / her"], ["he", "he / him"]].map(([v, l]) =>
      h("option", { value: v, selected: getState().setup.pronoun === v ? "" : null }, l)));
  return sel;
}

function moreOfInputs() {
  return h("div", { class: "stack" }, ...[0, 1, 2].map(i => h("input", {
    type: "text", value: getState().setup.moreOf[i] || "", placeholder: "I'd like you to...",
    "aria-label": "More of, line " + (i + 1),
    oninput: e => update(s => { s.setup.moreOf[i] = e.target.value; }, { silent: true }),
  })));
}

function pinInput() {
  return h("input", {
    type: "password", inputmode: "numeric", autocomplete: "new-password", placeholder: "Leave blank for no PIN",
    oninput: e => update(s => { s.setup.pinHash = e.target.value ? hashPin(e.target.value) : ""; }, { silent: true }),
  });
}

// Screens that only make sense with a support person are left out when there isn't one.
function wizardSteps(ctx) {
  const solo = isSolo();
  const all = [
    () => h("div", { class: "stack" },
      h("h1", {}, "Let's set this up"),
      h("p", {}, "A few questions, one at a time. You can change any answer later in Settings."),
      field("Your name", null, text("myName")),
      field("A support person's name (optional)", "Someone close who'll help along the way. They get their own short side of the app. Leave this blank to do it on your own; you can add them any time in Settings.", text("supportName")),
    ),
    solo ? null : () => h("div", { class: "stack" },
      h("h2", {}, "How should their side refer to you?"),
      field("Pronouns", "Their pages use this when they talk about you.", pronounSelect()),
    ),
    () => {
      if (!getState().setup.startDate) update(s => { s.setup.startDate = todayKey(); }, { silent: true });
      return h("div", { class: "stack" },
        h("h2", {}, "When does week 1 start?"),
        h("p", { class: "muted" }, "Today is fine. The Today tab moves to the next week every 7 days from this date."),
        field("Start date", null, text("startDate", { type: "date" })),
      );
    },
    () => h("div", { class: "stack" },
      h("h2", {}, "Your daily window"),
      h("p", {}, "One fixed time a day for anything to do with the main worry. Outside it, you say \"not now, at [time].\" Pick a time well before bed."),
      field("Window time", null, text("windowTime", { type: "time" })),
    ),
    () => h("div", { class: "stack" },
      h("h2", {}, "Weekly check-in"),
      h("p", {}, solo
        ? "15 minutes, same time every week, on your own. The Check-in tab walks you through it."
        : "15 minutes, same time every week, with your support person. The Together tab walks you both through it."),
      field("Day and time", "For example: Sunday 7pm", text("checkinTime")),
    ),
    solo ? null : () => h("div", { class: "stack" },
      h("h2", {}, "Two signal words"),
      h("p", {}, "Short words you can say when it's hard to explain. Their side shows what each one means for them."),
      field("\"I'm in the loop\"", "They stay close and respond to you, not the question.", text("loopWord")),
      field("\"I'm in a flashback\"", "They stop, comfort you, and help you ground.", text("flashWord")),
    ),
    solo ? null : () => h("div", { class: "stack" },
      h("h2", {}, "What you'd like more of"),
      h("p", {}, "These show on their side. Write them as asks they can act on. You can leave them blank and add them later."),
      moreOfInputs(),
    ),
    () => h("div", { class: "stack" },
      h("h2", {}, "A light lock for your side"),
      h("p", {}, "If you share this device, a PIN keeps your worksheets out of a casual glance. It isn't strong security. The Calm button never asks for it."),
      field("PIN", null, pinInput()),
    ),
    () => h("div", { class: "stack" },
      h("h1", {}, "You're set up"),
      h("p", {}, ctx.sub("The Today tab shows this week's steps. Each step has a button that takes you to what it needs.")),
      solo ? null : h("div", { class: "card" },
        h("h3", {}, ctx.sub("Giving {SUP} their side")),
        h("p", {}, "Same device: they tap their name on the first screen. Their own phone: send them the link or the file, have them open it, and paste the setup code from Settings."),
      ),
    ),
  ];
  return all.filter(Boolean);
}

export function renderWizard(ctx) {
  const steps = wizardSteps(ctx);
  step = Math.min(step, steps.length - 1);
  const last = step === steps.length - 1;
  return h("div", { class: "stack" },
    h("div", { class: "steps-dots", "aria-label": `Step ${step + 1} of ${steps.length}` }, ...steps.map((_, i) => h("i", { class: i === step ? "on" : "" }))),
    steps[step](),
    h("div", { class: "row" },
      step > 0 ? h("button", { class: "btn", onclick: () => { step--; ctx.go("me/today"); update(() => {}); } }, "Back") : null,
      h("button", {
        class: "btn primary", onclick: () => {
          if (last) { update(s => { s.setup.done = true; }); step = 0; ctx.go("me/today"); }
          else { step++; update(() => {}); }
        },
      }, last ? "Go to Today" : "Next"),
    ),
  );
}

export function renderSettings(ctx) {
  const st = getState();
  const isMe = ctx.route.who === "me";
  const solo = isSolo();
  const code = isMe && !solo ? makeShareCode() : "";
  let restoreText = "";

  const shareCard = isMe && !solo ? h("div", { class: "card" },
    h("h3", {}, "Setup code for your support person's phone"),
    h("p", { class: "muted" }, "Only names, signal words, the words to use, your \"more of\" lines and the check-in time. Never your worksheets, ladder or logs."),
    h("textarea", { readonly: true, value: code, "aria-label": "Setup code" }),
    h("button", {
      class: "btn block", onclick: async () => {
        try { await navigator.clipboard.writeText(code); toast("Copied"); } catch { toast("Select the text and copy it"); }
      },
    }, "Copy code"),
  ) : null;

  return h("div", { class: "stack" },
    h("h1", {}, "Settings"),
    isMe ? h("div", { class: "card stack" },
      field("Your name", null, text("myName")),
      field("Support person's name", "Optional. Add a name and the support side, signal words and Together tab appear. Clear it to go back to doing this on your own.", text("supportName")),
      solo ? null : field("How their side refers to you", null, pronounSelect()),
      field("Week 1 start date", null, text("startDate", { type: "date" })),
      field("Daily window time", null, text("windowTime", { type: "time" })),
      field("Weekly check-in", null, text("checkinTime")),
      field("Decision date (optional)", "A day to decide a real open question you keep going round on, with what you know by then.", text("decisionDate", { type: "date" })),
      solo ? null : field("\"I'm in the loop\" word", null, text("loopWord")),
      solo ? null : field("\"I'm in a flashback\" word", null, text("flashWord")),
      solo ? null : field("What you say instead of asking again", null, text("askAgainWords")),
      solo ? null : field("What you'd like more of", "Shows on their side.", moreOfInputs()),
      field("PIN for your side", st.setup.pinHash ? "A PIN is set. Type a new one to change it, or clear it." : "No PIN set.", pinInput()),
      h("button", { class: "btn primary block", onclick: () => { update(s => { s.setup.done = true; }); toast("Saved"); } }, "Save"),
    ) : h("p", { class: "muted" }, "Names and words are set on " + ctx.sub("{ME}") + "'s side."),
    shareCard,
    h("div", { class: "card" },
      h("h3", {}, "Backup"),
      h("p", { class: "muted" }, "Everything on this device as text. Keep it somewhere private; it includes worksheets."),
      h("button", {
        class: "btn block", onclick: async () => {
          try { await navigator.clipboard.writeText(backupText()); toast("Backup copied"); } catch { toast("Couldn't copy"); }
        },
      }, "Copy backup"),
      h("label", {}, "Restore from a backup"),
      h("textarea", { oninput: e => { restoreText = e.target.value; }, "aria-label": "Backup text" }),
      h("button", {
        class: "btn block", onclick: () => {
          try { restoreBackup(restoreText); toast("Restored"); } catch { toast("That backup didn't load"); }
        },
      }, "Restore"),
    ),
  );
}
