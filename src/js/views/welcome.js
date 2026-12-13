// First screen: who is using the app right now.

import { h, toast } from "../util.js";
import { getState, applyShareCode } from "../store.js";

function isIOS() {
  return /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

// The hosted-link build defines window.tandemSave (see make_artifact.py); the plain file doesn't, so no card.
// A downloaded file is awkward on iPhone, so there the card explains the home-screen shortcut instead.
function saveCard() {
  if (typeof window.tandemSave !== "function") return null;
  if (isIOS()) {
    return h("div", { class: "card" },
      h("h3", {}, "Put it on your home screen"),
      h("p", {}, "In Safari, tap the Share button, then Add to Home Screen. It opens like an app from then on."),
      h("p", { class: "muted" }, "Your plan is saved in this browser, on this phone. Now and then, open Settings, tap Copy backup, and paste it into Notes, so clearing the browser doesn't lose it."));
  }
  return h("div", { class: "card" },
    h("h3", {}, "Keep a copy"),
    h("p", { class: "muted" }, "Save Tandem to this device as one file. It opens offline from then on and doesn't need this link."),
    h("button", {
      class: "btn block", onclick: async () => {
        try { await window.tandemSave(); toast("Saved"); }
        catch (err) { toast(err && err.code === "declined" ? "Not saved" : "Saving isn't available in this view"); }
      },
    }, "Save a copy"));
}

export function render(ctx) {
  const st = getState();
  const me = st.setup.myName || "Me";
  const supportName = st.setup.supportName || "Support person";
  let code = "";
  const err = h("p", { class: "muted", role: "alert" });

  const pasteBox = h("div", { class: "card", hidden: true },
    h("h3", {}, "Paste the setup code"),
    h("p", { class: "muted" }, "The person you're supporting can copy it from Settings on their side. It carries only the things you need: names, signal words, the words to use, and the check-in time."),
    h("textarea", { "aria-label": "Setup code", oninput: e => { code = e.target.value; } }),
    err,
    h("button", {
      class: "btn primary block", onclick: () => {
        try { applyShareCode(code); ctx.go("support/today"); }
        catch { err.textContent = "That code didn't work. Copy it again from Settings on their side."; }
      },
    }, "Use this code"),
  );

  // A device that finished setup with nobody supporting only shows the first tile.
  const showSupport = !st.setup.done || !ctx.solo;

  return h("div", { class: "stack" },
    h("div", {},
      h("h1", {}, "Tandem"),
      h("p", { class: "muted" }, "An 8-week plan for OCD and complex PTSD, one step at a time. Use it on your own, or with someone who supports you."),
    ),
    h("p", { class: "eyebrow" }, showSupport ? "Who's using it right now?" : "Your plan"),
    h("button", { class: "tile", style: "width:100%", onclick: () => ctx.go("me/today") },
      h("strong", {}, st.setup.done ? me : "I'm doing the plan"),
      h("span", {}, st.setup.done ? "Your plan, tools and worksheets" : "Start here: a few setup questions first")),
    showSupport ? h("button", {
      class: "tile", style: "width:100%", onclick: () => {
        if (st.setup.done && !ctx.solo) ctx.go("support/today");
        else pasteBox.hidden = false;
      },
    }, h("strong", {}, st.setup.done ? supportName : "I'm supporting someone"),
    h("span", {}, st.setup.done ? "How to support " + me + ", one week at a time" : "Paste the setup code they give you")) : null,
    pasteBox,
    saveCard(),
    h("p", { class: "muted" }, "Everything stays on this device. Nothing is sent anywhere."),
  );
}
