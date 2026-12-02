"use client";

import { useEffect, useSyncExternalStore } from "react";

/**
 * Whether the booking page's search is being reloaded after the customer changed it in place (dates, place):
 * the picker's `router.replace` runs in a transition, and the prices on screen belong to the old search until it
 * ends. The summary reads it to grey its button the way it does while a quote loads. A module store, because
 * the picker and the summary are separate client islands.
 */
let updating = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The picker reports its transition here. */
export function useReportSearchUpdating(value: boolean) {
  useEffect(() => {
    updating = value;
    listeners.forEach((listener) => listener());
    return () => {
      updating = false;
      listeners.forEach((listener) => listener());
    };
  }, [value]);
}

export function useSearchUpdating(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => updating,
    () => false,
  );
}
