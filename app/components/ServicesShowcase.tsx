"use client";

import { useEffect, useRef } from "react";
import { ScrollTrigger, prefersReducedMotion } from "./gsap";
import {
  FamilyIcon,
  ImplantIcon,
  ToothIcon,
  WhiteningIcon,
} from "./icons";

// Reveal order traces the corners: top-left -> bottom-left -> bottom-right -> top-right.
const CHAPTERS = [
  {
    icon: ToothIcon,
    eyebrow: "01 — Root Canal",
    title: "Pain-free, start to finish.",
    position: "left-4 top-24 sm:left-10 sm:top-28",
    threshold: 0,
  },
  {
    icon: WhiteningIcon,
    eyebrow: "02 — Smile Design",
    title: "A smile shaped for you.",
    position: "left-4 bottom-8 sm:left-10 sm:bottom-12",
    threshold: 0.25,
  },
  {
    icon: ImplantIcon,
    eyebrow: "03 — Implants",
    title: "Built to last a lifetime.",
    position: "right-4 bottom-8 sm:right-10 sm:bottom-12",
    threshold: 0.5,
  },
  {
    icon: FamilyIcon,
    eyebrow: "04 — Family Dentistry",
    title: "Care for every generation.",
    position: "right-4 top-24 sm:right-10 sm:top-28",
    threshold: 0.75,
  },
] as const;

// Connecting lines drawn between corners, in the same order as the reveal.
const LINES = [
  { d: "M7,18 L7,86", range: [0.25, 0.5] as const },
  { d: "M7,86 L93,86", range: [0.5, 0.75] as const },
  { d: "M93,86 L93,18", range: [0.75, 1] as const },
];

const FADE_RANGE = 0.06;

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export default function ServicesShowcase() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lineRefs = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const lineLengths = lineRefs.current.map((path) => path?.getTotalLength() ?? 0);

    const applyProgress = (progress: number, duration: number) => {
      if (duration) video.currentTime = progress * duration;

      chapterRefs.current.forEach((el, i) => {
        if (!el) return;
        const opacity = clamp01((progress - CHAPTERS[i].threshold) / FADE_RANGE);
        el.style.opacity = String(opacity);
        el.style.transform = `translateY(${(1 - opacity) * 16}px) scale(${0.94 + opacity * 0.06})`;
      });

      lineRefs.current.forEach((path, i) => {
        if (!path) return;
        const [start, end] = LINES[i].range;
        const segProgress = clamp01((progress - start) / (end - start));
        const length = lineLengths[i] || 100;
        path.style.strokeDasharray = `${length}`;
        path.style.strokeDashoffset = `${length * (1 - segProgress)}`;
        path.style.opacity = segProgress > 0 ? "1" : "0";
      });
    };

    if (prefersReducedMotion()) {
      const finish = () => applyProgress(1, video.duration || 0);
      if (video.readyState >= 1) finish();
      else video.addEventListener("loadedmetadata", finish, { once: true });
      return;
    }

    // Start fully collapsed before the scroll trigger sets real values.
    applyProgress(0, 0);

    let trigger: ScrollTrigger | undefined;

    const setup = () => {
      const duration = video.duration || 0;

      trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
        onUpdate: (self) => applyProgress(self.progress, duration),
      });
    };

    if (video.readyState >= 1) {
      setup();
    } else {
      video.addEventListener("loadedmetadata", setup, { once: true });
    }

    return () => {
      trigger?.kill();
      video.removeEventListener("loadedmetadata", setup);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-black"
      style={{ height: "400vh" }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src="/video/services-showcase.mp4" type="video/mp4" />
        </video>

        <div
          className="absolute inset-0 bg-black/15"
          aria-hidden="true"
        />

        {/* Connecting lines between corner cards */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="showcase-line" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--sand)" />
              <stop offset="100%" stopColor="var(--aqua)" />
            </linearGradient>
            <filter id="showcase-line-glow" filterUnits="userSpaceOnUse" x="-10" y="-10" width="120" height="120">
              <feGaussianBlur in="SourceGraphic" stdDeviation="1.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {LINES.map((line, i) => (
            <path
              key={line.d}
              ref={(el) => {
                lineRefs.current[i] = el;
              }}
              d={line.d}
              fill="none"
              stroke="url(#showcase-line)"
              strokeWidth="2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              filter="url(#showcase-line-glow)"
              style={{ strokeDasharray: 1000, strokeDashoffset: 1000, opacity: 0 }}
            />
          ))}
        </svg>

        {/* Corner service cards */}
        {CHAPTERS.map((chapter, i) => {
          const Icon = chapter.icon;
          return (
            <div
              key={chapter.title}
              ref={(el) => {
                chapterRefs.current[i] = el;
              }}
              className={`absolute ${chapter.position} max-w-[135px] rounded-2xl border border-white/15 bg-white/8 p-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:max-w-[240px] sm:rounded-3xl sm:p-5`}
              style={{ opacity: 0 }}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sand/15 text-sand ring-1 ring-sand/30 sm:h-12 sm:w-12 sm:rounded-2xl">
                <Icon />
              </span>
              <p className="mt-2 font-mono text-[8px] font-medium uppercase tracking-[0.15em] text-sand sm:mt-4 sm:text-[10px] sm:tracking-[0.2em]">
                {chapter.eyebrow}
              </p>
              <h3 className="mt-1 font-display text-xs font-bold leading-snug tracking-tight text-white sm:mt-1.5 sm:text-lg sm:leading-normal sm:text-xl">
                {chapter.title}
              </h3>
            </div>
          );
        })}
      </div>
    </section>
  );
}
