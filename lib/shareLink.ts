import type { Script } from "@/lib/converter";

/**
 * A link that carries the text itself, after the "#". Browsers never send that
 * part to a server, so sharing needs no storage of ours.
 */
export interface SharedText {
  text: string;
  from: Script;
  to: Script;
}

const PARAM = "#matn=";
/** Longer links do not fit in one Telegram message. */
const MAX_LINK = 4000;
/** A made-up link must not be able to unpack into something huge. */
const MAX_BYTES = 1_000_000;
const SCRIPTS: Script[] = ["cyrillic", "latin-old", "latin-new"];

declare global {
  interface Window {
    __sharedText?: string;
  }
}

/** Fired when a link is opened in a tab that already shows the site. */
export const SHARED_TEXT_EVENT = "shared-text";

/**
 * Runs in <head>, before any analytics: takes the text out of the address, so
 * it is never recorded as part of a page address.
 */
export const TAKE_SHARED_TEXT_SCRIPT = `(function(){function take(){var h=location.hash;if(h.indexOf(${JSON.stringify(
  PARAM
)})!==0)return;window.__sharedText=h.slice(${PARAM.length});history.replaceState(history.state,"",location.pathname+location.search);window.dispatchEvent(new Event(${JSON.stringify(
  SHARED_TEXT_EVENT
)}))}take();addEventListener("popstate",take,true);addEventListener("hashchange",take,true)})()`;

async function pump(bytes: Uint8Array<ArrayBuffer>, through: CompressionStream | DecompressionStream): Promise<Uint8Array> {
  const reader = new Blob([bytes]).stream().pipeThrough(through).getReader();
  const parts: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > MAX_BYTES) {
      await reader.cancel();
      throw new Error("Shared text is too long");
    }
    parts.push(value);
  }
  const all = new Uint8Array(size);
  let at = 0;
  for (const part of parts) {
    all.set(part, at);
    at += part.length;
  }
  return all;
}

/** The link, or null when the text does not fit into one. */
export async function makeShareLink(home: string, { text, from, to }: SharedText): Promise<string | null> {
  try {
    const json = new TextEncoder().encode(JSON.stringify([text, SCRIPTS.indexOf(from), SCRIPTS.indexOf(to)]));
    if (json.length > MAX_BYTES) return null;
    const packed = await pump(json, new CompressionStream("deflate-raw"));
    if (packed.length > MAX_LINK) return null;
    const code = btoa(String.fromCharCode(...packed)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    const link = home + PARAM + code;
    return link.length <= MAX_LINK ? link : null;
  } catch {
    return null;
  }
}

/** Reads what TAKE_SHARED_TEXT_SCRIPT took from the address. Null when the link is broken. */
export async function readSharedText(code: string): Promise<SharedText | null> {
  try {
    const raw = atob(code.replace(/-/g, "+").replace(/_/g, "/"));
    const bytes = await pump(Uint8Array.from(raw, (c) => c.charCodeAt(0)), new DecompressionStream("deflate-raw"));
    const data: unknown = JSON.parse(new TextDecoder().decode(bytes));
    if (!Array.isArray(data) || typeof data[0] !== "string") return null;
    const from = SCRIPTS[data[1]];
    const to = SCRIPTS[data[2]];
    return from && to && from !== to ? { text: data[0], from, to } : null;
  } catch {
    return null;
  }
}
