"use strict";
// Safe DOM builder: text is never parsed as HTML.
const el = (tag, text, props = {}) => Object.assign(document.createElement(tag), props, text ? { textContent: text } : {});
const ALLOWED = ["github.com", "edelweissnf.github.io", "learnhypersheets.com", "www.notion.so", "notion.so"];
function link(url, text) {
  try {
    const u = new URL(url);
    if (u.protocol === "https:" && (ALLOWED.includes(u.hostname) || u.hostname.endsWith(".notion.site")))
      return el("a", text, { href: u.href, target: "_blank", rel: "noopener noreferrer" });
  } catch (e) {}
  return el("span", text + " (link not added yet)");
}
function card(title, ...children) {
  const c = el("article", "", { className: "box" });
  c.append(el("h3", title), ...children);
  return c;
}
