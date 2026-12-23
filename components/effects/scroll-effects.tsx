"use client";

import { useEffect } from "react";

import "./scroll-effects.css";

/** A mouse or trackpad, and no wish for less motion. Phones and tablets keep their own scrolling and never load Lenis. */
const SMOOTH = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/**
 * Decoration only, kept apart so it can go in one step: smooth wheel scrolling
 * (Lenis) and the hero photo's movement (`scroll-effects.css`).
 *
 * To remove: revert the commit that added this folder, or delete the folder,
 * `<ScrollEffects />` in `app/[lang]/layout.tsx`, the `data-hero` attributes
 * in `hero.tsx` and `hero-video.tsx`, and the `lenis` package.
 */
export function ScrollEffects() {
  useEffect(() => {
    const query = window.matchMedia(SMOOTH);
    let lenis: { destroy: () => void } | null = null;
    let current = 0;

    const update = async () => {
      const run = ++current;
      lenis?.destroy();
      lenis = null;
      if (!query.matches) {
        return;
      }
      const loaded = await import("lenis").catch(() => null);
      // Unmounted, or the setting changed, while it loaded.
      if (!loaded || run !== current) {
        return;
      }
      lenis = new loaded.default({
        autoRaf: true,
        // Lists and dialogs with their own scrollbar scroll themselves.
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
        // An open dialog locks the page (`overflow: hidden` on <html>): the wheel must not move it from under the dialog.
        virtualScroll: () => getComputedStyle(document.documentElement).overflowY !== "hidden",
      });
    };

    void update();
    query.addEventListener("change", update);
    return () => {
      current++;
      query.removeEventListener("change", update);
      lenis?.destroy();
    };
  }, []);

  return null;
}
