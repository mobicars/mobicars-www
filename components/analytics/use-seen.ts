"use client";

import { useEffect, useEffectEvent, type RefObject } from "react";

/** Calls `onSeen` once, when at least half of the element is on the screen. */
export function useSeen(ref: RefObject<Element | null>, onSeen: () => void): void {
  const seen = useEffectEvent(onSeen);
  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          seen();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
}
