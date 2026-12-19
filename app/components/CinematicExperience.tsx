"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const worlds = [
  {
    name: "SCANTY HOST",
    eyebrow: "CLOUD INFRASTRUCTURE / 01",
    description: "A blue-lit command center for bots, servers and digital systems in motion.",
    image: "/projects/scanty-host.jpg",
    href: "https://scanty-host.vercel.app/",
    theme: "world-host",
  },
  {
    name: "SCANTY FUN",
    eyebrow: "ENTERTAINMENT UNIVERSE / 02",
    description: "A vivid cultural playground where every frame feels charged with energy.",
    image: "/projects/scanty-fun.jpg",
    href: "https://scanty-fun.g819480.workers.dev/",
    theme: "world-fun",
  },
  {
    name: "SCANTY TOOLS",
    eyebrow: "DIGITAL WORKSPACE / 03",
    description: "An elegant toolkit for turning everyday digital friction into momentum.",
    image: "/projects/scanty-tools.jpg",
    href: "https://scanty-tools.g819480.workers.dev/",
    theme: "world-tools",
  },
];

export default function CinematicExperience() {
  const stageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      stage.style.setProperty("--scene-progress", "0");
      return;
    }

    let frame = 0;
    const update = () => {
      const bounds = stage.getBoundingClientRect();
      const distance = Math.max(1, bounds.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -bounds.top / distance));
      stage.style.setProperty("--scene-progress", progress.toFixed(4));
      stage.style.setProperty("--scene-y", `${progress * 22}px`);
      frame = 0;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="cinematic-stage" ref={stageRef} aria-label="SCANTY product worlds">
      <div className="cinematic-sticky">
        <div className="cinematic-atmosphere" />
        <div className="cinematic-grid" />
        <div className="cinematic-orbit cinematic-orbit-one" />
        <div className="cinematic-orbit cinematic-orbit-two" />

        <div className="cinematic-intro">
          <span className="cinematic-overline">SCANTY / DIGITAL WORLDS</span>
          <div className="cinematic-mark">S<span>.</span></div>
          <h2>Build beyond<br /><span>the expected.</span></h2>
          <p>Scroll to enter the SCANTY universe.</p>
          <span className="cinematic-scroll-cue"><i /> SCROLL TO EXPLORE</span>
        </div>

        <div className="cinematic-worlds">
          {worlds.map((world, index) => (
            <article className={`cinematic-world ${world.theme}`} key={world.name}>
              <div className="cinematic-world-copy">
                <span className="cinematic-overline">{world.eyebrow}</span>
                <h3>{world.name}</h3>
                <p>{world.description}</p>
                <Link href={world.href} target="_blank" rel="noopener noreferrer" className="cinematic-link">
                  Enter world <span>↗</span>
                </Link>
              </div>
              <div className="cinematic-frame">
                <img src={world.image} alt={`${world.name} product preview`} />
                <span className="cinematic-frame-label">0{index + 1} / 03</span>
                <span className="cinematic-frame-glow" />
              </div>
            </article>
          ))}
        </div>

        <div className="cinematic-progress" aria-hidden="true"><span /></div>
      </div>
    </section>
  );
}
