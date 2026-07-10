import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { newsItems } from "@/lib/data";

export const metadata: Metadata = {
  title: "News & Events",
  description:
    "Latest announcements, exam schedules, sports week, annual day, and parent-teacher meeting updates from Bright Future Public School & College.",
};

const tagStyles: Record<string, string> = {
  Announcement: "bg-navy-100 text-navy-700 dark:bg-navy-800 dark:text-navy-200",
  "Exam Schedule": "bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-300",
  Sports: "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300",
  "Annual Day": "bg-gold-50 text-gold-700 dark:bg-gold-900/20 dark:text-gold-300",
  PTM: "bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300",
};

export default function NewsEventsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Stay Connected"
        title="News & Events"
        description="Announcements, examination schedules, and upcoming events for parents and students."
        crumb="News & Events"
      />

      <section className="section-py bg-white dark:bg-navy-950">
        <div className="container-page mx-auto max-w-3xl">
          <ol className="relative space-y-10 border-l border-navy-100 pl-8 dark:border-navy-800">
            {newsItems.map((n, i) => (
              <Reveal key={n.title} delay={i * 70}>
                <li className="relative">
                  <span className="absolute -left-[2.55rem] flex h-5 w-5 items-center justify-center rounded-full border-2 border-gold-400 bg-white dark:bg-navy-950">
                    <span className="h-2 w-2 rounded-full bg-gold-400" />
                  </span>
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide ${
                      tagStyles[n.tag] ?? "bg-navy-100 text-navy-700"
                    }`}
                  >
                    {n.tag}
                  </span>
                  <p className="mt-3 text-xs font-medium text-navy-400">
                    {new Date(n.date).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                  <h2 className="mt-1.5 font-display text-xl font-semibold text-navy-900 dark:text-white">
                    {n.title}
                  </h2>
                  <p className="mt-2 leading-relaxed text-navy-600 dark:text-navy-300">
                    {n.excerpt}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
