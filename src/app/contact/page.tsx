import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { InquiryForm } from "@/components/InquiryForm";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Bright Future Public School & College, Haripur — phone, email, office hours, and campus location.",
};

const contactCards = [
  {
    title: "Call Us",
    lines: [siteConfig.phone, siteConfig.phoneAlt],
    href: `tel:${siteConfig.phone.replace(/\s/g, "")}`,
    icon: (
      <path d="M6.6 10.8c1.5 2.9 3.7 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.9 21 3 13.1 3 3c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8z" />
    ),
  },
  {
    title: "Email Us",
    lines: [siteConfig.email, siteConfig.admissionsEmail],
    href: `mailto:${siteConfig.email}`,
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    strokeIcon: true,
  },
  {
    title: "Visit Us",
    lines: [siteConfig.address],
    href: "#map",
    icon: (
      <>
        <path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 1 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    strokeIcon: true,
  },
  {
    title: "Office Hours",
    lines: [siteConfig.officeHours],
    href: null,
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </>
    ),
    strokeIcon: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact Bright Future"
        description="Our admissions and administration offices are ready to answer your questions."
        crumb="Contact"
      />

      <section className="section-py bg-white dark:bg-navy-950">
        <div className="container-page grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map((c, i) => (
            <Reveal key={c.title} delay={i * 70}>
              <div className="card-surface h-full p-6 text-center">
                <span className="seal mx-auto">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill={c.strokeIcon ? "none" : "currentColor"}
                    stroke="currentColor"
                    strokeWidth={c.strokeIcon ? 1.8 : 0}
                    className="h-6 w-6"
                  >
                    {c.icon}
                  </svg>
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-navy-900 dark:text-white">
                  {c.title}
                </h3>
                <div className="mt-2 space-y-1 text-sm text-navy-600 dark:text-navy-300">
                  {c.lines.map((line) =>
                    c.href ? (
                      <a
                        key={line}
                        href={c.href}
                        className="block hover:text-gold-500"
                      >
                        {line}
                      </a>
                    ) : (
                      <p key={line}>{line}</p>
                    )
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-py bg-cream dark:bg-navy-900/40">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Send a Message</span>
            <h2 className="section-title mt-4">We&apos;d Love to Hear From You</h2>
            <p className="mt-4 leading-relaxed text-navy-600 dark:text-navy-300">
              Whether you have a question about admissions, academics, or a
              campus visit, fill out the form and our office will respond
              within one working day.
            </p>
            <div className="card-surface mt-8 p-6 md:p-8">
              <InquiryForm variant="contact" />
            </div>
          </Reveal>

          <Reveal delay={120} id="map">
            <span className="eyebrow">Find Us</span>
            <h2 className="section-title mt-4">Our Campus Location</h2>
            <div className="mt-6 overflow-hidden rounded-md border border-navy-100 shadow-card dark:border-navy-800">
              <iframe
                title="Bright Future Public School & College campus map location in Haripur"
                src="https://maps.google.com/maps?q=Haripur%2C%20Khyber%20Pakhtunkhwa%2C%20Pakistan&t=&z=13&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="420"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center gap-2.5 rounded-sm bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.01]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="currentColor" className="h-5 w-5">
                <path d="M16.02 2.67c-7.36 0-13.33 5.97-13.33 13.33 0 2.35.62 4.65 1.79 6.67L2.67 29.33l6.83-1.79a13.28 13.28 0 0 0 6.52 1.72h.01c7.36 0 13.33-5.97 13.33-13.33S23.38 2.67 16.02 2.67zm0 24.4h-.01a11.1 11.1 0 0 1-5.65-1.55l-.4-.24-4.05 1.06 1.08-3.95-.26-.4a11.05 11.05 0 0 1-1.7-5.9c0-6.13 4.99-11.12 11.13-11.12 2.97 0 5.76 1.16 7.86 3.26a11.05 11.05 0 0 1 3.26 7.87c0 6.14-4.99 11.13-11.13 11.13h.01z" />
              </svg>
              Chat With Us on WhatsApp
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
