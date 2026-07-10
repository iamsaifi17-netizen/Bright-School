import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { coreValues, siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn the history, mission, vision, and core values of Bright Future Public School & College, Haripur — a trusted institution since 2001.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Our School"
        title="A Legacy of Learning in Haripur"
        description="Two decades of academic excellence, moral grounding, and community trust."
        crumb="About Us"
      />

      {/* HISTORY */}
      <section className="section-py bg-white dark:bg-navy-950">
        <div className="container-page grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Our Story</span>
            <h2 className="section-title mt-4">School History</h2>
            <p className="mt-5 leading-relaxed text-navy-600 dark:text-navy-200">
              Bright Future Public School &amp; College was founded in{" "}
              {siteConfig.established} by a group of Haripur educators who
              believed the city deserved a school that combined the discipline
              of traditional Pakistani education with modern teaching
              methods. What began as a single-storey primary block with three
              classrooms and 40 students has grown into a 12-kanal campus
              serving nearly 1,850 students from Play Group through
              Intermediate.
            </p>
            <p className="mt-4 leading-relaxed text-navy-600 dark:text-navy-200">
              In 2009, the school became formally affiliated with the Board
              of Intermediate &amp; Secondary Education (BISE) Abbottabad,
              allowing it to offer Matriculation and Intermediate programs.
              Since then, the institution has expanded its science
              laboratories, introduced a dedicated computer lab, and built a
              purpose-designed library — all while keeping class sizes small
              enough for teachers to know every student by name.
            </p>
            <p className="mt-4 leading-relaxed text-navy-600 dark:text-navy-200">
              Today, Bright Future is recognised across Haripur District as
              one of the region&apos;s most consistent performers in board
              examinations, with alumni now studying medicine, engineering,
              and business administration across Pakistan.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-md shadow-card">
                <Image
                  src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=900&auto=format&fit=crop"
                  alt="Prize distribution ceremony at Bright Future Public School & College"
                  fill
                  sizes="(max-width: 1024px) 50vw, 300px"
                  className="object-cover"
                />
              </div>
              <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-md shadow-card">
                <Image
                  src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=900&auto=format&fit=crop"
                  alt="Campus building exterior"
                  fill
                  sizes="(max-width: 1024px) 50vw, 300px"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="section-py bg-cream dark:bg-navy-900/40">
        <div className="container-page grid gap-8 md:grid-cols-2">
          <Reveal>
            <div className="card-surface h-full p-8 md:p-10">
              <span className="seal">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
                  <path d="M12 2 3 7v6c0 5 4 9 9 9s9-4 9-9V7l-9-5z" />
                </svg>
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold text-navy-900 dark:text-white">
                Our Mission
              </h3>
              <div className="divider-gold mt-3" />
              <p className="mt-4 leading-relaxed text-navy-600 dark:text-navy-200">
                To provide an affordable, high-quality education that develops
                confident, disciplined, and morally grounded individuals —
                equipped with the academic foundation and character needed to
                succeed at university and in life, while remaining rooted in
                Pakistani values and Islamic principles.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="card-surface h-full p-8 md:p-10">
              <span className="seal">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
                </svg>
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold text-navy-900 dark:text-white">
                Our Vision
              </h3>
              <div className="divider-gold mt-3" />
              <p className="mt-4 leading-relaxed text-navy-600 dark:text-navy-200">
                To be recognised as the leading educational institution in
                Haripur District — a school that families trust to prepare
                their children not only for examinations, but for
                responsible citizenship, leadership, and lifelong learning in
                an increasingly global world.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="section-py bg-white dark:bg-navy-950">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">What We Stand For</span>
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
    </>
  );
}
