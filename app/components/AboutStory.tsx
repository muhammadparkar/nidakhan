"use client";

import { useParallax, useScrollReveal } from "./animations";
import { ShieldCheckIcon } from "./icons";

const CREDENTIALS = [
  "BDS — Advanced Certification in Endodontics",
  "Member, Qatar Dental Society",
  "Fluent in English, Urdu & Arabic",
  "Specialised care for anxious patients & children",
];

export default function AboutStory() {
  const imageRef = useParallax<HTMLDivElement>(14);
  const textRef = useScrollReveal<HTMLDivElement>({ y: 24, stagger: 0.1 });

  return (
    <section id="about" className="relative overflow-hidden bg-white px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        {/* Photo */}
        <div className="relative order-1 lg:order-none">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-aqua/10" />
          <div className="relative h-[420px] overflow-hidden rounded-[2rem] sm:h-[520px]">
            <div ref={imageRef} className="absolute inset-0 h-[120%]">
              <img
                src="/images/dr-nida-khan.png"
                alt="Dr. Nida Khan in her dental clinic"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="absolute -bottom-6 -right-4 rounded-2xl bg-navy-deep px-6 py-4 text-white shadow-xl sm:-right-8">
            <p className="font-display text-2xl font-semibold">12+ Years</p>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/60">
              Clinical Experience
            </p>
          </div>
        </div>

        {/* Story */}
        <div ref={textRef} className="order-0 lg:order-none">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-sand-strong">
            {"// Meet your dentist"}
          </p>
          <h2 className="mt-2 font-display text-4xl font-semibold text-navy-deep sm:text-5xl">
            Dentistry that feels human.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-navy-deep/65">
            Dr. Nida Khan started her practice with one goal &mdash; to make
            dental visits something patients no longer dread. After years of
            advanced training in endodontics and cosmetic dentistry, she
            built a clinic in Qatar where every procedure is explained in
            plain language, every step is paced to your comfort, and every
            family member, from toddlers to grandparents, feels at home.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-navy-deep/65">
            Today, her practice is known for painless root canals, natural
            smile makeovers, and a same-day WhatsApp booking experience that
            respects your time as much as your teeth.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {CREDENTIALS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-navy/8 bg-light px-4 py-3 text-sm text-navy-deep/75"
              >
                <ShieldCheckIcon className="mt-0.5 shrink-0 text-emerald" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
