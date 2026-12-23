import { isLang } from "@/i18n/config";
import { reservationDoneHref, resolveExtrasPath, resolveFleetPath, resolveReservationPath, resolveSalesPath } from "@/i18n/routes";

/** What kind of page it is, in the same words for every language. */
export type PageType =
  | "home"
  | "fleet_list"
  | "car"
  | "extra"
  | "car_sale"
  | "blog_list"
  | "blog_post"
  | "reservation_short"
  | "reservation_long"
  | "reservation_confirmation"
  | "local"
  | "content"
  | "not_found";

/** Query keys that hold a customer's own address: they never leave the site. */
const PRIVATE_KEYS = ["pickupAddress", "dropoffAddress"];

export function pageTypeOf(pathname: string): PageType {
  const [, lang = "", root, slug] = pathname.split("/");
  if (!isLang(lang)) {
    return "content";
  }
  if (!root) {
    return "home";
  }
  const reservation = resolveReservationPath(lang, pathname);
  if (reservation) {
    if (reservation.canonical === reservationDoneHref(lang)) {
      return "reservation_confirmation";
    }
    return reservation.term === "long" ? "reservation_long" : "reservation_short";
  }
  const fleet = resolveFleetPath(lang, pathname);
  if (fleet) {
    return fleet.slug ? "car" : "fleet_list";
  }
  if (resolveExtrasPath(lang, pathname)?.slug) {
    return "extra";
  }
  if (resolveSalesPath(lang, pathname)?.slug) {
    return "car_sale";
  }
  if (root === "blog") {
    return slug ? "blog_post" : "blog_list";
  }
  return "content";
}

/** The address without the customer's own pickup and return address; campaign parameters stay. */
export function publicLocation(href: string): string {
  const url = new URL(href);
  for (const key of PRIVATE_KEYS) {
    url.searchParams.delete(key);
  }
  return url.toString();
}
