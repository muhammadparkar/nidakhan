"use client";

import { useEffect, useRef } from "react";
import { useCounter } from "./animations";
import { gsap, prefersReducedMotion } from "./gsap";
import { StarIcon } from "./icons";

interface ReviewSummaryCardProps {
  rating: number;
  reviewCount: number;
  maxRating?: number;
  summaryText: string;
  className?: string;
  /** Delay (s) before entrance animations start — sync with the card's own fade-in. */
  delay?: number;
}

export function ReviewSummaryCard({
  rating,
  reviewCount,
  maxRating = 5,
  summaryText,
  className = "",
  delay = 0,
}: ReviewSummaryCardProps) {
  const ratingRef = useCounter<HTMLSpanElement>(rating, { decimals: 1, delay });
  const countRef = useCounter<HTMLSpanElement>(reviewCount, { suffix: "+", delay });
  const starsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = starsRef.current;
    if (!el || prefersReducedMotion()) return;

    const stars = el.querySelectorAll(".review-star");
    const tween = gsap.from(stars, {
      opacity: 0,
      scale: 0.5,
      duration: 0.4,
      stagger: 0.1,
      delay,
      ease: "back.out(2)",
    });

    return () => {
      tween.kill();
    };
  }, [delay]);

  return (
    <div className={`rounded-2xl bg-white px-5 py-4 shadow-xl ${className}`}>
      <div ref={starsRef} className="flex gap-0.5 text-sand-strong">
        {Array.from({ length: maxRating }).map((_, i) => (
          <span key={i} className="review-star inline-block">
            <StarIcon />
          </span>
        ))}
      </div>
      <p className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-deep">
        <span ref={ratingRef}>0.0</span>
        <span className="ml-1 text-base font-semibold text-navy-deep/50">
          (<span ref={countRef}>0</span> Reviews)
        </span>
      </p>
      <p className="mt-1 text-sm text-navy-deep/60">{summaryText}</p>
    </div>
  );
}
