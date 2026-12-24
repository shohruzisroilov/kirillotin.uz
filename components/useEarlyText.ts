import { useEffect, type RefObject } from "react";

/**
 * On a slow connection people type before the page's scripts have loaded. The
 * text is in the field, but React has not heard of it: this passes it on once.
 */
export function useEarlyText(
  field: RefObject<HTMLTextAreaElement | HTMLInputElement | null>,
  onText: (text: string) => void
): void {
  useEffect(() => {
    if (field.current?.value) onText(field.current.value);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
