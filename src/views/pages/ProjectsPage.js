import React from "https://esm.sh/react@18.3.1";
import { projects } from "../../models/profile.model.js";

const h = React.createElement;

export function ProjectsPage() {
  return h(
    "section",
    { id: "projects", className: "section-band", "data-page": "projects" },
    h(
      "div",
      { className: "mx-auto max-w-7xl px-5 py-20 md:px-8" },
      h(
        "div",
        { className: "section-heading reveal" },
        h("p", { className: "eyebrow" }, "Featured Projects"),
        h("h2", null, "Live projects with deployable product flow")
      ),
      h(
        "div",
        { className: "project-list" },
        projects.map((project) =>
          h(
            "article",
            { key: project.name, className: "project-card reveal tilt-card" },
            h(
              "div",
              { className: "project-content" },
              h(
                "div",
                { className: "project-topline" },
                h(
                  "div",
                  { className: "project-title-block" },
                  h("p", { className: "project-kicker" }, project.type),
                  h("h3", { className: "animated-project-name" }, project.name)
                ),
                h(
                  "div",
                  { className: "project-actions" },
                  project.liveUrl
                    ? h("a", { className: "btn-primary magnetic", href: project.liveUrl, target: "_blank", rel: "noreferrer" }, "Live Demo")
                    : null,
                  h("a", { className: "btn-secondary magnetic", href: project.sourceUrl, target: "_blank", rel: "noreferrer" }, "GitHub Code")
                )
              ),
              h("p", { className: "project-description" }, project.description),
              h(
                "div",
                { className: "project-specs" },
                project.specs.map((spec) => h("span", { key: spec }, spec))
              )
            ),
            h(
              "div",
              { className: "project-visual", "aria-hidden": "true" },
              h("div", { className: "plate" }),
              h("div", { className: "order-card one" }),
              h("div", { className: "order-card two" }),
              h("div", { className: "orbit-ring" })
            )
          )
        )
      )
    )
  );
}
