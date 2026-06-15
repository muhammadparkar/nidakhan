"use client";

import { useCounter } from "./animations";

const STATS = [
  { end: 12, suffix: "+", label: "Years in Practice" },
  { end: 500, suffix: "+", label: "Patients Treated" },
  { end: 4.9, decimals: 1, label: "Average Rating" },
  { end: 15, suffix: " min", label: "Avg. Response Time" },
];

export default function Stats() {
  return (
    <section className="bg-light py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-10 gap-y-12 px-6 sm:grid-cols-4 sm:gap-x-12">
        {STATS.map((stat) => (
          <StatItem key={stat.label} {...stat} />
        ))}
      </div>
    </section>
  );
}

function StatItem({
  end,
  decimals,
  suffix,
  label,
}: {
  end: number;
  decimals?: number;
  suffix?: string;
  label: string;
}) {
  const ref = useCounter<HTMLParagraphElement>(end, { decimals, suffix });

  return (
    <div className="flex flex-col items-start">
      <p
        ref={ref}
        className="whitespace-nowrap font-display text-4xl font-extrabold tracking-tight text-navy-deep sm:text-7xl lg:text-8xl"
      >
        0
      </p>
      <p className="mt-3 text-xs uppercase tracking-[0.15em] text-navy-deep/40">
        {label}
      </p>
    </div>
  );
}
