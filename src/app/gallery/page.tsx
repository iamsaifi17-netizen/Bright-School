import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse photos of school events, science labs, computer labs, sports, the annual function, and classrooms at Bright Future Public School & College.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Life at Bright Future"
        title="Campus Gallery"
        description="A glimpse into our classrooms, laboratories, sports fields, and celebrations."
        crumb="Gallery"
      />
      <section className="section-py bg-white dark:bg-navy-950">
        <div className="container-page">
          <Reveal>
            <GalleryGrid />
          </Reveal>
        </div>
      </section>
    </>
  );
}
