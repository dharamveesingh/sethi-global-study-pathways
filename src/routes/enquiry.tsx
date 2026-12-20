import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone } from "lucide-react";
import { z } from "zod";

import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero } from "@/components/site/PageHero";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { MAP_LINK_URL, SITE, whatsappUrl } from "@/lib/site";

const TITLE = "Book a Free Consultation | Sethi Study Circle Ludhiana";
const DESCRIPTION =
  "Send an enquiry to Sethi Study Circle about IELTS preparation, PTE preparation or study visa guidance, and book a free consultation.";

export const Route = createFileRoute("/enquiry")({
  validateSearch: z.object({ course: z.string().optional() }),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EnquiryPage,
});

function EnquiryPage() {
  const { course } = Route.useSearch();

  return (
    <>
      <PageHero eyebrow="Enquiry & consultation" title="Book a free consultation.">
        Tell us a little about yourself and the course you are interested in. We will get in touch
        at the time that suits you.
      </PageHero>

      <section className="container-site grid gap-12 py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <aside className="order-2 lg:order-1">
          <h2 className="text-2xl text-primary sm:text-3xl">Prefer to talk now?</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            You can also reach us directly by phone or WhatsApp, or visit us in Model Town.
          </p>
          <ul className="mt-8 space-y-4">
            <li>
              <a
                href={SITE.phoneHref}
                className="flex items-center gap-4 rounded-2xl border border-border p-4 transition-all duration-300 hover:border-gold hover:shadow-soft"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold-soft text-gold-ink">
                  <Phone className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Call us
                  </span>
                  <span className="block font-semibold text-primary">{SITE.phoneDisplay}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-border p-4 transition-all duration-300 hover:border-gold hover:shadow-soft"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-whatsapp text-primary-foreground">
                  <WhatsAppIcon className="size-5" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    WhatsApp
                  </span>
                  <span className="block font-semibold text-primary">Start a chat</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={MAP_LINK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-2xl border border-border p-4 transition-all duration-300 hover:border-gold hover:shadow-soft"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold-soft text-gold-ink">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Visit us
                  </span>
                  <address className="text-sm not-italic leading-relaxed text-primary">
                    {SITE.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </span>
              </a>
            </li>
          </ul>
        </aside>

        <div className="order-1 rounded-3xl border border-border bg-card p-6 shadow-elegant sm:p-10 lg:order-2">
          <h2 className="text-2xl text-primary sm:text-3xl">Send an enquiry</h2>
          <p className="mb-8 mt-2 text-sm text-muted-foreground">All fields are required unless marked optional.</p>
          <EnquiryForm key={course ?? "none"} {...(course ? { defaultCourse: course } : {})} />
        </div>
      </section>
    </>
  );
}
