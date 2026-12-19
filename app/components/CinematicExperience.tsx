"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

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

export default function CinematicExperience() {
  const rootRef = useRef<HTMLElement>(null);
  const [ghanaClock, setGhanaClock] = useState({ time: "--:--:--", date: "SYNCING" });

  useEffect(() => {
    const updateGhanaClock = () => {
      const now = new Date();
      const time = new Intl.DateTimeFormat("en-GH", {
        timeZone: "Africa/Accra",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23",
      }).format(now);
      const date = new Intl.DateTimeFormat("en-GH", {
        timeZone: "Africa/Accra",
        day: "2-digit",
        month: "short",
        year: "numeric",
      }).format(now).toUpperCase();
      setGhanaClock({ time, date });
    };

    updateGhanaClock();
    const timer = window.setInterval(updateGhanaClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const handlePointer = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      root.style.setProperty("--scene-pointer-x", `${((event.clientX / window.innerWidth) - .5) * 2}`);
      root.style.setProperty("--scene-pointer-y", `${((event.clientY / window.innerHeight) - .5) * 2}`);
    };

    root.addEventListener("pointermove", handlePointer, { passive: true });
    return () => root.removeEventListener("pointermove", handlePointer);
  }, []);

  return (
    <section className="cinematic-stage cinematic-scene-stack" ref={rootRef} aria-label="SCANTY product scenes">
      <section className="cinematic-intro-screen" aria-labelledby="cinematic-intro-title">
        <div className="cinematic-scene-noise" />
        <div className="cinematic-intro-light" />
        <div className="cinematic-intro-interface" aria-hidden="true">
          <span className="intro-system-code">SYS / 01—04</span>
          <span className="intro-system-state"><i /> ONLINE / 99.8%</span>
          <span className="intro-ghana-clock" aria-label="Current time in Ghana">
            <small>GHANA / ACCRA</small>
            <strong>{ghanaClock.time}</strong>
            <em>{ghanaClock.date} · GMT +00:00</em>
          </span>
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
        <div className="cinematic-intro-mark"><strong>SCANTY</strong><span>PROJECTS</span></div>
        <h2 id="cinematic-intro-title">Ideas become<br /><span>worlds.</span></h2>
        <p>Three products. Three atmospheres. One growing digital universe.</p>
        <a className="cinematic-scroll-cue" href="#scanty-host"><i /> ENTER THE SCANTY UNIVERSE</a>
      </section>

      {scenes.map((scene) => (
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
      ))}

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
