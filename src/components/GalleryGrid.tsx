"use client";

import { useState } from "react";
import Image from "next/image";
import { galleryCategories, galleryImages } from "@/lib/data";

export function GalleryGrid() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered =
    active === "All"
      ? galleryImages
      : galleryImages.filter((g) => g.category === active);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2.5">
        {galleryCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wide transition-colors ${
              active === cat
                ? "border-gold-400 bg-gold-400 text-navy-900"
                : "border-navy-200 text-navy-600 hover:border-gold-400 hover:text-gold-500 dark:border-navy-700 dark:text-navy-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5">
        {filtered.map((img) => {
          const idx = galleryImages.indexOf(img);
          return (
            <button
              key={img.src + img.title}
              type="button"
              onClick={() => setLightbox(idx)}
              className="group relative aspect-[4/3] overflow-hidden rounded-md shadow-card"
            >
              <Image
                src={img.src}
                alt={img.title}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 380px"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-[10px] font-semibold uppercase tracking-wide text-gold-300">
                  {img.category}
                </span>
                <span className="text-sm font-medium text-white">
                  {img.title}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/90 p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            aria-label="Close preview"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            onClick={() => setLightbox(null)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </button>
          <div
            className="relative aspect-[4/3] w-full max-w-3xl overflow-hidden rounded-md"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={galleryImages[lightbox].src}
              alt={galleryImages[lightbox].title}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-navy-950/80 p-4">
              <p className="text-sm font-medium text-white">
                {galleryImages[lightbox].title}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
