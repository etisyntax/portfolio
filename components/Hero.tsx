"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

// Which project sits in which corner. The furthest ones come first.
const corners = [
  ["studyflow", "p3"],
  ["nexora", "p4"],
  ["velora", "p1"],
  ["keystead", "p2"],
] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = ref.current;
    if (!hero || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const panels = [...hero.querySelectorAll<HTMLElement>(".pan")];
    const target = { x: 0, y: 0, s: 0 };
    const now = { x: 0, y: 0, s: 0 };
    let lit = -1;
    let frame = 0;

    const draw = () => {
      now.x += (target.x - now.x) * 0.09;
      now.y += (target.y - now.y) * 0.09;
      now.s += (target.s - now.s) * 0.16;
      hero.style.setProperty("--mx", now.x.toFixed(4));
      hero.style.setProperty("--my", now.y.toFixed(4));
      hero.style.setProperty("--sc", now.s.toFixed(4));
      const moving =
        Math.abs(target.x - now.x) + Math.abs(target.y - now.y) + Math.abs(target.s - now.s) > 0.001;
      frame = moving ? requestAnimationFrame(draw) : 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const light = (next: number) => {
      if (next === lit) return;
      lit = next;
      panels.forEach((p, i) => p.classList.toggle("lit", i === next));
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = hero.getBoundingClientRect();
      target.x = (e.clientX - box.left) / box.width - 0.5;
      target.y = (e.clientY - box.top) / box.height - 0.5;
      const far = panels.map((p) => {
        const r = p.getBoundingClientRect();
        return Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      });
      light(far.indexOf(Math.min(...far)));
      wake();
    };
    const onLeave = () => {
      target.x = target.y = 0;
      light(-1);
      wake();
    };
    const onScroll = () => {
      const s = Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight));
      if (s === target.s) return;
      target.s = s;
      wake();
    };

    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="hero" ref={ref}>
      <div className="halo" aria-hidden="true" />
      <div className="sun" aria-hidden="true" />
      <div className="scene" aria-hidden="true">
        <div className="stage">
          {corners.map(([slug, corner]) => {
            const p = projects.find((x) => x.slug === slug)!;
            return (
              <div className={`pan ${corner}`} key={slug}>
                <div className="tilt">
                  <Image src={p.cover} alt="" loading="eager" sizes="(max-width: 820px) 62vw, 520px" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="veil" aria-hidden="true" />
      <div className="name">
        <h1 aria-label={site.name}>
          {[...site.name].map((letter, i) => <span key={i} aria-hidden="true">{letter}</span>)}
        </h1>
        <p>Web developer. I build complete websites with React and Next.js.</p>
        <div className="act">
          <a className="btn" href="#work">See my work</a>
          {site.cv ? (
            <a className="btn alt" href={site.cv} download>Download my CV</a>
          ) : (
            <a className="btn alt" href={site.github}>See my code</a>
          )}
        </div>
      </div>
    </section>
  );
}
