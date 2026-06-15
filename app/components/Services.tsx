"use client";

import { useScrollReveal } from "./animations";
import { Card, CardContent } from "./Card";
import {
  ArrowRightIcon,
  BracesIcon,
  FamilyIcon,
  ImplantIcon,
  ToothIcon,
  WhiteningIcon,
} from "./icons";

const SERVICES = [
  {
    icon: ToothIcon,
    title: "Root Canal Therapy",
    description:
      "Gentle, modern root canal treatment with rotary instruments and local anaesthesia — most patients feel no pain at all.",
  },
  {
    icon: WhiteningIcon,
    title: "Smile Design & Veneers",
    description:
      "Custom-shaped veneers and bonding that reshape, brighten, and balance your smile to suit your face.",
  },
  {
    icon: ImplantIcon,
    title: "Dental Implants",
    description:
      "Permanent, natural-looking tooth replacement with precision placement and a comfortable healing process.",
  },
  {
    icon: BracesIcon,
    title: "Braces & Aligners",
    description:
      "Traditional braces and clear aligner options for teens and adults, with a clear treatment timeline from day one.",
  },
  {
    icon: FamilyIcon,
    title: "Family Dentistry",
    description:
      "Routine checkups, cleanings, and preventive care for every generation of your family, under one roof.",
  },
  {
    icon: ToothIcon,
    title: "Teeth Whitening",
    description:
      "Safe, professional-grade whitening that lifts years of staining in a single visit — no sensitivity guesswork.",
  },
];

export default function Services() {
  const ref = useScrollReveal<HTMLDivElement>({ y: 24, stagger: 0.08 });

  return (
    <section id="services" className="bg-light px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.15em] text-sand-strong">
            What we treat
          </p>
          <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-navy-deep sm:text-5xl">
            Care built around your whole smile.
          </h2>
          <p className="mt-4 text-lg text-navy-deep/60">
            From routine cleanings to complete smile makeovers, every
            treatment is planned around comfort, clarity, and lasting
            results.
          </p>
        </div>

        <div
          ref={ref}
          className="mt-12 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <a key={service.title} href="#book" className="group block">
                <Card variant="inner">
                  <CardContent className="flex flex-col gap-4 p-7">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-aqua/10 text-navy transition-colors duration-300 group-hover:bg-sand group-hover:text-navy-deep">
                      <Icon />
                    </span>

                    <h3 className="font-display text-xl font-bold tracking-tight text-navy-deep">
                      {service.title}
                    </h3>

                    <p className="flex-1 text-sm leading-relaxed text-navy-deep/60">
                      {service.description}
                    </p>

                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors duration-300 group-hover:text-sand-strong">
                      Book this service
                      <ArrowRightIcon className="transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </CardContent>
                </Card>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
