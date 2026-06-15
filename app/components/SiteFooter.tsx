import Logo from "./Logo";
import {
  ClockIcon,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./icons";

const QUICK_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#gallery", label: "Smile Gallery" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#book", label: "Book Now" },
];

const SERVICES = [
  "Root Canal Therapy",
  "Smile Design & Veneers",
  "Dental Implants",
  "Braces & Aligners",
  "Family Dentistry",
];

export default function SiteFooter() {
  return (
    <footer id="contact" className="bg-navy-deep px-4 pt-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2">
              <Logo variant="white" />
              <span className="font-display text-lg font-semibold text-white">
                Dr. Nida Khan
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/55">
              Qatar&apos;s family dentist — painless procedures, modern care,
              and instant WhatsApp booking.
            </p>
            <a
              href="https://www.instagram.com/dr.nidakhan__"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/70 transition-colors hover:border-sand hover:text-sand"
            >
              <InstagramIcon /> @dr.nidakhan__
            </a>
          </div>

          {/* Services */}
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Services
            </p>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-white/65">
              {SERVICES.map((service) => (
                <li key={service}>
                  <a href="#services" className="transition-colors hover:text-sand">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Quick Links
            </p>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-white/65">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-sand">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Visit / Contact
            </p>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-white/65">
              <li>
                <a
                  href="tel:+97455052729"
                  className="flex items-center gap-2.5 transition-colors hover:text-sand"
                >
                  <PhoneIcon /> +974 5505 2729
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/97455052729"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-sand"
                >
                  <WhatsAppIcon /> wa.me/97455052729
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 shrink-0" />
                <span>Doha, Qatar</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ClockIcon className="mt-0.5 shrink-0" />
                <span>
                  Sun&ndash;Thu: 9:00 AM&ndash;6:00 PM
                  <br />
                  Fri&ndash;Sat: Closed
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3 py-6 text-center font-mono text-xs text-white/40 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Dr. Nida Khan — Family Dentist, Qatar</p>
          <p>Built with care, for healthier smiles.</p>
        </div>
      </div>
    </footer>
  );
}
