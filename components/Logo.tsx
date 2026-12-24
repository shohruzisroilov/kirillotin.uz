import { LOGO_ARROW_BOTTOM, LOGO_ARROW_TOP, LOGO_LETTERS, LOGO_VIEWBOX } from "@/lib/logo";

/** The KL mark in the current text colour. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={LOGO_VIEWBOX} fill="currentColor" aria-hidden className={className}>
      <path d={LOGO_ARROW_TOP + LOGO_LETTERS + LOGO_ARROW_BOTTOM} />
    </svg>
  );
}

/** Mark and name together, as in the brand picture. */
export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const lg = size === "lg";
  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5 text-white">
      <LogoMark className={lg ? "h-11 w-11 flex-shrink-0" : "h-8 w-8 min-[360px]:h-9 min-[360px]:w-9 sm:h-11 sm:w-11 flex-shrink-0"} />
      <span className={`font-wordmark font-extrabold tracking-[-0.025em] whitespace-nowrap ${lg ? "text-2xl" : "text-base min-[360px]:text-xl sm:text-[1.55rem]"}`}>
        KirilLotin.uz
      </span>
    </span>
  );
}
