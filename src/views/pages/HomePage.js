import React from "https://esm.sh/react@18.3.1";
import { profile } from "../../models/profile.model.js";

const h = React.createElement;

export function HomePage() {
  return h(
    "section",
    { id: "home", className: "hero-grid mx-auto min-h-screen max-w-7xl items-center px-5 pb-16 pt-28 md:px-8" },
    h(
      "div",
      { className: "max-w-3xl" },
      h("p", { className: "reveal eyebrow" }, "React + Three.js Portfolio"),
      h("h1", { className: "reveal mt-4 text-5xl font-black leading-tight md:text-7xl" }, "Vidhant Shriwas builds fast, animated web experiences."),
      h(
        "p",
        { className: "reveal hero-copy mt-6 max-w-2xl text-lg leading-8" },
        `Engineering student from ${profile.college}, focused on full-stack JavaScript, clean interfaces, API design, and deployable MERN products.`
      ),
      h(
        "div",
        { className: "reveal mt-8 flex flex-wrap gap-3" },
        h("a", { className: "btn-primary magnetic", href: "#projects" }, "View Projects"),
        h("a", { className: "btn-secondary magnetic", href: profile.github, target: "_blank", rel: "noreferrer" }, "GitHub"),
        h("a", { className: "btn-secondary magnetic", href: profile.leetcode, target: "_blank", rel: "noreferrer" }, "LeetCode")
      )
    ),
    h(
      "aside",
      { className: "reveal hero-panel floating-panel", "aria-label": "Developer summary" },
      h("img", { className: "avatar", src: `${profile.github}.png`, alt: "Vidhant Shriwas GitHub avatar" }),
      h("div", null, h("p", { className: "panel-label text-sm font-bold uppercase tracking-wider" }, "Currently building"), h("p", { className: "mt-2 text-2xl font-extrabold" }, "Modern MERN apps")),
      h(
        "div",
        { className: "stat-grid" },
        h("div", null, h("span", null, "Stack"), h("strong", null, "React + Node")),
        h("div", null, h("span", null, "LeetCode"), h("strong", null, `${profile.leetcodeSolved} solved`))
      )
    )
  );
}
