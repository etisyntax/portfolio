"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

type Values = { mx: number; my: number; s: number; f: number };
const names = ["mx", "my", "s", "f"] as const;
const clamp = (n: number) => Math.max(-0.6, Math.min(0.6, n));

// Makes every project picture behave like the ones in the hero: they turn towards
// the mouse, lean as you scroll past, and face you when you point at them.
// The angles themselves are in globals.css, under "Floating project pictures".
export function Float() {
  const path = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = [...document.querySelectorAll<HTMLElement>(".pic, .main")].map((el) => ({
      el,
      seen: false,
      now: { mx: 0, my: 0, s: 0, f: 1 } as Values,
      to: { mx: 0, my: 0, s: 0, f: 1 } as Values,
    }));
    let mouse: { x: number; y: number } | null = null;
    let frame = 0;

    const draw = () => {
      let moving = false;
      for (const { el, seen, now, to } of cards) {
        if (!seen) continue;
        for (const k of names) {
          const gap = to[k] - now[k];
          if (Math.abs(gap) < 0.001) continue;
          now[k] += gap * 0.09;
          el.style.setProperty(`--${k}`, now[k].toFixed(4));
          moving = true;
        }
      }
      frame = moving ? requestAnimationFrame(draw) : 0;
    };
    const aim = () => {
      for (const { el, seen, to } of cards) {
        if (!seen) continue;
        const r = el.getBoundingClientRect();
        const x = r.left + r.width / 2;
        const y = r.top + r.height / 2;
        to.s = clamp((y - innerHeight / 2) / innerHeight);
        to.mx = mouse ? clamp((mouse.x - x) / innerWidth) : 0;
        to.my = mouse ? clamp((mouse.y - y) / innerHeight) : 0;
        to.f = mouse && mouse.x > r.left && mouse.x < r.right && mouse.y > r.top && mouse.y < r.bottom ? 0 : 1;
      }
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse = { x: e.clientX, y: e.clientY };
      aim();
    };
    const onLeave = () => {
      mouse = null;
      aim();
    };

    const near = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const card = cards.find((c) => c.el === e.target)!;
          card.seen = e.isIntersecting;
          card.el.toggleAttribute("data-away", !card.seen);
        }
        aim();
      },
      { rootMargin: "120px" },
    );
    cards.forEach(({ el }) => near.observe(el));
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", aim, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      near.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", aim);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [path]);

  return null;
}
