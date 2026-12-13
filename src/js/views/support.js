// The support person's quick tools: "{ME} wants to ask again" and the phone-free timer.

import { h, fmtClock } from "../util.js";
import { getState, update } from "../store.js";

let freeEnd = 0;
let tick = null;

function again(ctx) {
  const words = getState().setup.askAgainWords || "I'm wanting to ask again.";
  return h("div", { class: "stack" },
    h("p", { class: "eyebrow" }, ctx.sub(`{ME} said "${words}"`)),
    h("h1", {}, ctx.sub("That's {ME} doing the hard part.")),
    h("p", {}, "Don't answer the question, and don't refuse anything. Respond to the person:"),
    h("p", { class: "say" }, "\"Thank you for telling me. I get why it keeps coming back. Come sit with me.\""),
    h("ul", {},
      h("li", {}, "Put your phone down."),
      h("li", {}, "Sit close, hug if it's welcome, or go for a walk together."),
      h("li", {}, "Stay until it settles.")),
    h("div", { class: "card warm" },
      h("h3", {}, ctx.sub("If {ME} asks anyway")),
      h("p", {}, "It was too much right then, and that's okay. Answer briefly and kindly, in a sentence or two, and stay close. Never \"we've been over this.\"")),
    h("button", { class: "btn primary block", onclick: () => ctx.go("support/today") }, "Done"),
  );
}

function phoneFree(ctx) {
  const running = freeEnd > Date.now();
  const start = mins => {
    freeEnd = Date.now() + mins * 60000;
    if (!tick) {
      tick = setInterval(() => {
        const el = document.querySelector("[data-free]");
        if (el) el.textContent = fmtClock((freeEnd - Date.now()) / 1000);
        if (Date.now() >= freeEnd) { clearInterval(tick); tick = null; if (navigator.vibrate) navigator.vibrate([200, 100, 200]); update(() => {}); }
      }, 500);
    }
    update(() => {});
  };
  return h("div", { class: "stack" },
    h("h1", {}, "Phone-free time"),
    h("p", {}, ctx.sub("Phone face-down, Do Not Disturb on. Eat, walk, talk, or lie together with {ME}.")),
    running
      ? h("div", { class: "card center" },
        h("div", { class: "big-num", "data-free": "1" }, fmtClock((freeEnd - Date.now()) / 1000)),
        h("p", { class: "muted" }, "Put the phone down now. It'll buzz when time's up."),
        h("button", { class: "btn block", onclick: () => { freeEnd = 0; update(() => {}); } }, "End early"))
      : h("div", { class: "grid2" },
        h("button", { class: "btn primary", onclick: () => start(20) }, "20 minutes"),
        h("button", { class: "btn primary", onclick: () => start(30) }, "30 minutes")),
    h("button", { class: "btn ghost block", onclick: () => ctx.go("support/today") }, "Back to Today"),
  );
}

export function render(ctx) {
  if (ctx.route.page === "again") return again(ctx);
  if (ctx.route.page === "phonefree") return phoneFree(ctx);
  return h("p", {}, "Nothing here.");
}
