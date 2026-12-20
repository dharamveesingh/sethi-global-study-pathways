import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, MapPin, Phone, Youtube } from "lucide-react";

import { MAP_LINK_URL, NAV_LINKS, SITE, whatsappUrl } from "@/lib/site";

import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";

const SERVICES = [
  { hash: "ielts", label: "IELTS Preparation" },
  { hash: "pte", label: "PTE Preparation" },
  { hash: "study-visa", label: "Study Visa Guidance" },
] as const;

// Social profiles are not confirmed yet. Add each verified link as `href` to turn the icon into a link.
const SOCIALS = [
  { label: "Facebook", Icon: Facebook, href: null },
  { label: "Instagram", Icon: Instagram, href: null },
  { label: "YouTube", Icon: Youtube, href: null },
] as const;

export function Footer() {
  return (
    <footer className="bg-navy-texture text-primary-foreground">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo light />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
            English language training and overseas education guidance in {SITE.locality}.
          </p>
          <ul className="mt-6 flex gap-3" aria-label="Social media">
            {SOCIALS.map(({ label, Icon, href }) => (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-10 place-items-center rounded-full border border-primary-foreground/20 transition-colors hover:border-gold hover:text-gold"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span
                    role="img"
                    aria-label={`${label} — link coming soon`}
                    title={`${label} — link coming soon`}
                    className="grid size-10 place-items-center rounded-full border border-dashed border-primary-foreground/25 text-primary-foreground/45"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold">Explore</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-primary-foreground/75 transition-colors hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/enquiry" className="text-primary-foreground/75 transition-colors hover:text-gold">
                Book a Consultation
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold">Services</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {SERVICES.map((s) => (
              <li key={s.hash}>
                <Link
                  to="/services"
                  hash={s.hash}
                  className="text-primary-foreground/75 transition-colors hover:text-gold"
                >
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold">Contact</h2>
          <ul className="mt-5 space-y-4 text-sm text-primary-foreground/75">
            <li>
              <a href={SITE.phoneHref} className="flex items-start gap-3 transition-colors hover:text-gold">
                <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 transition-colors hover:text-gold"
              >
                <WhatsAppIcon className="mt-0.5 size-4 shrink-0 text-gold" />
                Chat on WhatsApp
              </a>
            </li>
            <li>
              <a
                href={MAP_LINK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 transition-colors hover:text-gold"
              >
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  {SITE.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="container-site flex flex-col gap-2 py-6 pr-24 text-xs text-primary-foreground/55 sm:flex-row sm:items-center sm:justify-between sm:pr-28">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p>Visa decisions are made solely by the relevant immigration authorities.</p>
        </div>
      </div>
    </footer>
  );
}
