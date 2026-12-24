"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const blocks = [
  ".s h2", ".wp > p", ".grid article > div", ".wp li", ".txt p", ".rows > div",
  ".case h2", ".note", ".shots figure", ".hard > div", ".does li", ".next",
  ".end h2", ".end .l", ".end .act", ".end ul",
].join();

// Text rises gently into place the first time you reach it.
// Nothing is hidden unless this script runs, so the page still works without it.
export function Reveal() {
  const path = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const waiting = [...document.querySelectorAll<HTMLElement>(blocks)].filter(
      (el) => el.getBoundingClientRect().top > innerHeight,
    );
    const seen = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach(({ target }, i) => {
            seen.unobserve(target);
            target.removeAttribute("data-wait");
            target.animate(
              { opacity: [0, 1], translate: ["0 28px", "0 0"] },
              { duration: 700, delay: Math.min(i, 5) * 70, easing: "cubic-bezier(.2, .7, .2, 1)", fill: "backwards" },
            );
          });
      },
      { rootMargin: "0px 0px -40px" },
    );
    waiting.forEach((el) => {
      el.setAttribute("data-wait", "");
      seen.observe(el);
    });
    return () => {
      seen.disconnect();
      waiting.forEach((el) => el.removeAttribute("data-wait"));
    };
  }, [path]);

  return null;
}
