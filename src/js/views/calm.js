// Calm: step-by-step grounding, a breathing pacer, and flashback steps.
// The person doing the plan gets the self-help version; the support person gets "how to help {ME}" steps.

import { h, todayKey } from "../util.js";
import { getState, update, day } from "../store.js";

let mode = "";   // "" = menu, "senses", "breathe", "flash", "help"
let idx = 0;

const SENSES = [
  ["5", "Name 5 things you can see."],
  ["4", "Name 4 things you can touch. Touch them."],
  ["3", "Name 3 things you can hear."],
  ["2", "Name 2 things you can smell."],
  ["1", "Name 1 thing you can taste."],
];

const FLASH = [
  ["Name it", "\"I'm having a flashback.\""],
  ["It's old", "\"This feeling is old. I'm an adult now, and I have choices I didn't have then.\""],
  ["Feet and date", "Press your feet into the floor. Say today's date, where you are, and \"I'm safe right now.\""],
  ["Breathe", "In for 4, out for 6. The next screen paces it for you."],
  ["Be kind to yourself", "Talk to yourself the way you'd talk to someone you love. Answer the inner critic instead of agreeing with it."],
  ["Wait to decide", "No big decisions or important messages until this passes. It passes, usually within minutes to hours."],
];

const HELP = [
  ["Stay calm and close", "Slow voice. Sit at {ME}'s level. Ask before touching: \"Can I hold your hand?\""],
  ["Bring {ME} back to now", "\"You're safe. It's {DATE}. We're at [place]. I'm right here.\""],
  ["Breathe together", "In for 4, out for 6, out loud. The next screen paces it for both of you."],
  ["Use the senses", "\"Tell me 5 things you can see.\" Or cold water, a blanket, something to hold."],
  ["Don't ask what happened", "Don't talk it through now. That can wait."],
  ["Stay until it passes", "Then ask: \"What do you need now?\""],
];

function stepper(ctx, steps, title, onDone) {
  const [big, text] = steps[idx];
  const last = idx === steps.length - 1;
  const date = new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
  return h("div", { class: "stack center" },
    h("p", { class: "eyebrow" }, title),
    h("div", { class: "steps-dots" }, ...steps.map((_, i) => h("i", { class: i === idx ? "on" : "" }))),
    h("div", { class: big.length < 3 ? "big-num" : "" }, big.length < 3 ? big : h("h1", {}, ctx.sub(big))),
    h("p", { class: "say", style: "text-align:left" }, ctx.sub(text).replace("{DATE}", date)),
    h("div", { class: "row" },
      idx > 0 ? h("button", { class: "btn", onclick: () => { idx--; update(() => {}); } }, "Back") : null,
      h("button", {
        class: "btn primary", onclick: () => {
          if (last) { onDone(); return; }
          idx++;
          update(() => {});
        },
      }, last ? "Done" : "Next"),
    ),
    h("button", { class: "btn ghost block", onclick: () => { mode = ""; idx = 0; update(() => {}); } }, "Back to Calm"),
  );
}

function breathe(ctx) {
  const ball = h("div", { class: "breath", "aria-hidden": "true" });
  const label = h("h2", { class: "center", "aria-live": "polite" }, "Get comfortable");
  const count = h("p", { class: "center muted" }, "2 minutes");
  let rounds = 0;
  const cycle = () => {
    if (!ball.isConnected) return;
    if (rounds >= 12) { label.textContent = "Done. Notice how you feel."; count.textContent = ""; return; }
    rounds++;
    label.textContent = "Breathe in… 4";
    ball.style.transitionDuration = "4s";
    ball.style.transform = "scale(1)";
    setTimeout(() => {
      if (!ball.isConnected) return;
      label.textContent = "Breathe out… 6";
      ball.style.transitionDuration = "6s";
      ball.style.transform = "scale(0.55)";
      count.textContent = `${12 - rounds} breaths left`;
      setTimeout(cycle, 6000);
    }, 4000);
  };
  setTimeout(cycle, 800);
  return h("div", { class: "stack" },
    h("p", { class: "eyebrow center" }, "In for 4, out for 6"),
    ball, label, count,
    h("button", {
      class: "btn ghost block", onclick: () => {
        if (ctx.route.who === "me") update(() => { day(todayKey()).grounding = true; });
        mode = ""; idx = 0; update(() => {});
      },
    }, "Back to Calm"),
  );
}

// The Calm button always opens the menu, never a half-finished run from earlier.
export function reset() {
  mode = "";
  idx = 0;
}

function finish(ctx) {
  if (ctx.route.who === "me") update(() => { day(todayKey()).grounding = true; });
  mode = ""; idx = 0;
  update(() => {});
}

export function render(ctx) {
  const who = ctx.route.who;
  if (mode === "senses") return stepper(ctx, SENSES, "5-4-3-2-1", () => finish(ctx));
  if (mode === "flash") return stepper(ctx, FLASH, "Flashback", () => { mode = "breathe"; idx = 0; update(() => {}); });
  if (mode === "help") return stepper(ctx, HELP, ctx.sub("Helping {ME}"), () => finish(ctx));
  if (mode === "breathe") return breathe(ctx);

  const pick = (m, title, sub) => h("button", { class: "tile", style: "width:100%", onclick: () => { mode = m; idx = 0; update(() => {}); } },
    h("strong", {}, title), h("span", {}, sub));

  if (who === "support") {
    const word = getState().setup.flashWord;
    return h("div", { class: "stack" },
      h("h1", {}, ctx.sub("Help {ME} feel safe")),
      word ? h("p", { class: "muted" }, ctx.sub(`When {ME} says "${word}", it's a flashback: stop what you're doing, no disappointment.`)) : null,
      pick("help", ctx.sub("Walk me through helping {ME}"), "Six steps, one at a time"),
      pick("breathe", "Breathe together", "2 minutes, paced"),
      pick("senses", "5-4-3-2-1 together", ctx.sub("Ask {ME} each one, out loud")),
    );
  }
  return h("div", { class: "stack" },
    h("h1", {}, "Calm"),
    h("p", { class: "muted" }, "Pick one. Each goes one step at a time."),
    pick("senses", "5-4-3-2-1", "Come back to the room through your senses"),
    pick("breathe", "Breathe", "In for 4, out for 6, for 2 minutes"),
    pick("flash", "I'm in a flashback", "Six steps, then breathing"),
    h("p", { class: "muted" }, "Cold water on your face or hands works fast too."),
  );
}
