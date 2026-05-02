import React from "https://esm.sh/react@18.3.1";
import { profile } from "../../models/profile.model.js";

const h = React.createElement;

export function ContactPage() {
  return h(
    "section",
    { id: "contact", className: "section-band section-dark-strong text-white", "data-page": "contact" },
    h(
      "div",
      { className: "mx-auto grid max-w-7xl gap-8 px-5 py-20 md:grid-cols-[1fr_auto] md:items-center md:px-8" },
      h(
        "div",
        { className: "reveal" },
        h("p", { className: "eyebrow text-amber" }, "Contact"),
        h("h2", { className: "mt-3 text-4xl font-black md:text-5xl" }, "Let us build something useful."),
        h("p", { className: "mt-4 max-w-2xl text-white/70" }, "Available for web development work, internship opportunities, and collaborative MERN stack projects."),
        h(
          "div",
          { className: "contact-list mt-8" },
          h("a", { href: `mailto:${profile.email}` }, h("span", null, "Email"), h("strong", null, profile.email)),
          h("a", { href: `tel:+91${profile.phone}` }, h("span", null, "Phone"), h("strong", null, `+91 ${profile.phone}`)),
          profile.linkedin
            ? h("a", { href: profile.linkedin, target: "_blank", rel: "noreferrer" }, h("span", null, "LinkedIn"), h("strong", null, "View Profile"))
            : null
        )
      ),
      h(
        "div",
        { className: "reveal flex flex-wrap gap-3 md:justify-end" },
        h("a", { className: "btn-light magnetic", href: `mailto:${profile.email}` }, "Email Vidhant"),
        h("a", { className: "btn-outline-light magnetic", href: `tel:+91${profile.phone}` }, "Call"),
        profile.linkedin
          ? h("a", { className: "btn-outline-light magnetic", href: profile.linkedin, target: "_blank", rel: "noreferrer" }, "LinkedIn")
          : null,
        h("a", { className: "btn-outline-light magnetic", href: profile.github, target: "_blank", rel: "noreferrer" }, "GitHub")
      )
    )
  );
}
