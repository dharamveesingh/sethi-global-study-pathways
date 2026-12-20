import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ClipboardList, Compass, HeartHandshake, MapPin } from "lucide-react";

import aboutImg from "@/assets/about-classroom.webp";
import heroImg from "@/assets/hero-student.webp";
import ieltsImg from "@/assets/service-ielts.webp";
import pteImg from "@/assets/service-pte.webp";
import visaImg from "@/assets/service-visa.webp";
import { CtaBand } from "@/components/site/CtaBand";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { FULL_ADDRESS, SITE } from "@/lib/site";

const TITLE = "Sethi Study Circle | IELTS, PTE & Study Visa Guidance in Ludhiana";
const DESCRIPTION =
  "Your journey to global education starts here. IELTS preparation, PTE preparation and study visa guidance in Model Town, Ludhiana. Book a free consultation.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          name: SITE.name,
          description: "English language training and overseas education consultancy.",
          telephone: "+919876533888",
          address: {
            "@type": "PostalAddress",
            streetAddress: "158-L, Near Suman Hospital Road, Pritm Nagar, Model Town",
            addressLocality: "Ludhiana",
            addressRegion: "Punjab",
            postalCode: "141002",
            addressCountry: "IN",
          },
        }),
      },
    ],
  }),
  component: Index,
});

const SERVICES = [
  {
    no: "01",
    hash: "ielts",
    title: "IELTS Preparation",
    text: "Preparation for Listening, Reading, Writing and Speaking, with practice that mirrors the test format.",
    img: ieltsImg,
    alt: "Student writing in an exam practice booklet at a desk",
  },
  {
    no: "02",
    hash: "pte",
    title: "PTE Preparation",
    text: "Get comfortable with the computer-based PTE format and its question types before test day.",
    img: pteImg,
    alt: "Student wearing a headset practising at a computer",
  },
  {
    no: "03",
    hash: "study-visa",
    title: "Study Visa Guidance",
    text: "Guidance through the steps of planning your studies overseas and preparing a study visa application.",
    img: visaImg,
    alt: "Student with luggage looking out at an airport runway at sunset",
  },
] as const;

const PILLARS = [
  {
    Icon: ClipboardList,
    title: "Structured preparation",
    text: "A clear plan gives every study session a purpose and makes progress easier to see.",
  },
  {
    Icon: Compass,
    title: "Personalised guidance",
    text: "Every student starts from a different place. Guidance works best when it begins with your goals.",
  },
  {
    Icon: HeartHandshake,
    title: "Student support",
    text: "Questions come up at every stage. We aim to be easy to reach, in person, by phone or on WhatsApp.",
  },
] as const;

const STEPS = [
  { title: "Send an enquiry", text: "Share your name, number and the course you are interested in." },
  { title: "Free consultation", text: "We talk through your goals, your timeline and where you are today." },
  { title: "Plan your next step", text: "Choose the preparation or guidance that suits your plans." },
] as const;

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ivory">
        <div
          aria-hidden="true"
          className="absolute -right-40 -top-40 size-[34rem] rounded-full bg-gold-soft/60 blur-3xl"
        />
        <div className="container-site relative grid gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:pb-24 lg:pt-20">
          <div>
            <p className="eyebrow animate-rise">IELTS · PTE · Study Visa Guidance</p>
            <h1
              className="animate-rise mt-6 text-[2.6rem] leading-[1.05] text-primary sm:text-6xl lg:text-[4.25rem]"
              style={{ animationDelay: "80ms" }}
            >
              Your Journey to{" "}
              <em className="relative whitespace-nowrap font-light text-gold-ink">
                Global Education
                <span aria-hidden="true" className="absolute inset-x-0 -bottom-1 h-px bg-gold" />
              </em>{" "}
              Starts Here.
            </h1>
            <p
              className="animate-rise mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
              style={{ animationDelay: "160ms" }}
            >
              {SITE.name} helps students in Ludhiana prepare for IELTS and PTE, and guides them
              through the steps of studying overseas — from the first conversation to the visa
              application.
            </p>
            <div
              className="animate-rise mt-9 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: "240ms" }}
            >
              <Button asChild variant="navy" size="xl">
                <Link to="/enquiry">
                  Book a Free Consultation <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outlineNavy" size="xl">
                <Link to="/services">Explore Our Courses</Link>
              </Button>
            </div>
            <p
              className="animate-rise mt-9 flex items-start gap-2 text-sm text-muted-foreground"
              style={{ animationDelay: "320ms" }}
            >
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold-ink" aria-hidden="true" />
              {SITE.locality}, Punjab
            </p>
          </div>

          <div className="animate-rise relative mx-auto w-full max-w-sm lg:max-w-none" style={{ animationDelay: "200ms" }}>
            <div aria-hidden="true" className="arch absolute inset-0 translate-x-4 translate-y-4 border border-gold" />
            <img
              src={heroImg}
              alt="A student holding notebooks in a bright university building"
              width={960}
              height={1200}
              fetchPriority="high"
              decoding="async"
              className="arch relative aspect-[4/5] w-full object-cover shadow-elegant"
            />
            <div className="absolute -left-3 bottom-10 rounded-2xl border border-border bg-background/95 px-5 py-4 shadow-soft backdrop-blur-sm sm:-left-8">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold-ink">We help with</p>
              <ul className="mt-2 space-y-1 font-display text-lg leading-tight text-primary">
                <li>IELTS</li>
                <li>PTE</li>
                <li>Study Visa</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container-site py-20 sm:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading eyebrow="Our services" title="Preparation and guidance, under one roof.">
              Three focused services for students planning to study abroad.
            </SectionHeading>
          </Reveal>
          <Link
            to="/services"
            className="link-underline inline-flex items-center gap-2 self-start pb-1 text-sm font-semibold text-primary md:self-end"
          >
            View all services <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {SERVICES.map((s, i) => (
            <li key={s.hash}>
              <Reveal delay={i * 120} className="h-full">
                <Link
                  to="/services"
                  hash={s.hash}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-500 hover:-translate-y-1.5 hover:border-gold hover:shadow-elegant"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={s.img}
                      alt={s.alt}
                      width={1200}
                      height={900}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 font-display text-sm text-primary backdrop-blur-sm">
                      {s.no}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="text-2xl text-primary">{s.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      Learn more
                      <ArrowUpRight
                        className="size-4 text-gold-ink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* About teaser */}
      <section className="bg-ivory">
        <div className="container-site grid gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal className="relative">
            <img
              src={aboutImg}
              alt="A teacher guiding three students through a workbook in a classroom"
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
              className="aspect-[3/2] w-full rounded-3xl object-cover shadow-elegant"
            />
            <div aria-hidden="true" className="absolute -bottom-4 -right-4 -z-0 hidden h-28 w-28 rounded-3xl border border-gold sm:block" />
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading eyebrow="About us" title="A study circle for students with global plans.">
              {SITE.name} is an English language training and overseas education consultancy in{" "}
              {SITE.locality}. Our work is focused on two things: helping students prepare for their
              English tests, and guiding them as they plan to study abroad.
            </SectionHeading>
            <Button asChild variant="outlineNavy" className="mt-8 h-11 rounded-full px-6">
              <Link to="/about">
                More about us <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-navy-texture text-primary-foreground">
        <div className="container-site py-20 sm:py-28">
          <Reveal>
            <SectionHeading light eyebrow="Why choose us" title="Good preparation is steady, personal and supported.">
              What we believe makes the difference when you are working towards a test and a move abroad.
            </SectionHeading>
          </Reveal>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-primary-foreground/10 bg-primary-foreground/10 md:grid-cols-3">
            {PILLARS.map(({ Icon, title, text }, i) => (
              <li key={title} className="bg-navy-deep">
                <Reveal delay={i * 120} className="h-full p-8 sm:p-10">
                  <Icon className="size-8 text-gold" strokeWidth={1.25} aria-hidden="true" />
                  <h3 className="mt-6 text-2xl">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-primary-foreground/70">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
          <Link
            to="/why-choose-us"
            className="link-underline mt-10 inline-flex items-center gap-2 pb-1 text-sm font-semibold text-gold"
          >
            Read more about our approach <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Steps */}
      <section className="container-site py-20 sm:py-28">
        <Reveal>
          <SectionHeading eyebrow="Getting started" title="Three simple steps to begin." />
        </Reveal>
        <ol className="mt-12 grid gap-10 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 120} className="border-t border-border pt-6">
                <span className="font-display text-5xl font-light text-gold">{i + 1}</span>
                <h3 className="mt-4 text-2xl text-primary">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="mt-12 text-sm text-muted-foreground">
          Prefer to visit? Find us at <span className="font-medium text-foreground">{FULL_ADDRESS}</span>.{" "}
          <Link to="/contact" className="font-semibold text-primary underline decoration-gold underline-offset-4">
            Get directions
          </Link>
        </p>
      </section>

      <CtaBand />
    </>
  );
}
