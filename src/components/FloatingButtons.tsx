"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/data";

export function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-3">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`flex h-11 w-11 items-center justify-center rounded-full bg-navy-800 text-white shadow-card-hover transition-all duration-300 hover:bg-navy-700 dark:bg-navy-700 dark:hover:bg-navy-600 ${
          showTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-5 w-5">
          <path d="m5 12 7-7 7 7M12 19V5.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <a
        href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
          "Assalam-o-Alaikum, I would like to inquire about admissions at Bright Future Public School & College."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-card-hover transition-transform duration-300 hover:scale-105"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="currentColor" className="h-7 w-7">
          <path d="M16.02 2.67c-7.36 0-13.33 5.97-13.33 13.33 0 2.35.62 4.65 1.79 6.67L2.67 29.33l6.83-1.79a13.28 13.28 0 0 0 6.52 1.72h.01c7.36 0 13.33-5.97 13.33-13.33S23.38 2.67 16.02 2.67zm0 24.4h-.01a11.1 11.1 0 0 1-5.65-1.55l-.4-.24-4.05 1.06 1.08-3.95-.26-.4a11.05 11.05 0 0 1-1.7-5.9c0-6.13 4.99-11.12 11.13-11.12 2.97 0 5.76 1.16 7.86 3.26a11.05 11.05 0 0 1 3.26 7.87c0 6.14-4.99 11.13-11.13 11.13h.01zm6.1-8.34c-.33-.17-1.97-.97-2.28-1.08-.31-.11-.53-.17-.75.17-.22.33-.86 1.08-1.06 1.3-.19.22-.39.25-.72.08-.33-.17-1.4-.51-2.66-1.63-.98-.87-1.65-1.95-1.84-2.28-.19-.33-.02-.51.15-.68.15-.15.33-.39.5-.58.16-.2.22-.33.33-.55.11-.22.06-.41-.03-.58-.08-.17-.75-1.8-1.02-2.46-.27-.65-.55-.56-.75-.57h-.64c-.22 0-.58.08-.88.41-.3.33-1.15 1.13-1.15 2.75s1.18 3.19 1.34 3.41c.17.22 2.32 3.54 5.62 4.96.79.34 1.4.54 1.88.7.79.25 1.51.21 2.08.13.63-.09 1.97-.8 2.25-1.58.28-.77.28-1.43.19-1.58-.08-.14-.3-.22-.63-.39z" />
        </svg>
      </a>
    </div>
  );
}
