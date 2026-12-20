import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, MapPin, Navigation, Phone } from "lucide-react";

import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { MAP_EMBED_URL, MAP_LINK_URL, SITE, whatsappUrl } from "@/lib/site";

const TITLE = "Contact Us | Sethi Study Circle, Model Town, Ludhiana";
const DESCRIPTION =
  "Contact Sethi Study Circle: call +91 98765 33888, chat on WhatsApp or visit 158-L, Near Suman Hospital Road, Model Town, Ludhiana, Punjab 141002.";

export const Route = createFileRoute("/contact")({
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
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact us" title="Visit, call or message us.">
        We are in {SITE.locality}. Reach us in whichever way is easiest for you.
      </PageHero>

      <section className="container-site py-16 sm:py-24">
        <ul className="grid gap-6 md:grid-cols-3">
          <li>
            <Reveal className="flex h-full flex-col rounded-3xl border border-border bg-card p-8">
              <span className="grid size-12 place-items-center rounded-full bg-gold-soft text-gold-ink">
                <Phone className="size-5" aria-hidden="true" />
              </span>
              <h2 className="mt-6 text-2xl text-primary">Phone</h2>
              <p className="mt-2 flex-1 text-lg font-semibold text-foreground">{SITE.phoneDisplay}</p>
              <Button asChild variant="navy" className="mt-6 h-11 rounded-full">
                <a href={SITE.phoneHref}>
                  <Phone aria-hidden="true" /> Call now
                </a>
              </Button>
            </Reveal>
          </li>
          <li>
            <Reveal delay={120} className="flex h-full flex-col rounded-3xl border border-border bg-card p-8">
              <span className="grid size-12 place-items-center rounded-full bg-whatsapp text-primary-foreground">
                <WhatsAppIcon className="size-5" />
              </span>
              <h2 className="mt-6 text-2xl text-primary">WhatsApp</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                Send us a message on WhatsApp at {SITE.phoneDisplay}.
              </p>
              <Button asChild variant="whatsapp" className="mt-6 h-11 rounded-full">
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> Chat on WhatsApp
                </a>
              </Button>
            </Reveal>
          </li>
          <li>
            <Reveal delay={240} className="flex h-full flex-col rounded-3xl border border-border bg-card p-8">
              <span className="grid size-12 place-items-center rounded-full bg-gold-soft text-gold-ink">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <h2 className="mt-6 text-2xl text-primary">Address</h2>
              <address className="mt-2 flex-1 text-sm not-italic leading-relaxed text-muted-foreground">
                {SITE.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <Button asChild variant="outlineNavy" className="mt-6 h-11 rounded-full">
                <a href={MAP_LINK_URL} target="_blank" rel="noopener noreferrer">
                  <Navigation aria-hidden="true" /> Get directions
                </a>
              </Button>
            </Reveal>
          </li>
        </ul>

        <Reveal className="mt-6 flex items-start gap-4 rounded-3xl border border-dashed border-gold bg-ivory p-6 sm:items-center sm:p-8">
          <Clock className="mt-0.5 size-6 shrink-0 text-gold-ink sm:mt-0" strokeWidth={1.5} aria-hidden="true" />
          <div>
            <h2 className="font-sans text-sm font-bold uppercase tracking-[0.18em] text-primary">Business hours</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Our opening hours will be published here soon. Until then, please call or message us
              before visiting.
            </p>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="map-title" className="bg-ivory">
        <div className="container-site py-16 sm:py-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Find us</p>
              <h2 id="map-title" className="mt-4 text-3xl text-primary sm:text-4xl">
                {SITE.name} on the map
              </h2>
            </div>
            <a
              href={MAP_LINK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex items-center gap-2 self-start pb-1 text-sm font-semibold text-primary sm:self-end"
            >
              Open in Google Maps <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
          <div className="mt-8 overflow-hidden rounded-3xl border border-border shadow-elegant">
            <iframe
              title={`Map showing the location of ${SITE.name} in Model Town, Ludhiana`}
              src={MAP_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block h-[22rem] w-full border-0 sm:h-[30rem]"
            />
          </div>

          <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-lg text-muted-foreground">
              Would you like us to call you instead? Send an enquiry and choose a time that suits you.
            </p>
            <Button asChild variant="navy" size="xl">
              <Link to="/enquiry">
                Book a Free Consultation <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
