// Entry: shell, hash router, and the text tokens shared by every view.

import { h, hashPin, weekNumber } from "./util.js";
import { getState, update, onChange, isSolo } from "./store.js";
import * as welcome from "./views/welcome.js";
import * as setup from "./views/setup.js";
import * as today from "./views/today.js";
import * as learn from "./views/learn.js";
import * as tools from "./views/tools.js";
import * as exposure from "./views/exposure.js";
import * as sheets from "./views/sheets.js";
import * as calm from "./views/calm.js";
import * as together from "./views/together.js";
import * as support from "./views/support.js";

const TABS = {
  me: [["today", "Today"], ["tools", "Tools"], ["learn", "Learn"], ["together", "Together"]],
  support: [["today", "Today"], ["learn", "Learn"], ["together", "Together"]],
};

let unlocked = false;

// {ME} the person doing the plan, {SUP} the support person, {them}/{their} the pronoun chosen in setup.
function sub(text) {
  const s = getState().setup;
  const pron = { they: ["them", "their"], she: ["her", "her"], he: ["him", "his"] }[s.pronoun] || ["them", "their"];
  return String(text)
    .replace(/\{ME\}/g, s.myName || "Me")
    .replace(/\{SUP\}/g, s.supportName || "your support person")
    .replace(/\{them\}/g, pron[0])
    .replace(/\{their\}/g, pron[1]);
}

function go(path) {
  if (location.hash === "#" + path) render();
  else location.hash = path;
}

function route() {
  const parts = location.hash.replace(/^#/, "").split("/").filter(Boolean);
  return { who: parts[0] || "", tab: parts[1] || "today", page: parts[2] || "", arg: parts[3] || "" };
}

// Turn a week step's `go` value into a route.
export function stepPath(who, target) {
  if (!target) return null;
  if (target === "calm") return `${who}/calm`;
  if (target === "settings") return `${who}/settings`;
  const [kind, id] = target.split(":");
  if (kind === "learn") return `${who}/learn/${id}`;
  if (kind === "sheet") return `${who}/tools/sheet/${id}`;
  if (kind === "together") return `${who}/together/${id}`;
  if (kind === "tool") return id === "exposure" ? `${who}/tools/exposure` : `${who}/tools/${id}`;
  return null;
}

function pinGate(ctx) {
  let pin = "";
  const msg = h("p", { class: "muted" }, "Enter your PIN.");
  return h("div", { class: "stack" },
    h("h1", {}, "Locked"),
    msg,
    h("input", { type: "password", inputmode: "numeric", autocomplete: "off", "aria-label": "PIN", oninput: e => { pin = e.target.value; } }),
    h("button", {
      class: "btn primary block", onclick: () => {
        if (hashPin(pin) === getState().setup.pinHash) { unlocked = true; render(); }
        else msg.textContent = "That PIN didn't match. Try again.";
      },
    }, "Unlock"),
    h("button", { class: "btn ghost block", onclick: () => ctx.go("") }, "Back"),
  );
}

function render() {
  const st = getState();
  const r = route();
  const view = document.getElementById("view");
  const tabs = document.getElementById("tabs");
  const who = document.getElementById("who");
  const title = document.getElementById("title");
  const solo = isSolo();
  const ctx = { go, sub, route: r, stepPath, solo };
  ctx.week = weekNumber(st.setup.startDate);

  view.replaceChildren();
  tabs.replaceChildren();

  if (r.who !== "me" && r.who !== "support") {
    who.hidden = true;
    title.textContent = "Tandem";
    view.append(welcome.render(ctx));
    return;
  }

  who.hidden = false;
  who.textContent = r.who === "me" ? (st.setup.myName || "Me") : (st.setup.supportName || "Support");
  if (st.active !== r.who) update(s => { s.active = r.who; }, { silent: true });

  // Calm never asks for the PIN.
  if (r.who === "me" && st.setup.pinHash && !unlocked && r.tab !== "calm") {
    title.textContent = "Tandem";
    view.append(pinGate(ctx));
    return;
  }

  const togetherLabel = solo && r.who === "me" ? "Check-in" : "Together";
  const wizard = r.who === "me" && !st.setup.done && r.tab !== "settings" && r.tab !== "calm";
  if (!wizard) for (const [id, label] of TABS[r.who]) {
    tabs.append(h("button", {
      type: "button", "aria-current": r.tab === id ? "page" : null,
      onclick: () => go(`${r.who}/${id}`),
    }, id === "together" ? togetherLabel : label));
  }

  let node;
  if (wizard) node = setup.renderWizard(ctx);
  else if (r.tab === "today") node = r.who === "me" ? today.renderMe(ctx) : today.renderSupport(ctx);
  else if (r.tab === "learn") node = learn.render(ctx);
  else if (r.tab === "tools" && r.page === "exposure") node = exposure.render(ctx);
  else if (r.tab === "tools" && r.page === "sheet") node = sheets.render(ctx);
  else if (r.tab === "tools" && r.who === "support") node = support.render(ctx);
  else if (r.tab === "tools") node = tools.render(ctx);
  else if (r.tab === "together") node = together.render(ctx);
  else if (r.tab === "calm") node = calm.render(ctx);
  else if (r.tab === "settings") node = setup.renderSettings(ctx);
  else node = h("p", {}, "Page not found.");

  title.textContent = { today: "Today", learn: "Learn", tools: "Tools", together: togetherLabel, calm: "Calm", settings: "Settings" }[r.tab] || "Tandem";
  view.append(node);
}

document.getElementById("calm").addEventListener("click", () => {
  const r = route();
  const who = r.who === "support" ? "support" : r.who === "me" ? "me" : (getState().active || "me");
  calm.reset();
  go(`${who}/calm`);
});
document.getElementById("who").addEventListener("click", () => go(""));

window.addEventListener("hashchange", () => { render(); document.getElementById("view").focus({ preventScroll: true }); window.scrollTo(0, 0); });
onChange(render);
render();
