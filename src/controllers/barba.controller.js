import barba from "https://esm.sh/@barba/core@2.10.3";
import { gsap } from "https://esm.sh/gsap@3.12.5";

let initialized = false;

export function initBarbaTransitions() {
  if (initialized) {
    return;
  }

  initialized = true;

  barba.init({
    preventRunning: true,
    transitions: [
      {
        name: "portfolio-fade",
        once({ next }) {
          return gsap.fromTo(next.container, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" });
        },
        leave({ current }) {
          return gsap.to(current.container, { opacity: 0, y: -18, duration: 0.32, ease: "power2.in" });
        },
        enter({ next }) {
          window.scrollTo(0, 0);
          return gsap.fromTo(next.container, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" });
        },
      },
    ],
  });
}
