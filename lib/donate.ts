/** Where the card is seen: the dialog (and what opened it) or its own page. Sent to analytics. */
export type DonateSource = "header" | "prompt" | "page";

/** What the visitor has just done. */
export type DoneKind = "copy" | "download";

const COOLDOWN_MS = 5 * 24 * 60 * 60 * 1000;
const COPIES_BEFORE_ASKING = 3;

/**
 * A ready file is worth asking after at once. A copied text only from the third
 * one: a first-time visitor has not yet seen that the site is useful.
 */
export function shouldAskForSupport(kind: DoneKind, copies: number, lastAsked: number, now: number): boolean {
  if (now - lastAsked < COOLDOWN_MS) return false;
  return kind === "download" || copies >= COPIES_BEFORE_ASKING;
}
