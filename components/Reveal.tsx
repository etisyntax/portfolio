"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const blocks = [
  ".main", ".s h2", ".grid .pic", ".grid article > div", ".wp > p", ".wp li", ".txt p", ".rows > div",
  ".case h2", ".note", ".shots figure", ".hard > div", ".does li", ".next",
  ".end h2", ".end .l", ".end .act", ".end ul", ".copy",
].join();

// Everything fades up into place, once, when you reach it. Things that arrive together go one after another.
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
            const delay = Math.min(i, 5) * 80;
            seen.unobserve(target);
            target.removeAttribute("data-wait");
            target.animate({ opacity: [0, 1] }, { duration: 700, delay, easing: "ease", fill: "backwards" });
            target.animate(
              { translate: ["0 28px", "0 0"] },
              { duration: 800, delay, easing: "cubic-bezier(.22, 1, .36, 1)", fill: "backwards" },
            );
          });
      },
      { threshold: 0.15, rootMargin: `0px 0px -${Math.round(Math.min(innerHeight * 0.06, 60))}px` },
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
