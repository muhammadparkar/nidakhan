"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "./gsap";
import { CalendarIcon, SparkleIcon, ToothIcon } from "./icons";

const STEPS = [
  {
    icon: CalendarIcon,
    title: "Book on WhatsApp",
    description:
      "Pick a service, date, and time online. Your confirmation lands in WhatsApp within minutes — no phone tag.",
  },
  {
    icon: ToothIcon,
    title: "Visit & Consult",
    description:
      "Arrive for your appointment. Dr. Nida walks you through every step and answers questions before she begins.",
  },
  {
    icon: SparkleIcon,
    title: "Leave Smiling",
    description:
      "Walk out with a healthier, brighter smile — and a clear, no-surprises plan for any follow-up care.",
  },
];

export default function ProcessSteps() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);
  const lineVerticalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const tweens = [lineRef.current, lineVerticalRef.current]
      .filter((el): el is HTMLDivElement => !!el)
      .map((el) =>
        gsap.fromTo(
          el,
          { scaleX: el === lineRef.current ? 0 : 1, scaleY: el === lineRef.current ? 1 : 0 },
          {
            scaleX: 1,
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 65%",
              end: "bottom 75%",
              scrub: true,
            },
          }
        )
      );

    return () => tweens.forEach((t) => t.scrollTrigger?.kill());
  }, []);

  return (
    <section id="process" ref={sectionRef} className="bg-white px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-sand-strong">
            {"// Your visit"}
          </p>
          <h2 className="mt-2 font-display text-4xl font-semibold text-navy-deep sm:text-5xl">
            Three simple steps to a better smile.
          </h2>
        </div>

        <div className="relative mt-16">
          {/* Connecting line — desktop horizontal */}
          <div className="pointer-events-none absolute left-[16.5%] right-[16.5%] top-7 hidden h-0.5 origin-left bg-navy/10 sm:block">
            <div ref={lineRef} className="h-full origin-left bg-sand" />
          </div>

          <div className="grid gap-10 sm:grid-cols-3 sm:gap-8">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="relative flex gap-5 sm:block sm:gap-0">
                  {/* Connecting line — mobile vertical */}
                  {i < STEPS.length - 1 && (
                    <div className="pointer-events-none absolute left-7 top-14 h-[calc(100%+1.5rem)] w-0.5 origin-top bg-navy/10 sm:hidden">
                      <div
                        ref={i === 0 ? lineVerticalRef : undefined}
                        className="h-full w-full origin-top bg-sand"
                      />
                    </div>
                  )}

                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy text-white shadow-lg shadow-navy/20 sm:mx-auto">
                    <Icon />
                    <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-sand font-mono text-xs font-bold text-navy-deep">
                      {i + 1}
                    </span>
                  </div>

                  <div className="sm:mt-6 sm:text-center">
                    <h3 className="font-display text-xl font-semibold text-navy-deep">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-deep/60 sm:mx-auto sm:max-w-xs">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
