import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { StatCounter } from "@/components/StatCounter";
import {
  academicLevels,
  coreValues,
  newsItems,
  siteConfig,
  stats,
  testimonials,
} from "@/lib/data";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy-950">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1592280771190-3e2e4d571952?q=80&w=2400&auto=format&fit=crop"
            alt="Bright Future Public School & College main campus building"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/80 to-navy-950/30" />
        </div>

        <div className="container-page relative flex min-h-[640px] flex-col justify-center py-28 md:min-h-[720px]">
          <div className="max-w-2xl fade-up">
            <span className="eyebrow text-gold-300">
              Est. {siteConfig.established} &middot; {siteConfig.location}
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
              Nurturing Character.
              <br />
              <span className="text-gold-400">Building Futures.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-navy-100 md:text-lg">
              Bright Future Public School &amp; College is a trusted name in
              Haripur for co-educational instruction from Play Group through
              Intermediate — combining academic rigour with strong moral
              grounding.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link href="/admissions" className="btn-primary">
                Apply for Admission
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-4 w-4">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link href="/about" className="btn-outline">
                Discover Our Campus
              </Link>
            </div>
          </div>
        </div>

        {/* Stats bar overlapping hero bottom */}
        <div className="relative">
          <div className="container-page">
            <div className="grid grid-cols-2 gap-6 rounded-md bg-navy-800/90 px-6 py-10 shadow-card-hover ring-1 ring-white/10 backdrop-blur md:grid-cols-4 md:translate-y-12">
              {stats.map((s) => (
                <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ADMISSIONS BANNER */}
      <section className="bg-gold-400 pb-20 pt-24 md:pt-16">
        <div className="container-page">
          <div className="flex flex-col items-center justify-between gap-6 rounded-md border border-gold-600/20 bg-navy-900 px-6 py-8 text-center shadow-card-hover sm:flex-row sm:text-left md:px-10">
            <div className="flex items-center gap-4">
              <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-gold-400 text-gold-400 sm:flex">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7">
                  <path d="M12 3 2 8l10 5 10-5-10-5z" />
                  <path d="M6 10.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5" />
                </svg>
              </span>
              <div>
                <p className="font-display text-xl font-semibold text-white md:text-2xl">
                  Admissions Open — Academic Year 2026
                </p>
                <p className="mt-1 text-sm text-navy-200">
                  Play Group through Intermediate. Limited seats in Pre-Medical &amp; Pre-Engineering.
                </p>
              </div>
            </div>
            <Link href="/admissions" className="btn-primary shrink-0">
              Apply Now
            </Link>
          </div>
        </div>
      </section>

      {/* WELCOME */}
      <section className="section-py bg-white dark:bg-navy-950">
        <div className="container-page grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-md shadow-card-hover">
                <Image
                  src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1200&auto=format&fit=crop"
                  alt="Students engaged in a smart classroom session at Bright Future Public School & College"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-6 hidden max-w-[220px] rounded-md bg-navy-900 p-5 shadow-card-hover sm:block">
                <p className="font-display text-3xl font-bold text-gold-400">
                  24
                  <span className="text-lg">yrs</span>
                </p>
                <p className="mt-1 text-xs uppercase tracking-wide text-navy-200">
                  Of trusted education in Haripur
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <span className="eyebrow">Welcome to Bright Future</span>
            <h2 className="section-title mt-4">
              A school built on discipline, warmth, and academic ambition
            </h2>
            <p className="mt-5 text-navy-600 dark:text-navy-200 leading-relaxed">
              For over two decades, Bright Future Public School &amp; College
              has served the families of Haripur with a promise: every child
              deserves teachers who know their name, a curriculum that
              challenges them, and a campus where they feel safe to grow. From
              our Montessori-inspired Play Group to our Intermediate Science
              programs, our staff and facilities are built around that single
              promise.
            </p>
            <p className="mt-4 text-navy-600 dark:text-navy-200 leading-relaxed">
              We are proud to be one of the region&apos;s few institutions
              offering a complete academic journey under one roof — from a
              child&apos;s very first day of school to their final year before
              university.
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                "BISE Abbottabad affiliated",
                "Pre-Medical & Pre-Engineering",
                "Smart classrooms campus-wide",
                "GPS-tracked transport",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-navy-700 dark:text-navy-200">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-4 w-4 shrink-0 text-gold-500">
                    <path d="m5 12 5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/about" className="btn-outline-navy mt-8 inline-flex">
              Learn About Our School
            </Link>
          </Reveal>
        </div>
      </section>

      {/* CORE VALUES PREVIEW */}
      <section className="section-py bg-cream dark:bg-navy-900/40">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">What Guides Us</span>
            <h2 className="section-title mt-4">Our Core Values</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((v, i) => (
              <Reveal key={v.title} delay={i * 80}>
                <div className="card-surface h-full p-7">
                  <span className="font-display text-2xl font-semibold text-gold-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-navy-900 dark:text-white">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600 dark:text-navy-300">
                    {v.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ACADEMICS PREVIEW */}
      <section className="section-py bg-white dark:bg-navy-950">
        <div className="container-page">
          <div className="flex flex-col items-end justify-between gap-6 sm:flex-row">
            <Reveal>
              <span className="eyebrow">Academic Pathway</span>
              <h2 className="section-title mt-4">
                One Campus, Every Stage of Learning
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <Link href="/academics" className="btn-outline-navy shrink-0">
                View All Programs
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3 lg:grid-cols-5">
            {academicLevels.map((level, i) => (
              <Reveal key={level.name} delay={i * 70}>
                <div className="card-surface flex h-full flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-wide text-gold-500">
                    {level.ageGroup}
                  </span>
                  <h3 className="mt-2 font-display text-base font-semibold leading-snug text-navy-900 dark:text-white">
                    {level.name}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-navy-600 dark:text-navy-300">
                    {level.description.slice(0, 90)}…
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* NEWS PREVIEW */}
      <section className="section-py bg-cream dark:bg-navy-900/40">
        <div className="container-page">
          <div className="flex flex-col items-end justify-between gap-6 sm:flex-row">
            <Reveal>
              <span className="eyebrow">Stay Informed</span>
              <h2 className="section-title mt-4">Latest News &amp; Events</h2>
            </Reveal>
            <Reveal delay={100}>
              <Link href="/news-events" className="btn-outline-navy shrink-0">
                View All Updates
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {newsItems.slice(0, 3).map((n, i) => (
              <Reveal key={n.title} delay={i * 90}>
                <div className="card-surface flex h-full flex-col p-6">
                  <span className="w-fit rounded-full bg-gold-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-gold-600 dark:bg-gold-900/30 dark:text-gold-300">
                    {n.tag}
                  </span>
                  <p className="mt-4 text-xs text-navy-400">
                    {new Date(n.date).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-navy-900 dark:text-white">
                    {n.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-600 dark:text-navy-300">
                    {n.excerpt}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS PREVIEW */}
      <section className="section-py bg-navy-950">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center text-gold-300">
              Voices From Our Community
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold text-white md:text-4xl">
              What Parents &amp; Students Say
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.slice(0, 3).map((t, i) => (
              <Reveal key={t.name} delay={i * 90}>
                <div className="h-full rounded-md border border-navy-800 bg-navy-900 p-7">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8 text-gold-500/60">
                    <path d="M9.6 7.2C6.5 8.9 5 11.3 5 14.4c0 2.4 1.6 4.1 3.7 4.1 1.9 0 3.3-1.4 3.3-3.3 0-1.8-1.2-3.1-2.9-3.2.4-1.9 1.9-3.6 3.7-4.4L9.6 7.2zm9 0c-3.1 1.7-4.6 4.1-4.6 7.2 0 2.4 1.6 4.1 3.7 4.1 1.9 0 3.3-1.4 3.3-3.3 0-1.8-1.2-3.1-2.9-3.2.4-1.9 1.9-3.6 3.7-4.4l-3.2-.4z" />
                  </svg>
                  <p className="mt-4 text-sm leading-relaxed text-navy-200">
                    {t.quote}
                  </p>
                  <p className="mt-6 font-display text-sm font-semibold text-white">
                    {t.name}
                  </p>
                  <p className="text-xs text-gold-400">{t.role}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200} className="mt-12 text-center">
            <Link href="/testimonials" className="btn-outline">
              Read More Stories
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
