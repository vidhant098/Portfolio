import React from "https://esm.sh/react@18.3.1";
import { skills } from "../../models/profile.model.js";

const h = React.createElement;

export function SkillsPage() {
  return h(
    "section",
    { id: "skills", className: "section-band section-dark-muted", "data-page": "skills" },
    h(
      "div",
      { className: "mx-auto max-w-7xl px-5 py-20 md:px-8" },
      h("div", { className: "section-heading reveal" }, h("p", { className: "eyebrow" }, "Tech Stack"), h("h2", null, "Tools Vidhant works with")),
      h(
        "div",
        { className: "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" },
        skills.map(([title, text]) => h("article", { key: title, className: "skill-card reveal tilt-card" }, h("span", null, title), h("strong", null, text)))
      )
    )
  );
}
