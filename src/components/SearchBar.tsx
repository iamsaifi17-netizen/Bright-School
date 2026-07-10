"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { navLinks } from "@/lib/data";

const searchIndex = [
  ...navLinks.map((n) => ({ label: n.label, href: n.href, group: "Pages" })),
  { label: "Admission Process", href: "/admissions#process", group: "Admissions" },
  { label: "Required Documents", href: "/admissions#documents", group: "Admissions" },
  { label: "Fee Structure", href: "/admissions#fees", group: "Admissions" },
  { label: "Play Group & Montessori", href: "/academics", group: "Academics" },
  { label: "Primary School", href: "/academics", group: "Academics" },
  { label: "Middle School", href: "/academics", group: "Academics" },
  { label: "Secondary (Matric)", href: "/academics", group: "Academics" },
  { label: "Higher Secondary (Intermediate)", href: "/academics", group: "Academics" },
  { label: "Science Labs", href: "/facilities", group: "Facilities" },
  { label: "Computer Lab", href: "/facilities", group: "Facilities" },
  { label: "Transport Service", href: "/facilities", group: "Facilities" },
  { label: "School Gallery", href: "/gallery", group: "Gallery" },
  { label: "Exam Schedule", href: "/news-events", group: "News" },
  { label: "Sports Week", href: "/news-events", group: "News" },
  { label: "Parent-Teacher Meeting", href: "/news-events", group: "News" },
  { label: "Contact & Map", href: "/contact", group: "Contact" },
];

export function SearchBar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return searchIndex.filter((item) => item.label.toLowerCase().includes(q)).slice(0, 8);
  }, [query]);

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Search the website"
        onClick={() => {
          setOpen((o) => !o);
          setTimeout(() => inputRef.current?.focus(), 50);
        }}
        className="flex h-10 w-10 items-center justify-center rounded-full text-navy-700 transition-colors hover:bg-navy-50 dark:text-cream dark:hover:bg-navy-800"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="h-5 w-5"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-40 bg-navy-950/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 z-50 mt-3 w-[90vw] max-w-sm rounded-md border border-navy-100 bg-white p-4 shadow-card-hover dark:border-navy-800 dark:bg-navy-900">
            <label htmlFor="site-search" className="sr-only">
              Search the school website
            </label>
            <input
              ref={inputRef}
              id="site-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search admissions, academics, facilities…"
              className="w-full rounded-sm border border-navy-200 bg-cream px-4 py-2.5 text-sm text-ink outline-none placeholder:text-navy-400 focus:border-gold-400 dark:border-navy-700 dark:bg-navy-800 dark:text-cream"
            />
            {results.length > 0 && (
              <ul className="mt-3 max-h-72 space-y-1 overflow-y-auto">
                {results.map((r) => (
                  <li key={r.label + r.href}>
                    <Link
                      href={r.href}
                      onClick={() => {
                        setOpen(false);
                        setQuery("");
                      }}
                      className="flex items-center justify-between rounded-sm px-3 py-2 text-sm text-navy-800 hover:bg-cream dark:text-cream dark:hover:bg-navy-800"
                    >
                      <span>{r.label}</span>
                      <span className="text-xs text-navy-400">{r.group}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {query && results.length === 0 && (
              <p className="mt-3 px-1 text-sm text-navy-400">
                No results for “{query}”. Try “admissions” or “faculty”.
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
