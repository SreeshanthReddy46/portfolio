"use client";

import { ReactLenis } from "lenis/react";
import { ReactNode, useEffect } from "react";

export default function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Styled Console Easter Egg
    console.log(
      "%c👋 Hey there, curious developer! %c\nInterested in how this portfolio was built? Check out the source code!\nType %chireMe()%c to initiate contact uplink.",
      "color: #00f0ff; font-size: 20px; font-weight: bold; text-shadow: 0 0 10px rgba(0,240,255,0.3);",
      "color: #fff; font-size: 14px; line-height: 1.5;",
      "color: #ff007f; font-family: monospace; font-weight: bold; background: rgba(255,0,127,0.1); padding: 2px 4px; border-radius: 4px;",
      "color: #fff;"
    );

    // Register global function for the performance Easter Egg
    (window as any).hireMe = () => {
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
        console.log(
          "%c🚀 TRANSMISSION UPLINK INITIATED! %c\nScrolling down to the communications deck.",
          "color: #00f0ff; font-size: 16px; font-weight: bold;",
          "color: #fff; font-size: 12px;"
        );
        return "Establishing communication protocol...";
      } else {
        window.location.href = "mailto:sreeshanthreddy2529@gmail.com";
        return "Opening default email transmission client...";
      }
    };
  }, []);

  return (
    <ReactLenis root options={{ lerp: 0.05, duration: 1.5, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
}
