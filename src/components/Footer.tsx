import Link from "next/link";
import { navLinks, siteConfig } from "@/lib/data";
import { LogoMark } from "./Logo";

const socials = [
  {
    label: "Facebook",
    href: siteConfig.facebook,
    icon: (
      <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z" />
    ),
  },
  {
    label: "Instagram",
    href: siteConfig.instagram,
    icon: (
      <path d="M12 2c2.7 0 3 0 4.1.06 1.1.05 1.8.22 2.5.47.7.27 1.2.6 1.8 1.16.5.55.9 1.1 1.15 1.8.25.7.42 1.4.47 2.5.06 1.1.06 1.4.06 4.1s0 3-.06 4.1c-.05 1.1-.22 1.8-.47 2.5-.27.7-.6 1.2-1.16 1.8-.55.5-1.1.9-1.8 1.15-.7.25-1.4.42-2.5.47-1.1.06-1.4.06-4.1.06s-3 0-4.1-.06c-1.1-.05-1.8-.22-2.5-.47-.7-.27-1.2-.6-1.8-1.16-.5-.55-.9-1.1-1.15-1.8-.25-.7-.42-1.4-.47-2.5C2 15 2 14.7 2 12s0-3 .06-4.1c.05-1.1.22-1.8.47-2.5.27-.7.6-1.2 1.16-1.8.55-.5 1.1-.9 1.8-1.15.7-.25 1.4-.42 2.5-.47C9 2 9.3 2 12 2zm0 1.8c-2.6 0-2.9 0-4 .06-.9.04-1.4.18-1.7.3-.44.17-.75.37-1.08.7-.33.33-.53.64-.7 1.08-.12.3-.26.8-.3 1.7-.06 1.1-.06 1.4-.06 4s0 2.9.06 4c.04.9.18 1.4.3 1.7.17.44.37.75.7 1.08.33.33.64.53 1.08.7.3.12.8.26 1.7.3 1.1.06 1.4.06 4 .06s2.9 0 4-.06c.9-.04 1.4-.18 1.7-.3.44-.17.75-.37 1.08-.7.33-.33.53-.64.7-1.08.12-.3.26-.8.3-1.7.06-1.1.06-1.4.06-4s0-2.9-.06-4c-.04-.9-.18-1.4-.3-1.7-.17-.44-.37-.75-.7-1.08-.33-.33-.64-.53-1.08-.7-.3-.12-.8-.26-1.7-.3-1.1-.06-1.4-.06-4-.06zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4zm5.2-2.9a1.17 1.17 0 1 1 0 2.34 1.17 1.17 0 0 1 0-2.34z" />
    ),
  },
  {
    label: "YouTube",
    href: siteConfig.youtube,
    icon: (
      <path d="M23 12s0-3.4-.44-5a3 3 0 0 0-2.1-2.1C18.9 4.4 12 4.4 12 4.4s-6.9 0-8.46.5A3 3 0 0 0 1.44 7C1 8.6 1 12 1 12s0 3.4.44 5a3 3 0 0 0 2.1 2.1c1.56.5 8.46.5 8.46.5s6.9 0 8.46-.5a3 3 0 0 0 2.1-2.1c.44-1.6.44-5 .44-5zM9.8 15.5v-7l6 3.5-6 3.5z" />
    ),
  },
  {
    label: "LinkedIn",
    href: siteConfig.linkedin,
    icon: (
      <path d="M6.94 5a2 2 0 1 1-4-.02 2 2 0 0 1 4 .02zM3.2 8.75h3.5V21H3.2V8.75zm6.2 0h3.35v1.68h.05c.47-.88 1.6-1.8 3.3-1.8 3.53 0 4.18 2.32 4.18 5.34V21H16.9v-5.42c0-1.3-.02-2.96-1.8-2.96-1.82 0-2.1 1.4-2.1 2.86V21H9.4V8.75z" />
    ),
  },
];

export function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-200">
      <div className="container-page grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <LogoMark className="h-11 w-11" />
            <div>
              <p className="font-display text-lg font-semibold text-white">
                Bright Future
              </p>
              <p className="text-xs uppercase tracking-[0.15em] text-gold-300">
                Public School &amp; College
              </p>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-navy-300">
            Providing quality education rooted in strong values in Haripur,
            Khyber Pakhtunkhwa since {siteConfig.established}.
          </p>
          <div className="mt-5 flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-navy-700 text-navy-300 transition-colors hover:border-gold-400 hover:text-gold-400"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                  {s.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-base font-semibold text-white">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.slice(0, 7).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-gold-300">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base font-semibold text-white">
            More
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.slice(7).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-gold-300">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/admissions" className="transition-colors hover:text-gold-300">
                Apply Now
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base font-semibold text-white">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>{siteConfig.address}</li>
            <li>
              <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="hover:text-gold-300">
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-gold-300">
                {siteConfig.email}
              </a>
            </li>
            <li>{siteConfig.officeHours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-800">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-navy-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Bright Future Public School &amp;
            College. All rights reserved.
          </p>
          <p>Designed &amp; Developed by Muhammad Saifullah</p>
        </div>
      </div>
    </footer>
  );
}
