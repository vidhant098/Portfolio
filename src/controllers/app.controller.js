import React, { useEffect } from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";
import { initAnimations } from "./animation.controller.js";
import { initBarbaTransitions } from "./barba.controller.js";
import { Header } from "../views/components/Header.js";
import { ThreeBackdrop } from "../views/components/ThreeBackdrop.js";
import { HomePage } from "../views/pages/HomePage.js";
import { SkillsPage } from "../views/pages/SkillsPage.js";
import { ProjectsPage } from "../views/pages/ProjectsPage.js";
import { ContactPage } from "../views/pages/ContactPage.js";

const h = React.createElement;

function App() {
  useEffect(() => {
    initBarbaTransitions();
    return initAnimations(document);
  }, []);

  return h(
    React.Fragment,
    null,
    h(ThreeBackdrop),
    h(Header),
    h(
      "main",
      {
        className: "relative z-10",
        "data-barba": "container",
        "data-barba-namespace": "home",
      },
      h(HomePage),
      h(SkillsPage),
      h(ProjectsPage),
      h(ContactPage)
    )
  );
}

export function bootstrapApp(rootElement) {
  createRoot(rootElement).render(h(App));
}
