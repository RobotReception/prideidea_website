"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function RevealSections() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = Array.from(document.querySelectorAll<HTMLElement>(
      "main > section.pi-section, main > section.pi-wrap, main > .pi-wrap > .pi-cta-band, main .pi-home-cta > .pi-cta-band, .pi-site-canvas > .pi-footer .pi-footer-main, .pi-site-canvas > .pi-footer .pi-footer-bottom",
    ));
    const revealReached = () => {
      frame = 0;
      const atPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const edge = window.innerHeight * (atPageEnd ? 1 : .88);
      for (const target of targets) {
        if (target.dataset.reveal === "pending" && target.getBoundingClientRect().top <= edge) {
          target.dataset.reveal = "visible";
        }
      }
    };
    let frame = 0;
    const scheduleReveal = () => {
      if (!frame) frame = window.requestAnimationFrame(revealReached);
    };
    const edge = window.innerHeight * .88;
    for (const target of targets) {
      target.dataset.reveal = target.getBoundingClientRect().top > edge ? "pending" : "visible";
    }
    window.addEventListener("scroll", scheduleReveal, { passive: true });
    window.addEventListener("resize", scheduleReveal);
    scheduleReveal();
    return () => {
      window.removeEventListener("scroll", scheduleReveal);
      window.removeEventListener("resize", scheduleReveal);
      window.cancelAnimationFrame(frame);
      for (const target of targets) delete target.dataset.reveal;
    };
  }, [pathname]);

  return null;
}
