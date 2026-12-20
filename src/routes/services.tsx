import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import ieltsImg from "@/assets/service-ielts.webp";
import pteImg from "@/assets/service-pte.webp";
import visaImg from "@/assets/service-visa.webp";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const TITLE = "IELTS, PTE & Study Visa Guidance | Sethi Study Circle Ludhiana";
const DESCRIPTION =
  "Explore our services: IELTS preparation, PTE preparation and study visa guidance for students in Ludhiana planning to study overseas.";

export const Route = createFileRoute("/services")({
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
  component: ServicesPage,
});

const SERVICES = [
  {
    id: "ielts",
    no: "01",
    course: "IELTS Preparation",
    title: "IELTS Preparation",
    intro:
      "IELTS assesses your English across four skills: Listening, Reading, Writing and Speaking. Our preparation is designed to help you understand what each section asks of you and practise for it with purpose.",
    benefitsTitle: "How preparation helps",
    benefits: [
      "Understand the format and question types of all four sections",
      "Practise under conditions similar to the test",
      "Work on the skills you find most difficult",
      "Build confidence in spoken and written English",
    ],
    note: "Scores depend on each student's level and preparation. We do not guarantee band scores.",
    cta: "Enquire about IELTS",
    img: ieltsImg,
    alt: "Student writing in an exam practice booklet at a desk",
  },
  {
    id: "pte",
    no: "02",
    course: "PTE Preparation",
    title: "PTE Preparation",
    intro:
      "PTE is a computer-based English test covering speaking, writing, reading and listening. Preparing well means knowing the task types and being at ease answering on a computer, with a headset and a timer.",
    benefitsTitle: "How preparation helps",
    benefits: [
      "Get familiar with the computer-based format",
      "Learn what each task type expects",
      "Practise speaking clearly into a microphone",
      "Improve time management across sections",
    ],
    note: "Scores depend on each student's level and preparation. We do not guarantee PTE scores.",
    cta: "Enquire about PTE",
    img: pteImg,
    alt: "Student wearing a headset practising at a computer",
  },
  {
    id: "study-visa",
    no: "03",
    course: "Study Visa Guidance",
    title: "Study Visa Guidance",
    intro:
      "Planning to study abroad involves many decisions and a lot of paperwork. We guide you through the stages, so you know what is needed and when.",
    benefitsTitle: "What guidance covers",
    benefits: [
      "Talking through your study goals and options",
      "Understanding the steps of a study visa application",
      "Knowing which documents are typically required",
      "Having someone to ask when questions come up",
    ],
    note: "Visa decisions are made solely by the relevant immigration authorities. We do not guarantee visa approval.",
    cta: "Enquire about Study Visa",
    img: visaImg,
    alt: "Student with luggage looking out at an airport runway at sunset",
  },
] as const;

function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Our services" title="Three services, one goal: your studies abroad.">
        Choose the preparation or guidance you need. If you are not sure where to begin, a free
        consultation is a good first step.
      </PageHero>

      <nav aria-label="Services on this page" className="border-b border-border bg-ivory">
        <ul className="container-site flex gap-2 overflow-x-auto py-4">
          {SERVICES.map((s) => (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                className="inline-flex rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-primary transition-colors hover:border-gold hover:bg-gold-soft"
              >
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-site divide-y divide-border">
        {SERVICES.map((s, i) => (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-title`}
            className="grid gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:items-center lg:gap-20"
          >
            <Reveal className={cn("relative", i % 2 === 1 && "lg:order-2")}>
              <img
                src={s.img}
                alt={s.alt}
                width={1200}
                height={900}
                {...(i === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
                decoding="async"
                className="aspect-[4/3] w-full rounded-3xl object-cover shadow-elegant"
              />
              <span className="absolute -top-5 left-6 grid size-14 place-items-center rounded-full bg-gold font-display text-lg text-primary shadow-soft">
                {s.no}
              </span>
            </Reveal>

            <Reveal delay={120}>
              <h2 id={`${s.id}-title`} className="text-3xl text-primary sm:text-4xl">
                {s.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">{s.intro}</p>

              <h3 className="mt-8 font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold-ink">
                {s.benefitsTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {s.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm leading-relaxed text-foreground/85">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold-soft text-gold-ink">
                      <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>

              <p className="mt-6 border-l-2 border-gold pl-4 text-xs leading-relaxed text-muted-foreground">
                {s.note}
              </p>

              <Button asChild variant="navy" size="xl" className="mt-8">
                <Link to="/enquiry" search={{ course: s.course }}>
                  {s.cta} <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </Reveal>
          </section>
        ))}
      </div>

      <CtaBand />
    </>
  );
}
