"use client";

import { useScrollReveal } from "./animations";
import { ArrowRightIcon, StarIcon } from "./icons";

const REVIEWS = [
  {
    quote:
      "I came in for a root canal and was genuinely impressed with how gentle and caring the whole team was. I trusted them so much that I brought my daughter back for five teeth treatments — every single session left us both satisfied.",
    name: "Rubay Ahmed",
  },
  {
    quote:
      "Honestly the most painless dental procedure I've ever had. From the moment I sat down to the moment I left, I felt comfortable and well taken care of.",
    name: "Verified Patient",
  },
  {
    quote:
      "Booking on WhatsApp was so easy, and the clinic itself feels calm and modern. Dr. Nida explained every step of my smile makeover before starting — exactly what I needed.",
    name: "Fatima Al-Sayed",
  },
];

export default function Testimonials() {
  const ref = useScrollReveal<HTMLDivElement>({ y: 28, stagger: 0.12 });

  return (
    <section id="testimonials" className="bg-navy-deep px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl text-center">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-sand">
          {"// What patients say"}
        </p>
        <h2 className="mt-2 font-display text-4xl font-semibold text-white sm:text-5xl">
          Words from the chair.
        </h2>

        <div ref={ref} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((review) => (
            <div
              key={review.name}
              className="flex flex-col rounded-3xl bg-white/5 p-8 text-left ring-1 ring-white/10"
            >
              <div className="flex gap-0.5 text-sand">
                {Array.from({ length: 5 }).map((_, j) => (
                  <StarIcon key={j} />
                ))}
              </div>
              <p className="mt-4 flex-1 text-white/75">{review.quote}</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sand/20 font-display text-sm font-semibold text-sand">
                  {review.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <p className="font-mono text-sm text-white/80">{review.name}</p>
              </div>
            </div>
          ))}
        </div>

        <a
          href="#book"
          className="mt-12 inline-flex items-center gap-2 rounded-full bg-sand px-8 py-4 text-base font-semibold text-navy-deep transition-colors hover:bg-sand-strong"
        >
          Book Your Visit <ArrowRightIcon />
        </a>
      </div>
    </section>
  );
}
