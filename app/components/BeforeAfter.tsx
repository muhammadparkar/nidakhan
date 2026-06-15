"use client";

import { useEffect, useRef } from "react";
import { useScrollReveal } from "./animations";
import { gsap, prefersReducedMotion } from "./gsap";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";

const CASES = [
  {
    title: "Smile Whitening",
    description: "Professional whitening lifted years of staining in one visit.",
    before:
      "https://images.unsplash.com/photo-1599566219227-2efe0c9b7f5f?auto=format&fit=crop&w=900&q=80",
    after:
      "https://images.unsplash.com/photo-1663182245833-7dd667277043?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Smile Alignment",
    description: "Clear aligners closed gaps and straightened crowding in months.",
    before:
      "https://images.unsplash.com/photo-1567516364473-233c4b6fcfbe?auto=format&fit=crop&w=900&q=80",
    after:
      "https://images.unsplash.com/photo-1654373535457-383a0a4d00f9?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Full Smile Makeover",
    description: "Veneers and contouring for a complete, natural-looking transformation.",
    before:
      "https://images.unsplash.com/photo-1580465446361-8aae5321522b?auto=format&fit=crop&w=900&q=80",
    after:
      "https://images.unsplash.com/photo-1617812191081-2a24e3f30e45?auto=format&fit=crop&w=900&q=80",
  },
];

export default function BeforeAfter() {
  const ref = useScrollReveal<HTMLDivElement>({ y: 28, stagger: 0.1 });

  return (
    <section id="gallery" className="bg-navy-deep px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-sand">
            {"// Smile gallery"}
          </p>
          <h2 className="mt-2 font-display text-4xl font-semibold text-white sm:text-5xl">
            Real results, real smiles.
          </h2>
          <p className="mt-4 text-lg text-white/60">
            Drag the slider on each photo to see the difference treatment
            makes.
          </p>
        </div>

        <div ref={ref} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CASES.map((item) => (
            <div key={item.title}>
              <CompareSlider title={item.title} before={item.before} after={item.after} />
              <h3 className="mt-4 font-display text-xl font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-white/55">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CompareSlider({
  title,
  before,
  after,
}: {
  title: string;
  before: string;
  after: string;
}) {
  const clipRef = useRef<HTMLDivElement | null>(null);
  const dividerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const resumeRef = useRef<gsap.core.Tween | null>(null);

  const setPosition = (value: number) => {
    if (clipRef.current) clipRef.current.style.clipPath = `inset(0 ${100 - value}% 0 0)`;
    if (dividerRef.current) dividerRef.current.style.left = `${value}%`;
    if (inputRef.current) inputRef.current.value = String(value);
  };

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const obj = { value: 50 };
    tweenRef.current = gsap.fromTo(
      obj,
      { value: 30 },
      {
        value: 70,
        duration: 2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        onUpdate: () => setPosition(obj.value),
      }
    );

    return () => {
      tweenRef.current?.kill();
      resumeRef.current?.kill();
    };
  }, []);

  const pause = () => {
    tweenRef.current?.pause();
    resumeRef.current?.kill();
  };

  const resume = () => {
    resumeRef.current?.kill();
    resumeRef.current = gsap.delayedCall(1.2, () => tweenRef.current?.resume());
  };

  return (
    <div
      className="relative aspect-[4/5] select-none overflow-hidden rounded-3xl"
      onPointerDown={pause}
      onPointerUp={resume}
      onPointerLeave={resume}
    >
      <img
        src={after}
        alt={`${title} — after treatment`}
        className="absolute inset-0 h-full w-full object-cover"
        draggable={false}
      />
      <div
        ref={clipRef}
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: "inset(0 50% 0 0)" }}
      >
        <img
          src={before}
          alt={`${title} — before treatment`}
          className="h-full w-full object-cover"
          draggable={false}
        />
      </div>

      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/40 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-white">
        Before
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-sand px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-navy-deep">
        After
      </span>

      <div
        ref={dividerRef}
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-white"
        style={{ left: "50%" }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-0.5 rounded-full bg-white text-navy-deep shadow-lg">
          <ChevronLeftIcon className="h-4 w-4" />
          <ChevronRightIcon className="h-4 w-4" />
        </div>
      </div>

      <input
        ref={inputRef}
        type="range"
        min={0}
        max={100}
        defaultValue={50}
        onChange={(e) => {
          pause();
          setPosition(Number(e.target.value));
        }}
        aria-label={`Reveal before and after for ${title}`}
        className="absolute inset-0 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0"
      />
    </div>
  );
}
