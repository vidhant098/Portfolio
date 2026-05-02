import React from "https://esm.sh/react@18.3.1";
import { profile } from "../../models/profile.model.js";

const h = React.createElement;

export function Header() {
  return h(
    "header",
    { className: "fixed left-0 top-0 z-30 w-full border-b border-ink/10 bg-paper/80 backdrop-blur-xl" },
    h(
      "div",
      { className: "top-contact-strip" },
      h("a", { href: `mailto:${profile.email}` }, profile.email),
      h("a", { href: `tel:+91${profile.phone}` }, `+91 ${profile.phone}`)
    ),
    h(
      "nav",
      {
        className: "mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8",
        "aria-label": "Primary navigation",
      },
      h("a", { href: "#home", className: "text-sm font-extrabold tracking-wide" }, "VIDHANT", h("span", { className: "text-coral" }, ".")),
      h(
        "div",
        { className: "hidden items-center gap-7 text-sm font-semibold md:flex" },
        ["skills", "projects", "contact"].map((item) =>
          h("a", { key: item, className: "nav-link", href: `#${item}` }, item[0].toUpperCase() + item.slice(1))
        )
      ),
      h("a", { className: "nav-cta", href: `mailto:${profile.email}` }, "Hire Me")
    )
  );
}
