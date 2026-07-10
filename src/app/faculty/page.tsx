import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { facultyMembers } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Faculty",
  description:
    "Meet the qualified, experienced faculty of Bright Future Public School & College, Haripur, across all academic sections.",
};

function avatarUrl(seed: string) {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(
    seed
  )}&background=0F2A4A&color=C89B3C&size=400&font-size=0.36&bold=true&length=2`;
}

export default function FacultyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Meet Our Team"
        title="Experienced, Dedicated Faculty"
        description="Our teachers are the heart of Bright Future — qualified professionals who invest personally in every student's growth."
        crumb="Faculty"
      />

      <section className="section-py bg-white dark:bg-navy-950">
        <div className="container-page grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {facultyMembers.map((t, i) => (
            <Reveal key={t.name} delay={(i % 4) * 70}>
              <div className="card-surface group h-full overflow-hidden">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={avatarUrl(t.name.replace(/^(Ms\.|Mr\.)\s/, ""))}
                    alt={`Portrait placeholder for ${t.name}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-base font-semibold text-navy-900 dark:text-white">
                    {t.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-gold-500">
                    {t.subject}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-navy-500 dark:text-navy-300">
                    {t.qualification}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
