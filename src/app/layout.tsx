import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  metadataBase: new URL("https://brightfuturehpr.edu.pk"),
  title: {
    default: `${siteConfig.name} | ${siteConfig.location}`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Bright Future Public School & College is a leading co-educational institution in Haripur, KPK, offering Play Group through Intermediate (Pre-Medical, Pre-Engineering & ICS) with modern facilities and experienced faculty. Admissions open for 2026.",
  keywords: [
    "Bright Future Public School Haripur",
    "best school in Haripur",
    "college in Haripur KPK",
    "admissions Haripur school 2026",
    "O Level A Level Haripur",
    "Pre-Medical Pre-Engineering Haripur",
  ],
  authors: [{ name: "Muhammad Saifullah" }],
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.location}`,
    description:
      "A premier institution in Haripur, KPK nurturing character and academic excellence from Play Group to Intermediate. Admissions open for 2026.",
    url: "https://brightfuturehpr.edu.pk",
    siteName: siteConfig.name,
    locale: "en_PK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.location}`,
    description:
      "A premier institution in Haripur, KPK nurturing character and academic excellence from Play Group to Intermediate.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "School",
    name: siteConfig.name,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address,
      addressLocality: "Haripur",
      addressRegion: "Khyber Pakhtunkhwa",
      addressCountry: "PK",
    },
    telephone: siteConfig.phone,
    email: siteConfig.email,
    foundingDate: String(siteConfig.established),
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var t = localStorage.getItem('bfpsc-theme');
                var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                if (t === 'dark' || (!t && prefersDark)) {
                  document.documentElement.classList.add('dark');
                }
              } catch (e) {}
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-gold-400 focus:px-4 focus:py-2 focus:text-navy-900"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <FloatingButtons />
        </ThemeProvider>
      </body>
    </html>
  );
}
