// Tiny Markdown renderer for the guide text: headings, paragraphs, bold, italic,
// bullet and numbered lists (one level of nesting), tables and block quotes.

import { esc } from "./util.js";

function inline(text) {
  return esc(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>");
}

function renderList(lines, start) {
  const ordered = /^\d+\.\s/.test(lines[start].trim());
  const tag = ordered ? "ol" : "ul";
  let html = `<${tag}>`;
  let i = start;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) break;
    const top = /^(\d+\.|-)\s+(.*)$/.exec(line);
    if (top) {
      html += `<li>${inline(top[2])}`;
      i++;
      const subs = [];
      while (i < lines.length && /^\s{2,}(\d+\.|-)\s+/.test(lines[i])) subs.push(lines[i++].trim());
      if (subs.length) html += renderList(subs, 0).html;
      html += "</li>";
    } else break;
  }
  return { html: html + `</${tag}>`, next: i };
}

// build.py indents every module line, template text included; strip the shared indent.
export function dedent(src) {
  const lines = src.replace(/\r/g, "").split("\n");
  const indents = lines.filter(l => l.trim()).map(l => /^ */.exec(l)[0].length);
  const common = indents.length ? Math.min(...indents) : 0;
  return common ? lines.map(l => l.slice(Math.min(common, /^ */.exec(l)[0].length))).join("\n") : lines.join("\n");
}

export function md(src) {
  const lines = src.replace(/\r/g, "").split("\n");
  let html = "";
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    const head = /^(#{2,3})\s+(.*)$/.exec(line);
    if (head) {
      const lvl = head[1].length;
      html += `<h${lvl}>${inline(head[2])}</h${lvl}>`;
      i++;
      continue;
    }
    if (/^(\d+\.|-)\s+/.test(line)) {
      const r = renderList(lines, i);
      html += r.html;
      i = r.next;
      continue;
    }
    if (line.startsWith(">")) {
      const buf = [];
      while (i < lines.length && lines[i].startsWith(">")) buf.push(lines[i++].replace(/^>\s?/, ""));
      html += `<blockquote>${inline(buf.join(" "))}</blockquote>`;
      continue;
    }
    if (line.startsWith("|")) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith("|")) rows.push(lines[i++]);
      const cells = r => r.trim().replace(/^\||\|$/g, "").split("|").map(c => c.trim());
      const headRow = cells(rows[0]);
      const body = rows.slice(2).map(cells);
      html += `<div class="table-scroll"><table><thead><tr>${headRow.map(c => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>`;
      html += body.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join("")}</tr>`).join("");
      html += "</tbody></table></div>";
      continue;
    }
    const buf = [];
    while (i < lines.length && lines[i].trim() && !/^(#{2,3}\s|\d+\.\s|-\s|>|\|)/.test(lines[i])) buf.push(lines[i++]);
    html += `<p>${inline(buf.join(" "))}</p>`;
  }
  return html;
}
