import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { academicLevels } from "@/lib/data";

export const metadata: Metadata = {
  title: "Academics",
  description:
    "Explore academic programs at Bright Future Public School & College: Play Group, Primary, Middle, Secondary, and Higher Secondary levels in Haripur, KPK.",
};

export default function AcademicsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Academic Programs"
        title="A Complete Academic Journey"
        description="From a child's first day of school to university preparation — one campus, five stages of growth."
        crumb="Academics"
      />

      <section className="section-py bg-white dark:bg-navy-950">
        <div className="container-page space-y-10">
          {academicLevels.map((level, i) => (
            <Reveal key={level.name} delay={i * 60}>
              <div className="grid gap-8 rounded-md border border-navy-100 bg-cream p-8 dark:border-navy-800 dark:bg-navy-900/40 md:grid-cols-[220px_1fr] md:p-10">
                <div>
                  <span className="font-display text-4xl font-bold text-navy-100 dark:text-navy-800">
                    0{i + 1}
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-navy-900 dark:text-white">
                    {level.name}
                  </h2>
                  <span className="mt-2 inline-block rounded-full bg-gold-400 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-navy-900">
                    {level.ageGroup}
                  </span>
                </div>
                <div>
                  <p className="leading-relaxed text-navy-600 dark:text-navy-300">
                    {level.description}
                  </p>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {level.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-navy-700 dark:text-navy-200">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="mt-0.5 h-4 w-4 shrink-0 text-gold-500">
                          <path d="m5 12 5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
