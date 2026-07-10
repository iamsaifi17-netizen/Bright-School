import Link from "next/link";

export function PageHeader({
  eyebrow,
  title,
  description,
  crumb,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  crumb: string;
}) {
  return (
    <div className="relative overflow-hidden bg-navy-950">
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, #C89B3C 1.5px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />
      <div className="container-page relative py-16 md:py-20">
        <p className="eyebrow text-gold-300">{eyebrow}</p>
        <h1 className="mt-4 font-display text-3xl font-semibold text-white md:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-navy-200 md:text-base">
            {description}
          </p>
        )}
        <nav aria-label="Breadcrumb" className="mt-6 flex items-center gap-2 text-xs text-navy-300">
          <Link href="/" className="hover:text-gold-300">
            Home
          </Link>
          <span>/</span>
          <span className="text-gold-300">{crumb}</span>
        </nav>
      </div>
    </div>
  );
}
