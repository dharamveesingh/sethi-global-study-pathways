import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Globe2, MapPin } from "lucide-react";

import aboutImg from "@/assets/about-classroom.webp";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { FULL_ADDRESS, SITE } from "@/lib/site";

const TITLE = "About Us | Sethi Study Circle, Model Town, Ludhiana";
const DESCRIPTION =
  "Sethi Study Circle is an English language training and overseas education consultancy in Model Town, Ludhiana, focused on IELTS, PTE and study visa guidance.";

export const Route = createFileRoute("/about")({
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
  component: AboutPage,
});

const FOCUS = [
  {
    Icon: BookOpen,
    title: "English language preparation",
    text: "We prepare students for the IELTS and PTE tests, which universities and immigration authorities in many countries use to assess English ability.",
  },
  {
    Icon: Globe2,
    title: "Overseas study guidance",
    text: "We guide students through the stages of planning their studies abroad, including what a study visa application involves.",
  },
  {
    Icon: MapPin,
    title: "Based in Model Town",
    text: `You can meet us in person at ${FULL_ADDRESS}.`,
  },
] as const;

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="English preparation and study-abroad guidance, in Ludhiana.">
        {SITE.name} is an English language training and overseas education consultancy based in{" "}
        {SITE.locality}, Punjab.
      </PageHero>

      <section className="container-site grid gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Reveal>
          <SectionHeading eyebrow="Who we are" title="Focused on the two things students ask for most.">
            Students planning to study overseas usually need two kinds of help: preparing for an
            English language test, and understanding the process of getting there.
          </SectionHeading>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              That is where {SITE.name} puts its attention. We offer preparation for IELTS and PTE,
              and guidance for students working towards a study visa.
            </p>
            <p>
              We would rather be clear than make promises. Test scores depend on each student's
              preparation, and visa decisions are made only by the relevant authorities. What we can
              offer is structure, honest guidance and support along the way.
            </p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <img
            src={aboutImg}
            alt="A teacher guiding three students through a workbook in a classroom"
            width={1200}
            height={800}
            fetchPriority="high"
            decoding="async"
            className="aspect-[3/2] w-full rounded-3xl object-cover shadow-elegant"
          />
        </Reveal>
      </section>

      <section className="bg-ivory">
        <div className="container-site py-20 sm:py-28">
          <Reveal>
            <SectionHeading eyebrow="Our focus" title="What we do." />
          </Reveal>
          <ul className="mt-12 grid gap-8 md:grid-cols-3">
            {FOCUS.map(({ Icon, title, text }, i) => (
              <li key={title}>
                <Reveal
                  delay={i * 120}
                  className="h-full rounded-3xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:shadow-soft"
                >
                  <span className="grid size-12 place-items-center rounded-full bg-gold-soft text-gold-ink">
                    <Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-2xl text-primary">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
