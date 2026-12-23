import { pageTypeOf, publicLocation } from "./page";

/**
 * The site's analytics events, pushed to `window.dataLayer` for Google Tag
 * Manager. The site decides what happened; which tool hears about it (GA4, Ads,
 * Meta…) and after which consent is set up in the container. Without a
 * container (`NEXT_PUBLIC_GTM_ID`) the events only sit in the page's memory.
 *
 * Payloads never carry personal data: no name, email, phone, VAT number,
 * password, comment or customer address. The whole list: `docs/analytics.md`.
 */
export type EventParams = Record<string, unknown>;

/** A GA4 item. `price` is for one, for the whole rental. */
export type AnalyticsItem = {
  item_id?: string;
  item_name: string;
  item_category?: string;
  item_variant?: string;
  price?: number;
  quantity?: number;
  index?: number;
};

export type Ecommerce = { currency?: string; value?: number; transaction_id?: string; coupon?: string; items: AnalyticsItem[] } & EventParams;

declare global {
  interface Window {
    /** Events, and the `arguments` of the consent commands. */
    dataLayer?: unknown[];
  }
}

let lastPath: string | null = null;
/** Sent with every event: the page it happened on, and its language. */
let page: { page_type?: string; page_language?: string | null } = {};

/**
 * `page_view`, once per address (the query string aside: the booking steps
 * have `booking_step`). Every other event calls it first, so a page's own
 * events never come before its view.
 */
export function trackPageView(): void {
  if (typeof window === "undefined" || !window.location || window.location.pathname === lastPath) {
    return;
  }
  const { pathname, href } = window.location;
  lastPath = pathname;
  // A page may name its own kind where the address cannot tell (a 404, a city page).
  const marked = document.querySelector<HTMLElement>("main[data-page-type]")?.dataset.pageType;
  page = { page_type: marked ?? pageTypeOf(pathname), page_language: pathname.split("/")[1] || null };
  push({
    event: "page_view",
    ...page,
    page_path: pathname,
    page_location: publicLocation(href),
  });
}

export function track(event: string, params: EventParams = {}): void {
  if (typeof window === "undefined") {
    return;
  }
  trackPageView();
  push({ event, ...page, ...params });
}

/** An event with products and amounts, in the `ecommerce` object GTM reads by itself. The previous one is cleared first, as Google asks. */
export function trackEcommerce(event: string, ecommerce: Ecommerce, params: EventParams = {}): void {
  if (typeof window === "undefined") {
    return;
  }
  trackPageView();
  push({ ecommerce: null });
  push({ event, ...page, ...params, ecommerce });
}

function push(entry: EventParams): void {
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push(entry);
}

/** Where on the page an element is, for "which button brought the call". */
export function placementOf(element: Element): string {
  if (element.closest("[data-mobile-summary-bar]")) return "bottom_bar";
  const dialog = element.closest("[role='dialog']");
  if (dialog) return dialog.querySelector("nav") ? "mobile_menu" : "dialog";
  if (element.closest("header.site-header")) return "header";
  if (element.closest("footer")) return "footer";
  return "content";
}
