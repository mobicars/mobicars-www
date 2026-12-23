"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { publicLocation } from "@/lib/analytics/page";
import { placementOf, track, trackPageView } from "@/lib/analytics/track";

/**
 * Page views and the clicks measured the same way everywhere: phone, email,
 * WhatsApp, directions, social profiles, the menu, every other link, and any element with
 * `data-track="<event>"` (its `data-track-<name>` attributes are the
 * parameters). One listener for the page, so server-rendered links need no
 * script of their own.
 */
export function SiteEvents() {
  const pathname = usePathname();
  useEffect(() => {
    trackPageView();
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest("a[href], [data-track]") : null;
      if (target) {
        trackClick(target);
      }
    };
    // Capture: before a link's own handler navigates away.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}

const SOCIAL = /(?:^|\.)(facebook|instagram|tiktok|youtube|linkedin|twitter|x)\.com$/;
const MAX_TEXT = 100;

function trackClick(element: Element) {
  const href = element.getAttribute("href") ?? "";
  const placement = placementOf(element);
  const text = (element.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, MAX_TEXT) || element.getAttribute("aria-label");

  if (/^tel:/i.test(href)) {
    return track("click_phone", { phone: href.slice(4), placement });
  }
  if (/^mailto:/i.test(href)) {
    return track("click_email", { email: href.slice(7).split("?")[0], placement });
  }
  const url = element instanceof HTMLAnchorElement ? new URL(element.href, window.location.href) : null;
  if (url?.hostname === "wa.me") {
    return track("click_whatsapp", { placement });
  }
  if (url && /(^|\.)google\.[a-z.]+$/.test(url.hostname) && url.pathname.startsWith("/maps")) {
    return track("click_directions", { placement });
  }
  const social = url?.hostname.match(SOCIAL)?.[1];
  if (social) {
    return track("click_social", { network: social, placement });
  }
  const own = element.closest<HTMLElement>("[data-track]");
  if (own?.dataset.track) {
    const params = Object.fromEntries(
      Object.entries(own.dataset)
        .filter(([key]) => key !== "track" && key.startsWith("track"))
        // `data-track-car-id` → `trackCarId` → `car_id`
        .map(([key, value]) => [key.slice(5).replace(/[A-Z]/g, (char, at: number) => `${at ? "_" : ""}${char.toLowerCase()}`), value]),
    );
    return track(own.dataset.track, { text, url: href || null, ...params, placement });
  }
  if (href) {
    track(element.closest("nav") ? "click_menu" : "click_link", {
      text,
      url: url ? publicLocation(url.href) : href,
      outbound: url !== null && url.origin !== window.location.origin,
      placement,
    });
  }
}
