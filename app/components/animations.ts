"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "./gsap";

type RevealOptions = {
  /** CSS selector for the elements to animate within the container. Defaults to direct children. */
  selector?: string;
  y?: number;
  stagger?: number;
};

/**
 * Fades + slides children in once the container scrolls into view.
 * Uses IntersectionObserver (not ScrollTrigger's scroll-position math) so it
 * still fires correctly when the page loads already scrolled to an anchor.
 */
export function useScrollReveal<T extends HTMLElement>(options: RevealOptions = {}) {
  const ref = useRef<T | null>(null);
  const { selector, y = 32, stagger = 0.12 } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = selector
      ? gsap.utils.toArray<HTMLElement>(el.querySelectorAll(selector))
      : gsap.utils.toArray<HTMLElement>(el.children);

    if (targets.length === 0) return;

    if (prefersReducedMotion()) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }

    gsap.set(targets, { opacity: 0, y });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        gsap.to(targets, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger,
        });
        observer.disconnect();
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [selector, y, stagger]);

  return ref;
}

/** Moves an element vertically at a different rate than the page scroll. */
export function useParallax<T extends HTMLElement>(amount = 60) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const tween = gsap.to(el, {
      yPercent: amount,
      ease: "none",
      scrollTrigger: {
        trigger: el.parentElement ?? el,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [amount]);

  return ref;
}

type CounterOptions = {
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  delay?: number;
};

/** Animates the text content of an element from 0 up to `end` once it scrolls into view. */
export function useCounter<T extends HTMLElement>(end: number, options: CounterOptions = {}) {
  const ref = useRef<T | null>(null);
  const { decimals = 0, prefix = "", suffix = "", duration = 1.6, delay = 0 } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const format = (value: number) => `${prefix}${value.toFixed(decimals)}${suffix}`;

    if (prefersReducedMotion()) {
      el.textContent = format(end);
      return;
    }

    el.textContent = format(0);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const counter = { value: 0 };
        gsap.to(counter, {
          value: end,
          duration,
          delay,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = format(counter.value);
          },
        });
        observer.disconnect();
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [end, decimals, prefix, suffix, duration, delay]);

  return ref;
}
