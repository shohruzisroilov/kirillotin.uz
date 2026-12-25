/** One frame for the pages and the footer. The header and the converter span the whole screen. */
export const CONTAINER = "mx-auto w-full max-w-[90rem] px-4 sm:px-6";

/** Main column and the side column that holds the next useful thing on every page. */
export const WITH_ASIDE = "grid gap-12 lg:gap-16 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start";

/**
 * The brand-blue top of every page. It continues the header; the page's main
 * thing (tool, list) is passed as children and sits over its edge. The converter
 * ("wide") fills the screen under it instead.
 */
export function PageBand({
  title,
  lead,
  top,
  wide = false,
  hideTitle = false,
  children,
}: {
  title: string;
  lead?: string;
  /** Small line above the title, e.g. a breadcrumb. */
  top?: React.ReactNode;
  wide?: boolean;
  /** Keeps the h1 for search engines and screen readers only. */
  hideTitle?: boolean;
  children?: React.ReactNode;
}) {
  if (wide) {
    return (
      <>
        <div className="on-blue bg-primary-600 text-white">
          <h1 className={hideTitle ? "sr-only" : "px-4 sm:px-6 pt-1 pb-4 text-[1.5rem] sm:text-[1.75rem] font-bold leading-[1.15] tracking-[-0.025em]"}>{title}</h1>
        </div>
        {/* What stands above and below the text on a computer: header, title, alphabets and the row of buttons. */}
        <div style={{ "--around-text": hideTitle ? "12rem" : "15.25rem" } as React.CSSProperties}>{children}</div>
      </>
    );
  }
  return (
    <>
      <div className={`on-blue bg-primary-600 text-white ${children ? "pb-40 sm:pb-52" : "pb-10 sm:pb-14"}`}>
        <div className={`${CONTAINER} min-w-0 pt-3 sm:pt-6`}>
          {top}
          <h1 className="max-w-4xl text-[1.6rem] sm:text-[2.5rem] font-bold leading-[1.1] tracking-[-0.025em]">{title}</h1>
          {lead && <p className="mt-2.5 max-w-3xl text-base sm:text-lg leading-relaxed text-white/90">{lead}</p>}
        </div>
      </div>
      {children && <div className={`${CONTAINER} min-w-0 -mt-[8.5rem] sm:-mt-[11.25rem]`}>{children}</div>}
    </>
  );
}
