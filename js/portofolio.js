"use strict";
for (const p of PROJECTS) {
  const links = el("p");
  links.append(link(p.repo, "Repository"));
  if (p.demo) links.append(link(p.demo, "Live demo"));
  document.getElementById(p.featured ? "featured" : "archive").append(card(p.name,
    el("p", p.status, { className: "tag" }), el("p", p.text), el("p", "Features: " + p.features),
    el("p", "Stack: " + p.stack), el("p", "Learned: " + p.learned), links));
}
