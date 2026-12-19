"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  radius: number;
  speed: number;
  drift: number;
  phase: number;
  hue: number;
};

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

const parallaxSelector = [
  ".hero-showcase",
  ".about-innovation-visual",
  ".contact-hero-orb",
  ".about-hero-orbit",
].join(",");

export default function InteractiveEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touchDevice = window.matchMedia("(pointer: coarse)").matches;
    const revealElements = Array.from(document.querySelectorAll<HTMLElement>(revealSelector));
    const tiltElements = Array.from(document.querySelectorAll<HTMLElement>(tiltSelector));
    const magneticElements = Array.from(document.querySelectorAll<HTMLElement>(".btn"));
    const parallaxElements = Array.from(document.querySelectorAll<HTMLElement>(parallaxSelector));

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

    const cleanups: Array<() => void> = [];

    if (!touchDevice) {
      const cursorGlow = document.querySelector<HTMLElement>(".cursor-glow");
      const cursorTrails = Array.from(document.querySelectorAll<HTMLElement>(".cursor-trail"));
      let pointerX = -100;
      let pointerY = -100;
      let cursorFrame = 0;
      const updateCursor = () => {
        const positions = [
          { element: cursorGlow, lag: 1 },
          { element: cursorTrails[0], lag: .75 },
          { element: cursorTrails[1], lag: .53 },
          { element: cursorTrails[2], lag: .34 },
        ];
        positions.forEach(({ element, lag }) => {
          if (!element) return;
          const currentX = Number(element.dataset.cursorX || pointerX);
          const currentY = Number(element.dataset.cursorY || pointerY);
          const nextX = currentX + (pointerX - currentX) * lag;
          const nextY = currentY + (pointerY - currentY) * lag;
          element.dataset.cursorX = `${nextX}`;
          element.dataset.cursorY = `${nextY}`;
          element.style.left = `${nextX}px`;
          element.style.top = `${nextY}px`;
          element.style.opacity = "1";
        });
        cursorFrame = window.requestAnimationFrame(updateCursor);
      };
      const moveCursor = (event: PointerEvent) => {
        pointerX = event.clientX;
        pointerY = event.clientY;
      };
      window.addEventListener("pointermove", moveCursor, { passive: true });
      cursorFrame = window.requestAnimationFrame(updateCursor);
      cleanups.push(() => {
        window.cancelAnimationFrame(cursorFrame);
        window.removeEventListener("pointermove", moveCursor);
      });
    }

    tiltElements.forEach((element) => {
      element.dataset.tiltReady = "true";
      const handleMove = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        const bounds = element.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        element.style.setProperty("--tilt-x", `${(0.5 - y) * 6}deg`);
        element.style.setProperty("--tilt-y", `${(x - 0.5) * 6}deg`);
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
      cleanups.push(() => {
        element.removeEventListener("pointermove", handleMove);
        element.removeEventListener("pointerleave", resetTilt);
      });
    });

    magneticElements.forEach((element) => {
      element.classList.add("magnetic-button");
      const move = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        const bounds = element.getBoundingClientRect();
        const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 8;
        const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 8;
        element.style.setProperty("--mag-x", `${x}px`);
        element.style.setProperty("--mag-y", `${y}px`);
      };
      const reset = () => {
        element.style.setProperty("--mag-x", "0px");
        element.style.setProperty("--mag-y", "0px");
      };
      element.addEventListener("pointermove", move, { passive: true });
      element.addEventListener("pointerleave", reset);
      cleanups.push(() => {
        element.removeEventListener("pointermove", move);
        element.removeEventListener("pointerleave", reset);
      });
    });

    let frame = 0;
    let scrollTarget = window.scrollY;
    let scrollCurrent = scrollTarget;
    const updateParallax = () => {
      scrollCurrent += (scrollTarget - scrollCurrent) * 0.08;
      parallaxElements.forEach((element, index) => {
        const speed = index % 2 === 0 ? 0.045 : -0.025;
        element.style.setProperty("--parallax-y", `${(scrollCurrent * speed) % 28}px`);
      });
      frame = window.requestAnimationFrame(updateParallax);
    };
    const handleScroll = () => { scrollTarget = window.scrollY; };
    window.addEventListener("scroll", handleScroll, { passive: true });
    frame = window.requestAnimationFrame(updateParallax);
    cleanups.push(() => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
    });

    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    let animationFrame = 0;
    let resizeObserver: ResizeObserver | undefined;
    if (canvas && context) {
      const pointer = { x: -1000, y: -1000 };
      const particles: Particle[] = [];
      const particleCount = touchDevice ? 22 : 42;
      let width = 0;
      let height = 0;
      const resize = () => {
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width * ratio;
        canvas.height = height * ratio;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        if (particles.length === 0) {
          for (let index = 0; index < particleCount; index += 1) {
            particles.push({
              x: Math.random() * width,
              y: Math.random() * height,
              radius: Math.random() * 1.7 + .45,
              speed: Math.random() * .22 + .06,
              drift: Math.random() * .35 - .175,
              phase: Math.random() * Math.PI * 2,
              hue: Math.random() > .52 ? 245 : 212,
            });
          }
        }
      };
      const movePointer = (event: PointerEvent) => {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
      };
      const leaveWindow = () => { pointer.x = -1000; pointer.y = -1000; };
      const draw = (time: number) => {
        context.clearRect(0, 0, width, height);
        particles.forEach((particle) => {
          particle.y -= particle.speed;
          particle.x += particle.drift + Math.sin(time * .0007 + particle.phase) * .08;
          if (particle.y < -10) particle.y = height + 10;
          if (particle.x < -10) particle.x = width + 10;
          if (particle.x > width + 10) particle.x = -10;
          const distance = Math.hypot(pointer.x - particle.x, pointer.y - particle.y);
          const influence = Math.max(0, 1 - distance / 170);
          const x = particle.x + (pointer.x - particle.x) * influence * .035;
          const y = particle.y + (pointer.y - particle.y) * influence * .035;
          context.beginPath();
          context.fillStyle = `hsla(${particle.hue}, 78%, 67%, ${.14 + influence * .38})`;
          context.shadowBlur = influence * 16;
          context.shadowColor = `hsla(${particle.hue}, 85%, 65%, .55)`;
          context.arc(x, y, particle.radius + influence * 1.2, 0, Math.PI * 2);
          context.fill();
        });
        context.shadowBlur = 0;
        animationFrame = window.requestAnimationFrame(draw);
      };
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(document.body);
      resize();
      window.addEventListener("pointermove", movePointer, { passive: true });
      window.addEventListener("blur", leaveWindow);
      animationFrame = window.requestAnimationFrame(draw);
      cleanups.push(() => {
        window.cancelAnimationFrame(animationFrame);
        resizeObserver?.disconnect();
        window.removeEventListener("pointermove", movePointer);
        window.removeEventListener("blur", leaveWindow);
      });
    }

    return () => {
      observer.disconnect();
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return (
    <div className="ambient-effects" aria-hidden="true">
      <canvas ref={canvasRef} className="ambient-particles" />
      <span className="cursor-glow" />
      <span className="cursor-trail cursor-trail-one" />
      <span className="cursor-trail cursor-trail-two" />
      <span className="cursor-trail cursor-trail-three" />
    </div>
  );
}
