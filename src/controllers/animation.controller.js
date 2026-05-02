import { gsap } from "https://esm.sh/gsap@3.12.5";
import { ScrollTrigger } from "https://esm.sh/gsap@3.12.5/ScrollTrigger";

export function initAnimations(scope = document) {
  gsap.registerPlugin(ScrollTrigger);

  const context = gsap.context(() => {
    gsap.to(".reveal", {
      opacity: 1,
      y: 0,
      duration: 0.85,
      ease: "power3.out",
      stagger: 0.08,
      scrollTrigger: {
        trigger: "#home",
        start: "top 82%",
      },
    });

    gsap.utils.toArray(".section-band .reveal").forEach((element) => {
      gsap.fromTo(
        element,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 86%",
          },
        }
      );
    });

    gsap.to(".floating-panel", {
      y: -16,
      duration: 2.6,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });

    gsap.to(".plate", { rotate: 360, duration: 18, ease: "none", repeat: -1 });
    gsap.to(".orbit-ring", { rotate: -360, duration: 14, ease: "none", repeat: -1 });
    gsap.to(".order-card.one", { y: -12, duration: 2.2, yoyo: true, repeat: -1, ease: "sine.inOut" });
    gsap.to(".order-card.two", { y: 12, duration: 2.4, yoyo: true, repeat: -1, ease: "sine.inOut" });

    gsap.utils.toArray(".animated-project-name").forEach((title) => {
      gsap.fromTo(
        title,
        { x: -24, opacity: 0, letterSpacing: "0.04em" },
        {
          x: 0,
          opacity: 1,
          letterSpacing: "0em",
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: title,
            start: "top 88%",
          },
        }
      );
    });

    gsap.utils.toArray(".magnetic").forEach((button) => {
      button.addEventListener("pointerenter", () => gsap.to(button, { scale: 1.04, duration: 0.2 }));
      button.addEventListener("pointerleave", () => gsap.to(button, { x: 0, y: 0, scale: 1, duration: 0.35, ease: "elastic.out(1, 0.45)" }));
      button.addEventListener("pointermove", (event) => {
        const rect = button.getBoundingClientRect();
        gsap.to(button, {
          x: (event.clientX - rect.left - rect.width / 2) * 0.12,
          y: (event.clientY - rect.top - rect.height / 2) * 0.18,
          duration: 0.22,
        });
      });
    });
  }, scope);

  return () => context.revert();
}
