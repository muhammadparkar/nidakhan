"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "./gsap";
import { ReviewSummaryCard } from "./ReviewSummaryCard";

const META = [
  "Painless procedures",
  "Same-day consultations",
  "WhatsApp confirmation",
];

const HEADLINE = ["Your", "best", "smile", "starts", "here."];

export default function Hero() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const words = root.querySelectorAll<HTMLElement>(".hero-word-inner");
    const eyebrow = root.querySelector<HTMLElement>(".hero-eyebrow");
    const sub = root.querySelector<HTMLElement>(".hero-sub");
    const signals = root.querySelector<HTMLElement>(".hero-signals");
    const photo = root.querySelector<HTMLElement>(".hero-photo");
    const badge = root.querySelector<HTMLElement>(".hero-badge");

    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.from(eyebrow, { opacity: 0, y: 16, duration: 0.6 })
      .from(
        words,
        { yPercent: 120, opacity: 0, duration: 0.9, stagger: 0.07 },
        "-=0.3"
      )
      .from(sub, { opacity: 0, y: 16, duration: 0.6 }, "-=0.5")
      .from(signals, { opacity: 0, y: 16, duration: 0.6 }, "-=0.4")
      .from(
        photo,
        { clipPath: "inset(100% 0% 0% 0%)", duration: 1.1, ease: "power3.inOut" },
        "-=1.2"
      )
      .from(badge, { opacity: 0, y: 24, scale: 0.9, duration: 0.6 }, "-=0.3");

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative overflow-hidden bg-black"
    >
      {/* Background video layer */}
      <video
        className="hero-photo absolute inset-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      >
        <source src="/video/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Darkening overlay for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/30" aria-hidden="true" />

      <div className="relative flex min-h-screen max-w-6xl flex-col justify-end px-6 py-10 sm:px-10">
        <p className="hero-eyebrow font-mono text-xs font-medium uppercase tracking-[0.25em] text-sand">
          Qatar&apos;s Premier Family Dental Practice
        </p>

        <h1 className="mt-4 font-display text-7xl font-extrabold leading-[0.95] tracking-tight text-white sm:text-8xl lg:text-9xl">
          {HEADLINE.map((word, i) => (
            <span key={word + i} className="mr-4 inline-block overflow-hidden pb-2 align-bottom last:mr-0">
              <span className="hero-word-inner inline-block">{word}</span>
            </span>
          ))}
        </h1>

        <div className="hero-signals mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/50">
          {META.map((item, i) => (
            <span key={item} className="flex items-center gap-3">
              {item}
              {i < META.length - 1 && <span className="text-white/25">·</span>}
            </span>
          ))}
        </div>

        <p className="hero-sub mt-6 max-w-md border-l border-sand/40 pl-4 text-sm text-white/60">
          Painless root canals, smile makeovers, and family care from Dr.
          Nida Khan &mdash; delivered with precision, warmth, and zero
          stress.
        </p>
      </div>

      {/* Floating review summary card */}
      <ReviewSummaryCard
        className="hero-badge absolute bottom-6 right-6 hidden sm:block sm:max-w-[260px]"
        rating={4.9}
        reviewCount={500}
        summaryText="Loved by patients across Doha"
        delay={1.1}
      />
    </section>
  );
}
