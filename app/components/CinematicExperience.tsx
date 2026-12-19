"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, type CSSProperties } from "react";

const scenes = [
  {
    key: "host",
    index: "01",
    name: "SCANTY HOST",
    eyebrow: "CLOUD INFRASTRUCTURE",
    description: "Deploy, manage and host WhatsApp bots through a modern cloud platform built for motion.",
    image: "/projects/scanty-host.jpg",
    href: "https://scanty-host.vercel.app/",
    accent: "BLUE SYSTEMS / ALWAYS IN MOTION",
  },
  {
    key: "fun",
    index: "02",
    name: "SCANTY FUN",
    eyebrow: "ENTERTAINMENT UNIVERSE",
    description: "A vibrant digital universe for discovering entertainment, culture and experiences that stay with you.",
    image: "/projects/scanty-fun.jpg",
    href: "https://scanty-fun.g819480.workers.dev/",
    accent: "PLAY / DISCOVER / REPEAT",
  },
  {
    key: "tools",
    index: "03",
    name: "SCANTY TOOLS",
    eyebrow: "DIGITAL WORKSPACE",
    description: "Practical online utilities brought together in one focused, elegant and useful experience.",
    image: "/projects/scanty-tools.jpg",
    href: "https://scanty-tools.g819480.workers.dev/",
    accent: "MAKE THE EVERYDAY FLOW",
  },
];

const atmosphere = [
  { r: 10, g: 24, b: 54, accent: [48, 142, 255] },
  { r: 52, g: 15, b: 28, accent: [255, 96, 88] },
  { r: 16, g: 24, b: 58, accent: [109, 125, 255] },
  { r: 16, g: 10, b: 34, accent: [156, 121, 255] },
];

const transitionKinds = ["circle-expand", "vertical-split", "diagonal-zoom", "flip-sweep"];

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (value: number) => value * value * (3 - 2 * value);
const mix = (a: number, b: number, amount: number) => Math.round(a + (b - a) * amount);

export default function CinematicExperience() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sections = Array.from(root.querySelectorAll<HTMLElement>(".cinematic-intro-screen, .cinematic-product-scene, .cinematic-final-screen"));
    const productSections = Array.from(root.querySelectorAll<HTMLElement>(".cinematic-product-scene"));
    let frame = 0;

    const paint = () => {
      const viewport = window.innerHeight;
      const intro = sections[0]?.getBoundingClientRect();
      const last = sections[sections.length - 1]?.getBoundingClientRect();
      const totalProgress = last ? clamp((viewport - last.top) / Math.max(1, root.getBoundingClientRect().height)) : 0;
      root.style.setProperty("--journey-progress", totalProgress.toFixed(4));

      let bestIndex = 0;
      let bestDistance = Number.POSITIVE_INFINITY;
      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        const centerDistance = Math.abs(rect.top + rect.height / 2 - viewport / 2);
        if (centerDistance < bestDistance) {
          bestDistance = centerDistance;
          bestIndex = index;
        }
        const focus = clamp(1 - Math.abs(rect.top) / Math.max(1, viewport * .82));
        section.style.setProperty("--scene-focus", smooth(focus).toFixed(4));
        section.style.setProperty("--scene-depth", `${(1 - smooth(focus)) * 36}px`);
      });

      const current = atmosphere[Math.min(bestIndex, atmosphere.length - 1)];
      const next = atmosphere[Math.min(bestIndex + 1, atmosphere.length - 1)];
      const transition = clamp((viewport - bestDistance * 1.35) / Math.max(1, viewport * .55));
      const amount = smooth(transition * .72);
      const bg = `rgb(${mix(current.r, next.r, amount)} ${mix(current.g, next.g, amount)} ${mix(current.b, next.b, amount)})`;
      const accent = `rgb(${mix(current.accent[0], next.accent[0], amount)} ${mix(current.accent[1], next.accent[1], amount)} ${mix(current.accent[2], next.accent[2], amount)})`;
      root.style.setProperty("--transition-bg", bg);
      root.style.setProperty("--transition-accent", accent);
      root.style.setProperty("--transition-amount", amount.toFixed(4));
      root.style.setProperty("--active-scene", `${bestIndex}`);

      productSections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const entry = clamp((viewport - rect.top) / Math.max(1, viewport * .72));
        const exit = clamp((rect.bottom) / Math.max(1, viewport * .72));
        const reveal = smooth(Math.min(entry, exit));
        section.style.setProperty("--scene-reveal", reveal.toFixed(4));
      });

      const cuts = Array.from(root.querySelectorAll<HTMLElement>(".cinematic-cut"));
      cuts.forEach((cut, index) => {
        const nextRect = sections[index + 1]?.getBoundingClientRect();
        // Keep each edit inside a compact viewport band. This prevents a sticky
        // compositor from obscuring a whole product world while the user scrolls.
        const start = viewport * .74;
        const end = viewport * .22;
        const progress = nextRect ? clamp((start - nextRect.top) / Math.max(1, start - end)) : 1;
        const eased = smooth(progress);
        const active = nextRect && nextRect.top <= start && nextRect.top >= end;
        cut.style.setProperty("--cut-progress", eased.toFixed(4));
        cut.style.setProperty("--cut-active", active ? "1" : "0");
        cut.setAttribute("data-active", active ? "true" : "false");
      });
      frame = 0;
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(paint);
    };

    if (reducedMotion.matches) {
      sections.forEach((section) => {
        section.classList.add("is-active");
        section.style.setProperty("--scene-focus", "1");
        section.style.setProperty("--scene-reveal", "1");
      });
      paint();
      return () => { if (frame) window.cancelAnimationFrame(frame); };
    }

    paint();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    const handlePointer = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      root.style.setProperty("--scene-pointer-x", `${((event.clientX / window.innerWidth) - .5) * 2}`);
      root.style.setProperty("--scene-pointer-y", `${((event.clientY / window.innerHeight) - .5) * 2}`);
    };
    root.addEventListener("pointermove", handlePointer, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      root.removeEventListener("pointermove", handlePointer);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="cinematic-stage cinematic-scene-stack" ref={rootRef} aria-label="SCANTY product scenes">
      <div className="cinematic-transition-layer" aria-hidden="true"><span className="cinematic-transition-sweep" /></div>
      <section className="cinematic-intro-screen" aria-labelledby="cinematic-intro-title">
        <div className="cinematic-scene-noise" />
        <div className="cinematic-intro-light" />
        <div className="cinematic-intro-interface" aria-hidden="true">
          <span className="intro-system-code">SYS / 01—04</span>
          <span className="intro-system-state"><i /> ONLINE / 99.8%</span>
          <span className="intro-coordinate">07° 14&apos; 32&quot; N<br />SCANTY CORE</span>
          <span className="intro-crosshair intro-crosshair-a" />
          <span className="intro-crosshair intro-crosshair-b" />
          <span className="intro-orbit-ring intro-orbit-ring-a" />
          <span className="intro-orbit-ring intro-orbit-ring-b" />
          <span className="intro-scan-beam" />
          <span className="intro-corner intro-corner-tl" />
          <span className="intro-corner intro-corner-br" />
        </div>
        <span className="cinematic-overline">SCANTY / INDEPENDENT DIGITAL STUDIO</span>
        <div className="cinematic-intro-mark">S<span>.</span></div>
        <h2 id="cinematic-intro-title">Ideas become<br /><span>worlds.</span></h2>
        <p>Three products. Three atmospheres. One growing digital universe.</p>
        <a className="cinematic-scroll-cue" href="#scanty-host"><i /> ENTER THE SCANTY UNIVERSE</a>
      </section>

      {scenes.map((scene, index) => (
        <Fragment key={`scene-${scene.key}`}>
          <div className={`cinematic-cut cinematic-cut-${transitionKinds[index]}`} aria-hidden="true">
            <div className="cinematic-cut-glitch" />
            {Array.from({ length: 8 }, (_, panelIndex) => <span className="cinematic-cut-panel" style={{ "--panel-index": panelIndex } as CSSProperties} key={panelIndex} />)}
          </div>
          <section className={`cinematic-product-scene scene-${scene.key}`} id={`scanty-${scene.key}`} key={scene.name}>
          <div className="cinematic-scene-noise" />
          <div className="cinematic-scene-light cinematic-scene-light-one" />
          <div className="cinematic-scene-light cinematic-scene-light-two" />
          <div className="cinematic-scene-lines" />
          <div className="cinematic-product-inner">
            <div className="cinematic-product-copy">
              <span className="cinematic-scene-index">{scene.index} / 03</span>
              <span className="cinematic-overline">{scene.eyebrow}</span>
              <h2>{scene.name}</h2>
              <p>{scene.description}</p>
              <Link className="cinematic-product-button" href={scene.href} target="_blank" rel="noopener noreferrer">Explore {scene.name} <span>↗</span></Link>
              <span className="cinematic-product-accent">{scene.accent}</span>
            </div>
            <div className="cinematic-product-visual">
              <div className="cinematic-product-halo" />
              <div className="cinematic-product-image-wrap"><img src={scene.image} alt={`${scene.name} product preview`} /><span className="cinematic-image-glass" /><span className="cinematic-image-caption">LIVE PRODUCT / {scene.index}</span></div>
              <div className="cinematic-floating-chip chip-a">SCANTY</div>
              <div className="cinematic-floating-chip chip-b">{scene.index} — {scene.key.toUpperCase()}</div>
            </div>
          </div>
          <div className="cinematic-scene-footer"><span>SCROLL TO NEXT WORLD</span><span>↓</span></div>
          </section>
        </Fragment>
      ))}

      <div className="cinematic-cut cinematic-cut-flip-sweep cinematic-cut-final" aria-hidden="true">
        <div className="cinematic-cut-glitch" />
        {Array.from({ length: 8 }, (_, panelIndex) => <span className="cinematic-cut-panel" style={{ "--panel-index": panelIndex } as CSSProperties} key={panelIndex} />)}
      </div>
      <section className="cinematic-final-screen" aria-labelledby="cinematic-final-title">
        <div className="cinematic-scene-noise" />
        <div className="cinematic-final-orb" />
        <span className="cinematic-overline">SCANTY / THE NEXT CHAPTER</span>
        <h2 id="cinematic-final-title">Build what&apos;s<br /><span>next.</span></h2>
        <p>Technology, innovation and digital experiences for a connected world.</p>
        <Link className="cinematic-product-button" href="/contact">Start a project <span>↗</span></Link>
        <div className="cinematic-final-mark">SCANTY<span>.</span></div>
      </section>
    </section>
  );
}
