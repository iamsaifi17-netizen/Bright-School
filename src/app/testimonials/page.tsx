import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { testimonials } from "@/lib/data";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Read what parents, students, and alumni say about Bright Future Public School & College, Haripur.",
};

function initials(name: string) {
  return name
    .replace(/^(Ms\.|Mr\.|Dr\.|Mrs\.)\s/, "")
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
}

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Community Voices"
        title="Testimonials"
        description="Real stories from parents, students, and alumni of Bright Future Public School & College."
        crumb="Testimonials"
      />

      <section className="section-py bg-white dark:bg-navy-950">
        <div className="container-page grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 80}>
              <div className="card-surface flex h-full flex-col p-7">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7 text-gold-400/70">
                  <path d="M9.6 7.2C6.5 8.9 5 11.3 5 14.4c0 2.4 1.6 4.1 3.7 4.1 1.9 0 3.3-1.4 3.3-3.3 0-1.8-1.2-3.1-2.9-3.2.4-1.9 1.9-3.6 3.7-4.4L9.6 7.2zm9 0c-3.1 1.7-4.6 4.1-4.6 7.2 0 2.4 1.6 4.1 3.7 4.1 1.9 0 3.3-1.4 3.3-3.3 0-1.8-1.2-3.1-2.9-3.2.4-1.9 1.9-3.6 3.7-4.4l-3.2-.4z" />
                </svg>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-navy-600 dark:text-navy-300">
                  {t.quote}
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-navy-50 pt-5 dark:border-navy-800">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 font-display text-sm font-semibold text-gold-400">
                    {initials(t.name)}
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-navy-900 dark:text-white">
                      {t.name}
                    </p>
                    <p className="text-xs text-gold-500">{t.role}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
