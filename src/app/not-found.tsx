import Link from "next/link";
import { LogoMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <LogoMark className="h-16 w-16" />
      <p className="mt-6 font-display text-6xl font-bold text-navy-900 dark:text-white">
        404
      </p>
      <h1 className="mt-3 font-display text-2xl font-semibold text-navy-900 dark:text-white">
        This page couldn&apos;t be found
      </h1>
      <p className="mt-3 max-w-md text-navy-600 dark:text-navy-300">
        The page you&apos;re looking for may have been moved or no longer
        exists. Let&apos;s get you back on track.
      </p>
      <Link href="/" className="btn-primary mt-8">
        Return Home
      </Link>
    </div>
  );
}
