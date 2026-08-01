"use client";

import { useEffect } from "react";

export function VLibrasWidget() {
  useEffect(() => {
    const mount = () => {
      if (document.getElementById("vlibras-root")) return;

      const root = document.createElement("div");
      root.id = "vlibras-root";
      root.setAttribute("vw", "");
      root.className = "enabled";
      root.setAttribute("aria-hidden", "true");

      const button = document.createElement("div");
      button.setAttribute("vw-access-button", "");
      button.className = "active";

      const wrapper = document.createElement("div");
      wrapper.setAttribute("vw-plugin-wrapper", "");
      wrapper.innerHTML = '<div class="vw-plugin-top-wrapper"></div>';

      root.appendChild(button);
      root.appendChild(wrapper);
      document.body.appendChild(root);

      if (document.querySelector('script[src*="vlibras.gov.br"]')) return;
      const script = document.createElement("script");
      script.src = "https://vlibras.gov.br/clapp.js";
      script.async = true;
      script.onload = () => {
        const init = (window as unknown as { vlibras?: () => void })?.vlibras;
        if (typeof init === "function") init();
      };
      document.body.appendChild(script);
    };

    mount();
  }, []);

  return null;
}
