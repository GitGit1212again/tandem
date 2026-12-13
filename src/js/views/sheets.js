// Worksheets: saved entries plus a form. Worksheet H goes one question per screen.

import { h, todayKey, uid, slider, niceDate, toast, twoTap } from "../util.js";
import { getState, update } from "../store.js";
import { SHEETS } from "../../data/sheets.js";

let draft = null; // {sheet, values, step}

function input(f, values) {
  const set = v => { values[f.id] = v; };
  if (f.type === "textarea") return h("textarea", { value: values[f.id] || "", oninput: e => set(e.target.value) });
  if (f.type === "number") return h("input", { type: "number", min: "0", value: values[f.id] ?? "", oninput: e => set(e.target.value) });
  if (f.type === "rating") { if (values[f.id] == null) values[f.id] = 50; return slider(values[f.id], set); }
  if (f.type === "select") {
    return h("select", { onchange: e => set(e.target.value) },
      h("option", { value: "" }, "Choose…"), ...f.options.map(o => h("option", { value: o, selected: values[f.id] === o ? "" : null }, o)));
  }
  return h("input", { type: "text", value: values[f.id] || "", oninput: e => set(e.target.value) });
}

function save(id) {
  const entry = { id: uid(), date: todayKey(), ...draft.values };
  draft = null;
  update(st => { (st.me.sheets[id] = st.me.sheets[id] || []).push(entry); });
  toast("Saved");
}

export function render(ctx) {
  const id = ctx.route.arg;
  const sheet = SHEETS[id];
  if (!sheet) return h("p", {}, "Worksheet not found.");
  const ids = Object.keys(SHEETS);
  const next = ids[ids.indexOf(id) + 1];
  const entries = getState().me.sheets[id] || [];
  if (!draft || draft.sheet !== id) draft = { sheet: id, values: {}, step: 0 };

  let form;
  if (sheet.stepwise) {
    const f = sheet.fields[draft.step];
    const last = draft.step === sheet.fields.length - 1;
    form = h("div", { class: "card stack" },
      h("p", { class: "eyebrow" }, `Question ${draft.step + 1} of ${sheet.fields.length}`),
      h("h3", {}, f.label),
      input(f, draft.values),
      h("div", { class: "row" },
        draft.step > 0 ? h("button", { class: "btn", onclick: () => { draft.step--; update(() => {}); } }, "Back") : null,
        h("button", { class: "btn primary", onclick: () => { if (last) save(id); else { draft.step++; update(() => {}); } } }, last ? "Save" : "Next"),
      ));
  } else {
    form = h("div", { class: "card stack" },
      h("h3", {}, "New entry"),
      ...sheet.fields.map(f => h("div", {}, h("label", {}, f.label), input(f, draft.values))),
      h("button", { class: "btn primary block", onclick: () => save(id) }, "Save entry"));
  }

  const list = entries.length ? h("div", { class: "card" },
    h("h3", {}, `Saved (${entries.length})`),
    ...entries.slice().reverse().map(e => h("details", { class: "list-item" },
      h("summary", {}, `${niceDate(e.date)} · ${String(e[sheet.fields[0].id] || "").slice(0, 70) || "(blank)"}`),
      h("div", { class: "stack", style: "margin-top:8px" },
        ...sheet.fields.map(f => h("p", {}, h("strong", {}, f.label + ": "), String(e[f.id] ?? ""))),
        h("button", {
          class: "btn small ghost",
          onclick: twoTap(() => update(st => { st.me.sheets[id] = st.me.sheets[id].filter(x => x.id !== e.id); }), "Tap again to delete"),
        }, "Delete"))))) : null;

  return h("div", { class: "stack" },
    h("button", { class: "btn ghost small", onclick: () => ctx.go("me/tools") }, "All tools"),
    h("h1", {}, sheet.title),
    h("p", { class: "muted" }, sheet.intro),
    form,
    list,
    next && "ABC".includes(id) ? h("button", { class: "btn block", onclick: () => ctx.go(`me/tools/sheet/${next}`) }, "Next: " + SHEETS[next].title) : null,
  );
}
