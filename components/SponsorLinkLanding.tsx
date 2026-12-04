"use client";

import { useEffect } from "react";

/** Restore the sponsor fragment after hydration/fonts settle the hero layout. */
export function SponsorLinkLanding() {
  useEffect(() => {
    if (window.location.hash !== "#sponsor-call") return;
    let cancelled = false;
    const stop = () => { cancelled = true; };
    const align = () => {
      if (cancelled || window.location.hash !== "#sponsor-call") return;
      const target = document.getElementById("sponsor-call");
      if (!target) return;
      const offset = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 112;
      window.scrollTo({ top: Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset), behavior: "instant" });
    };
    const frame = requestAnimationFrame(align);
    void document.fonts.ready.then(align);
    window.addEventListener("load", align, { once: true });
    // A visitor's own navigation always takes precedence over late font loads.
    const inputs = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    inputs.forEach(type => window.addEventListener(type, stop, { passive: true }));
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("load", align);
      inputs.forEach(type => window.removeEventListener(type, stop));
    };
  }, []);

  return null;
}
