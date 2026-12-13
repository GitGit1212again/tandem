// The Learn tab: a list of short pages, and one page at a time with next/back.

import { h } from "../util.js";
import { getState } from "../store.js";
import { md, dedent } from "../md.js";
import { MY_GUIDE } from "../../data/my-guide.js";
import { SUPPORT_GUIDE } from "../../data/support-guide.js";

function moreOfBlock(ctx) {
  const lines = getState().setup.moreOf.filter(x => x && x.trim());
  if (!lines.length) return "";
  return ctx.sub("**What {ME} would like more of:**\n\n") + lines.map((l, i) => `${i + 1}. ${l}`).join("\n");
}

// A line that starts with `~sup ` stays only when there is a support person, `~solo ` only when there isn't.
// A list bullet may come before the marker.
function pickLines(text, solo) {
  return text.split("\n").flatMap(line => {
    const m = line.match(/^(\s*(?:[-*]\s+)?)~(sup|solo)\s+(.*)$/);
    if (!m) return [line];
    return (m[2] === "solo") === solo ? [m[1] + m[3]] : [];
  }).join("\n");
}

export function render(ctx) {
  const who = ctx.route.who;
  const guide = (who === "me" ? MY_GUIDE : SUPPORT_GUIDE).filter(p => !p.sup || !ctx.solo);
  const id = ctx.route.page;
  const i = guide.findIndex(p => p.id === id);

  if (i < 0) {
    return h("div", { class: "stack" },
      h("h1", {}, who === "me" ? "Learn" : ctx.sub("Supporting {ME}")),
      h("p", { class: "muted" }, "Short pages. The Today tab tells you which one to read each week."),
      h("div", { class: "stack" }, ...guide.map(p => h("button", { class: "tile", style: "width:100%", onclick: () => ctx.go(`${who}/learn/${p.id}`) },
        h("strong", {}, ctx.sub(p.title)), h("span", {}, ctx.sub(p.blurb))))),
    );
  }

  const page = guide[i];
  const body = ctx.sub(pickLines(dedent(page.md), ctx.solo).replace("{MOREOF}", moreOfBlock(ctx)));
  const prev = guide[i - 1], next = guide[i + 1];
  return h("div", { class: "stack" },
    h("button", { class: "btn ghost small", onclick: () => ctx.go(`${who}/learn`) }, "All pages"),
    h("article", { class: "md" }, h("h1", {}, ctx.sub(page.title)), h("div", { html: md(body) })),
    h("div", { class: "row" },
      prev ? h("button", { class: "btn", onclick: () => ctx.go(`${who}/learn/${prev.id}`) }, "Back") : h("span"),
      next ? h("button", { class: "btn primary", onclick: () => ctx.go(`${who}/learn/${next.id}`) }, "Next: " + ctx.sub(next.title)) : h("button", { class: "btn primary", onclick: () => ctx.go(`${who}/today`) }, "Back to Today"),
    ),
  );
}
