import { createFileRoute } from "@tanstack/react-router";
import { ClipboardList, Compass, HeartHandshake } from "lucide-react";

import guidanceImg from "@/assets/guidance-session.webp";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

const TITLE = "Why Choose Us | Sethi Study Circle Ludhiana";
const DESCRIPTION =
  "Structured preparation, personalised guidance and student support: the approach behind IELTS, PTE and study visa guidance at Sethi Study Circle.";

export const Route = createFileRoute("/why-choose-us")({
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
  component: WhyPage,
});

const VALUES = [
  {
    Icon: ClipboardList,
    title: "Structured preparation",
    lead: "A plan turns effort into progress.",
    text: "English tests reward familiarity as much as ability. Working through the sections in an organised way, with regular practice, helps you know what to expect and where to spend your time.",
  },
  {
    Icon: Compass,
    title: "Personalised guidance",
    lead: "Your goals come first.",
    text: "Students differ in their current level, the course they want and the country they are considering. Guidance that starts with your situation is more useful than advice meant for everyone.",
  },
  {
    Icon: HeartHandshake,
    title: "Student support",
    lead: "Someone to ask.",
    text: "Preparing for a test and planning a move abroad raises many questions. Being able to ask them, in person, by phone or on WhatsApp, makes the process less stressful.",
  },
] as const;

const PROMISES = [
  "We do not promise specific test scores.",
  "We do not guarantee visa approvals.",
  "We do tell you clearly what each step involves.",
] as const;

function WhyPage() {
  return (
    <>
      <PageHero eyebrow="Why choose us" title="Steady preparation. Honest guidance.">
        Three things we believe matter most for students working towards an English test and a place
        overseas.
      </PageHero>

      <section className="container-site py-20 sm:py-28">
        <ol className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border lg:grid-cols-3">
          {VALUES.map(({ Icon, title, lead, text }, i) => (
            <li key={title} className="bg-card">
              <Reveal delay={i * 120} className="group h-full p-8 transition-colors duration-500 hover:bg-ivory sm:p-10">
                <div className="flex items-center justify-between">
                  <Icon className="size-9 text-gold-ink" strokeWidth={1.25} aria-hidden="true" />
                  <span className="font-display text-4xl font-light text-border transition-colors duration-500 group-hover:text-gold">
                    0{i + 1}
                  </span>
                </div>
                <h2 className="mt-8 text-2xl text-primary sm:text-3xl">{title}</h2>
                <p className="mt-2 font-display text-lg italic text-gold-ink">{lead}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-ivory">
        <div className="container-site grid gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal>
            <img
              src={guidanceImg}
              alt="A counsellor explaining a study plan to a student at a desk"
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
              className="aspect-[3/2] w-full rounded-3xl object-cover shadow-elegant"
            />
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading eyebrow="Our commitment" title="Clear about what we can and cannot promise.">
              Results depend on your own preparation, and visa decisions rest with the authorities of
              the country you apply to. We think you should hear that at the start.
            </SectionHeading>
            <ul className="mt-8 space-y-4">
              {PROMISES.map((p) => (
                <li key={p} className="flex items-start gap-4 border-t border-border pt-4 text-base text-foreground/85">
                  <span aria-hidden="true" className="mt-2.5 h-px w-6 shrink-0 bg-gold" />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
