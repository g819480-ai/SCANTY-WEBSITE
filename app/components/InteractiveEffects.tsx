"use client";

import { useEffect } from "react";

const revealSelector = [
  "main > section",
  ".section-heading",
  ".project-card",
  ".service-card",
  ".contact-option-card",
  ".about-value-card",
  ".about-capability",
  ".about-vision-card",
  ".about-project-card",
  ".cta-section",
  ".contact-cta",
  ".about-cta",
].join(",");

const tiltSelector = [
  ".project-card",
  ".service-card",
  ".contact-option-card",
  ".about-value-card",
  ".about-project-card",
].join(",");

export default function InteractiveEffects() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const revealElements = Array.from(document.querySelectorAll<HTMLElement>(revealSelector));
    const tiltElements = Array.from(document.querySelectorAll<HTMLElement>(tiltSelector));

    revealElements.forEach((element, index) => {
      element.classList.add("js-reveal");
      element.style.setProperty("--reveal-delay", `${Math.min(index % 5, 4) * 55}ms`);
    });

    if (reducedMotion.matches) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px" },
    );

    revealElements.forEach((element) => observer.observe(element));

    const cleanups = tiltElements.map((element) => {
      element.dataset.tiltReady = "true";

      const handleMove = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        const bounds = element.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        element.style.setProperty("--tilt-x", `${(0.5 - y) * 5}deg`);
        element.style.setProperty("--tilt-y", `${(x - 0.5) * 5}deg`);
        element.style.setProperty("--spot-x", `${x * 100}%`);
        element.style.setProperty("--spot-y", `${y * 100}%`);
      };

      const resetTilt = () => {
        element.style.setProperty("--tilt-x", "0deg");
        element.style.setProperty("--tilt-y", "0deg");
        element.style.setProperty("--spot-x", "50%");
        element.style.setProperty("--spot-y", "50%");
      };

      element.addEventListener("pointermove", handleMove, { passive: true });
      element.addEventListener("pointerleave", resetTilt);
      return () => {
        element.removeEventListener("pointermove", handleMove);
        element.removeEventListener("pointerleave", resetTilt);
      };
    });

    return () => {
      observer.disconnect();
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return null;
}
