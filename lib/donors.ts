export interface Donor {
  /** As the person asked to be shown: a name, a name with a surname, or a nickname. */
  name: string;
  /** When the money came: year and month, "2026-12". */
  month: string;
}

/**
 * People who supported the site, newest first. Add a name only when the person
 * asked to be shown, and never write the amount. To add one, put a line at the top:
 *
 *   { name: "Ism Familiya", month: "2026-12" },
 *
 * While the list is empty, the site shows no list at all.
 */
export const donors: Donor[] = [];
