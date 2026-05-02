import React, { useEffect, useRef } from "https://esm.sh/react@18.3.1";
import { createPortfolioScene } from "../../scenes/portfolioScene.js";

const h = React.createElement;

export function ThreeBackdrop() {
  const mountRef = useRef(null);

  useEffect(() => {
    const scene = createPortfolioScene(mountRef.current);
    return () => scene.destroy();
  }, []);

  return h("div", { className: "scene-layer", ref: mountRef, "aria-hidden": "true" });
}
