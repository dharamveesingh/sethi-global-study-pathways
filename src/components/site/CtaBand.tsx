import { Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";

import { Reveal } from "./Reveal";

export function CtaBand() {
  return (
    <section className="container-site py-16 sm:py-24">
      <Reveal>
        <div className="bg-navy-texture relative overflow-hidden rounded-[2rem] px-6 py-14 text-primary-foreground shadow-elegant sm:px-14 sm:py-16">
          <div aria-hidden="true" className="absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-gold to-transparent" />
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow eyebrow-light">Free consultation</p>
              <h2 className="mt-4 max-w-xl text-3xl leading-[1.12] sm:text-4xl">
                Talk to us about your plans to study abroad.
              </h2>
              <p className="mt-4 max-w-lg text-primary-foreground/75">
                Share a few details and we will get in touch to understand your goals and suggest a
                suitable next step.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
              <Button asChild variant="gold" size="xl">
                <Link to="/enquiry">
                  Book a Free Consultation <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outlineLight" size="xl">
                <a href={SITE.phoneHref}>
                  <Phone aria-hidden="true" /> {SITE.phoneDisplay}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
