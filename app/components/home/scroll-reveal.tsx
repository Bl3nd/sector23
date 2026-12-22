"use client";

import { useEffect } from "react";

/**
 * Plays the `reveal` animation from `globals.css` once on each `data-reveal` element as it scrolls
 * into view. Only elements still below the viewport are hidden first, so content that is already
 * on screen never flickers and everything stays visible without JavaScript.
 */
export function ScrollReveal() {
  useEffect(() => {
    const waiting = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
      (element) =>
        element.dataset.reveal !== "shown" &&
        element.getBoundingClientRect().top >= window.innerHeight,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) {
            (target as HTMLElement).dataset.reveal = "shown";
            observer.unobserve(target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    for (const element of waiting) {
      element.dataset.reveal = "waiting";
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of waiting) {
        if (element.dataset.reveal === "waiting") {
          element.dataset.reveal = "";
        }
      }
    };
  }, []);

  return null;
}
