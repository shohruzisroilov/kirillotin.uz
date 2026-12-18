/**
 * Sends a Google Analytics 4 event. The text a user converts never goes
 * into an event: only what they did (copy, download, share) and which
 * alphabets were involved.
 *
 * Mark copy_result, download_result and share_telegram as key events in
 * GA4 (Admin → Events) to see which pages actually get conversions done.
 */
type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function track(event: string, params: Params = {}): void {
  if (typeof window === "undefined") return;
  const payload = { ...params, page_path: window.location.pathname };
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", event, payload);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event, ...payload });
    }
  } catch {
    // Analytics must never break the tool.
  }
}
