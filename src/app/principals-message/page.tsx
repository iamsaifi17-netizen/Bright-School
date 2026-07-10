import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Principal's Message",
  description:
    "A message from the Principal of Bright Future Public School & College, Haripur, on our approach to education and character-building.",
};

export default function PrincipalMessagePage() {
  return (
    <>
      <PageHeader
        eyebrow="Leadership"
        title="Principal's Message"
        description="A personal note from the desk of our Principal."
        crumb="Principal's Message"
      />

      <section className="section-py bg-white dark:bg-navy-950">
        <div className="container-page grid gap-14 lg:grid-cols-[380px_1fr]">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md shadow-card-hover">
                <Image
                  src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=900&auto=format&fit=crop"
                  alt="Portrait of the Principal of Bright Future Public School & College"
                  fill
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="object-cover"
                />
              </div>
              <div className="mt-6 rounded-md border border-navy-100 bg-cream p-6 dark:border-navy-800 dark:bg-navy-900">
                <p className="font-display text-xl font-semibold text-navy-900 dark:text-white">
                  Ms. Ayesha Farooq
                </p>
                <p className="mt-1 text-sm text-gold-500">
                  Principal, Bright Future Public School &amp; College
                </p>
                <p className="mt-3 text-xs leading-relaxed text-navy-500 dark:text-navy-300">
                  M.Phil English Literature, University of Peshawar
                  <br />
                  18 years in secondary &amp; higher-secondary education
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <span className="eyebrow">From the Principal&apos;s Desk</span>
            <h2 className="section-title mt-4">
              Every Child Deserves to Be Known
            </h2>

            <div className="mt-6 space-y-5 leading-relaxed text-navy-600 dark:text-navy-200">
              <p>
                Assalam-o-Alaikum, and a warm welcome to every family
                considering Bright Future Public School &amp; College for
                their child&apos;s education.
              </p>
              <p>
                When I joined this school over a decade ago, I made a simple
                promise to myself: that no student here would ever feel like
                just a name on a register. That promise still shapes every
                decision we make — from how small we keep our class sizes, to
                how closely our teachers track each student&apos;s progress,
                to how seriously we take a parent&apos;s first phone call to
                our office.
              </p>
              <p>
                Education, in our view, is not only about board results —
                though we are proud of ours. It is about building the kind of
                character that allows a young person to walk into a
                university, a workplace, or a community and lead with
                confidence and integrity. That is why our teachers spend as
                much time on discipline, courtesy, and responsibility as they
                do on Physics and English grammar.
              </p>
              <p>
                We are also realistic about the world our students are
                entering. That is why we have invested in computer labs,
                science laboratories built to board-examination standard, and
                a faculty that stays current with modern teaching methods —
                without ever losing sight of the values that have always
                defined this institution.
              </p>
              <p>
                To our parents: thank you for trusting us with your
                children&apos;s formative years. To our prospective families:
                I invite you to visit our campus, meet our teachers, and see
                for yourself the environment we have built. Your child&apos;s
                bright future starts here.
              </p>
              <p className="font-display text-lg text-navy-900 dark:text-white">
                With warm regards,
                <br />
                Ms. Ayesha Farooq
                <br />
                <span className="text-sm font-normal text-gold-500">
                  Principal
                </span>
              </p>
            </div>

            <Link href="/admissions" className="btn-primary mt-9 inline-flex">
              Begin the Admission Process
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
