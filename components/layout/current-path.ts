"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

const never = () => () => {};

/**
 * The address in the browser, `null` until the page has hydrated: on the server a page behind a `proxy.ts` rewrite
 * (`/pl/flota`) may see its internal path (`/pl/fleet`), and marking the menu from it would not match the browser.
 */
export function useCurrentPath(): string | null {
  const pathname = usePathname();
  const hydrated = useSyncExternalStore(never, () => true, () => false);
  return hydrated ? pathname : null;
}
