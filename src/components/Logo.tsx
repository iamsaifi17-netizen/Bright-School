export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M32 3L58 14V29C58 45 47 56.5 32 61C17 56.5 6 45 6 29V14L32 3Z"
        className="fill-navy-800 dark:fill-navy-100"
      />
      <path
        d="M32 3L58 14V29C58 45 47 56.5 32 61C17 56.5 6 45 6 29V14L32 3Z"
        stroke="#C89B3C"
        strokeWidth="2"
      />
      <path
        d="M32 15L20 21V29C20 37.5 25.5 44.5 32 47C38.5 44.5 44 37.5 44 29V21L32 15Z"
        fill="none"
        stroke="#C89B3C"
        strokeWidth="1.5"
      />
      <path
        d="M24 27L30 32L40 22"
        stroke="#C89B3C"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-gold-400"
      />
    </svg>
  );
}

export function LogoLockup({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <LogoMark className="h-11 w-11 shrink-0" />
      <div className="leading-tight">
        <p
          className={`font-display text-base sm:text-lg font-semibold tracking-tight ${
            dark ? "text-white" : "text-navy-900 dark:text-white"
          }`}
        >
          Bright Future
        </p>
        <p className="text-[10px] sm:text-xs uppercase tracking-[0.15em] text-gold-500 dark:text-gold-300">
          Public School &amp; College
        </p>
      </div>
    </div>
  );
}
