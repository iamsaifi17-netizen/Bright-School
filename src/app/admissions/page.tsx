import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { InquiryForm } from "@/components/InquiryForm";
import {
  admissionSteps,
  feeStructure,
  requiredDocuments,
  siteConfig,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Admissions 2026",
  description:
    "Admissions open for 2026 at Bright Future Public School & College, Haripur. View the admission process, eligibility criteria, required documents, and sample fee structure.",
};

export default function AdmissionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Admissions Open — 2026"
        title="Join the Bright Future Family"
        description="Everything you need to know about applying for Play Group through Intermediate."
        crumb="Admissions"
      />

      {/* PROCESS */}
      <section id="process" className="section-py scroll-mt-24 bg-white dark:bg-navy-950">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">How It Works</span>
            <h2 className="section-title mt-4">Admission Process</h2>
          </Reveal>

          <div className="relative mt-14 grid gap-8 md:grid-cols-5">
            <div className="absolute left-0 right-0 top-7 hidden h-px bg-navy-100 dark:bg-navy-800 md:block" />
            {admissionSteps.map((s, i) => (
              <Reveal key={s.step} delay={i * 80} className="relative text-center">
                <div className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy-900 font-display text-lg font-semibold text-gold-400 ring-4 ring-cream dark:ring-navy-950">
                  {s.step}
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-navy-900 dark:text-white">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600 dark:text-navy-300">
                  {s.desc}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ELIGIBILITY */}
      <section className="section-py bg-cream dark:bg-navy-900/40">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="card-surface h-full p-8">
              <span className="eyebrow">Eligibility Criteria</span>
              <h3 className="mt-4 font-display text-2xl font-semibold text-navy-900 dark:text-white">
                Who Can Apply
              </h3>
              <ul className="mt-5 space-y-4 text-sm leading-relaxed text-navy-600 dark:text-navy-300">
                <li className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                  Play Group: children must turn 3 years old by 31st August of the intake year.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                  Grade 1 admission requires the child to be at least 5 years old, with basic reading readiness assessed informally.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                  Grade 2 and above: a passing report card from a recognised institution and a short subject assessment.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                  Grade 9 admission requires a minimum of 60% marks in the Grade 8 annual examination.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                  Grade 11 (Intermediate) admission requires a minimum of 60% marks in Matriculation, with Science-group seats subject to merit.
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100} id="documents">
            <div className="card-surface h-full p-8">
              <span className="eyebrow">Paperwork</span>
              <h3 className="mt-4 font-display text-2xl font-semibold text-navy-900 dark:text-white">
                Required Documents
              </h3>
              <ul className="mt-5 space-y-4 text-sm leading-relaxed text-navy-600 dark:text-navy-300">
                {requiredDocuments.map((doc) => (
                  <li key={doc} className="flex gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="mt-0.5 h-4 w-4 shrink-0 text-gold-500">
                      <path d="M9 12h6M9 16h6M9 8h2M6 3h9l3 3v15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {doc}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FEES */}
      <section id="fees" className="section-py scroll-mt-24 bg-white dark:bg-navy-950">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Investing in Education</span>
            <h2 className="section-title mt-4">Sample Fee Structure</h2>
            <p className="mt-4 text-sm text-navy-500 dark:text-navy-300">
              Figures below are indicative sample rates for demonstration
              purposes and are reviewed annually by the school administration.
            </p>
          </Reveal>

          <Reveal delay={100} className="mt-12 overflow-x-auto rounded-md border border-navy-100 shadow-card dark:border-navy-800">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-navy-900 text-white">
                  <th className="px-6 py-4 font-display font-semibold">Academic Level</th>
                  <th className="px-6 py-4 font-display font-semibold">Admission Fee (One-time)</th>
                  <th className="px-6 py-4 font-display font-semibold">Monthly Tuition</th>
                </tr>
              </thead>
              <tbody>
                {feeStructure.map((row, i) => (
                  <tr
                    key={row.level}
                    className={
                      i % 2 === 0
                        ? "bg-white dark:bg-navy-950"
                        : "bg-cream dark:bg-navy-900/40"
                    }
                  >
                    <td className="px-6 py-4 font-medium text-navy-900 dark:text-white">
                      {row.level}
                    </td>
                    <td className="px-6 py-4 text-navy-600 dark:text-navy-300">
                      {row.admission}
                    </td>
                    <td className="px-6 py-4 text-navy-600 dark:text-navy-300">
                      {row.monthly}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <Reveal delay={150}>
            <p className="mt-4 text-xs text-navy-400">
              A one-time refundable security deposit and annual examination
              fee apply separately. Sibling and merit-based discounts are
              available — please contact the admissions office for details.
            </p>
          </Reveal>
        </div>
      </section>

      {/* APPLY FORM */}
      <section id="apply" className="section-py scroll-mt-24 bg-cream dark:bg-navy-900/40">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <span className="eyebrow">Apply Now</span>
            <h2 className="section-title mt-4">Start Your Application</h2>
            <p className="mt-4 leading-relaxed text-navy-600 dark:text-navy-300">
              Submit an admission inquiry below and our office will contact
              you to confirm seat availability and schedule an assessment.
              For urgent queries, call us directly.
            </p>
            <div className="mt-6 space-y-3 text-sm text-navy-700 dark:text-navy-200">
              <p className="flex items-center gap-2.5">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-gold-500">
                  <path d="M6.6 10.8c1.5 2.9 3.7 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.9 21 3 13.1 3 3c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8z" />
                </svg>
                {siteConfig.phone}
              </p>
              <p className="flex items-center gap-2.5">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-gold-500">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                {siteConfig.admissionsEmail}
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="card-surface p-6 md:p-8">
              <InquiryForm variant="admission" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
