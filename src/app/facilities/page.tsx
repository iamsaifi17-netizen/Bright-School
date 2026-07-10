import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { facilities } from "@/lib/data";

export const metadata: Metadata = {
  title: "Facilities",
  description:
    "Explore campus facilities at Bright Future Public School & College: smart classrooms, science labs, computer lab, library, transport, security, and more.",
};

const icons: Record<string, JSX.Element> = {
  "Smart Classrooms": (
    <path d="M4 5h16v11H4zM8 20h8M12 16v4" strokeLinecap="round" strokeLinejoin="round" />
  ),
  "Computer Lab": (
    <path d="M9 4h11v11H14M4 8h6v9H4zM7 20h3M4.5 8V6a2 2 0 0 1 2-2H14" strokeLinecap="round" strokeLinejoin="round" />
  ),
  "Science Laboratories": (
    <path d="M10 3v6.5L4.5 19a1.5 1.5 0 0 0 1.3 2.3h12.4a1.5 1.5 0 0 0 1.3-2.3L14 9.5V3M8.5 3h7M7 15h10" strokeLinecap="round" strokeLinejoin="round" />
  ),
  "Library & Reading Room": (
    <path d="M4 19.5V5a2 2 0 0 1 2-2h4v18H6a2 2 0 0 1-2-1.5zM10 3h4v18h-4M20 19.5V5a2 2 0 0 0-2-2h-4v18h4a2 2 0 0 0 2-1.5z" strokeLinecap="round" strokeLinejoin="round" />
  ),
  "Transport Service": (
    <path d="M3 16V7a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1v9M3 16h16M3 16v2a1 1 0 0 0 1 1h1a2 2 0 1 0 4 0h6a2 2 0 1 0 4 0h1a1 1 0 0 0 1-1v-3l-2-4h-4" strokeLinecap="round" strokeLinejoin="round" />
  ),
  "CCTV Security": (
    <path d="M3 8h9l3-3h4v4l-3 3v6l-9 3V11L3 8z" strokeLinecap="round" strokeLinejoin="round" />
  ),
  Playground: (
    <path d="M12 3v18M4 8l16 8M20 8 4 16M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z" strokeLinecap="round" strokeLinejoin="round" />
  ),
  Mosque: (
    <path d="M3 21V11l4-3 5 4 5-4 4 3v10M9 21v-6h6v6M12 3v3" strokeLinecap="round" strokeLinejoin="round" />
  ),
  "Medical Room": (
    <path d="M12 8v8M8 12h8M4 4h16v16H4z" strokeLinecap="round" strokeLinejoin="round" />
  ),
};

export default function FacilitiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Campus"
        title="Facilities Built for Learning"
        description="A safe, well-equipped 12-kanal campus designed to support every stage of a student's education."
        crumb="Facilities"
      />

      <section className="section-py bg-white dark:bg-navy-950">
        <div className="container-page grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 80}>
              <div className="card-surface h-full p-7">
                <span className="seal">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-6 w-6">
                    {icons[f.title]}
                  </svg>
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-navy-900 dark:text-white">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600 dark:text-navy-300">
                  {f.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
