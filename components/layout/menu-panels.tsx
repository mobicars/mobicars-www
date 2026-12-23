import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import type { ReactNode } from "react";

import { ColumnLink } from "@/components/layout/column-link";
import { CtaIcon } from "@/components/sections/cta-link";
import { buttonClass } from "@/components/ui/button";
import type { Lang } from "@/i18n/config";
import { fill, getMessages } from "@/i18n/messages";
import { fleetHref } from "@/i18n/routes";
import { cacheEnabled } from "@/lib/cache";
import { carClasses } from "@/lib/fleet/car-classes";
import { collectionCars } from "@/lib/fleet/car-collection";
import { listFleetCars } from "@/lib/fleet/cars";
import { formatPrice } from "@/lib/fleet/format";
import { fleetCollectionHref, listFleetCollections, listLatestPosts, listPageRoutes, type MenuLinks, type NavLink } from "@/lib/strapi";

/**
 * Submenu panels of the header (`MainNav`). Rendered on the server, so the
 * links are in the prerendered HTML. Data panels read the same cached sources
 * as the pages: the fleet from RentCarSoft, posts from Strapi.
 * They sit in the layout of every page, so a failing source shows a shorter
 * panel instead of failing the page.
 */

/** The data, or `fallback` after logging the failure (no details: they may hold URLs). */
async function orFallback<T>(what: string, read: Promise<T>, fallback: T): Promise<T> {
  try {
    return await read;
  } catch (error) {
    console.error(`[menu] ${what} unavailable, showing a shorter panel: ${error instanceof Error ? error.name : "unknown"}`);
    return fallback;
  }
}

const linkClass =
  "rounded-lg text-sm font-semibold text-blue-dark outline-none underline-offset-4 hover:text-blue-medium hover:underline focus-visible:ring-2 focus-visible:ring-blue-medium";

const chipClass =
  "inline-flex h-9 items-center gap-1.5 rounded-full border border-muted px-4 text-sm font-semibold text-blue-dark outline-none transition-colors duration-200 ease-out hover:border-blue-medium hover:bg-blue-light focus-visible:ring-2 focus-visible:ring-blue-medium motion-reduce:transition-none";

export function LinksPanel({ links }: { links: MenuLinks }) {
  return (
    <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
      {links.map((link, index) =>
        link === "divider" ? (
          <li key={`divider-${index}`} aria-hidden className="col-span-full border-t border-line" />
        ) : (
          <li key={`${link.href}-${link.label}`}>
            <PanelLink link={link} className={linkClass} />
          </li>
        ),
      )}
    </ul>
  );
}

function PanelLink({ link, className }: { link: NavLink; className: string }) {
  return link.newTab ? (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
      {link.label}
    </a>
  ) : (
    <Link href={link.href} className={className}>
      {link.label}
    </Link>
  );
}

/** What an editor may add to a data panel (`menu.item`): a column of links and a button. */
type PanelExtras = { links: MenuLinks; button: NavLink | null };

/** A data panel with the editor's links in a column on its left (above it on phones). */
function WithLinks({ links, children }: { links: MenuLinks; children: ReactNode }) {
  if (links.length === 0) {
    return children;
  }
  return (
    <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-8">
      <ul className="flex flex-col border-l-2 border-line pl-2 lg:gap-0.5 lg:border-r lg:border-l-0 lg:pr-6 lg:pl-0">
        {links.map((link, index) =>
          link === "divider" ? (
            <li key={`divider-${index}`} aria-hidden className="mx-3 my-2 border-t border-line" />
          ) : (
            <li key={`${link.href}-${link.label}`}>
              <ColumnLink link={link} />
            </li>
          ),
        )}
      </ul>
      {children}
    </div>
  );
}

/** Under a data panel: the editor's button. Without one there is nothing: the site adds no link of its own. */
function PanelButton({ button }: { button: NavLink | null }) {
  return button ? <PanelLink link={button} className={buttonClass("primary", "md", "self-start max-sm:w-full")} /> : null;
}

/** Car classes with their lowest daily price; each opens the fleet filtered to it. */
export async function FleetPanel({ lang, links, button }: { lang: Lang } & PanelExtras) {
  const messages = getMessages(lang);
  const t = messages.layout;
  // Without the cache the prices use the clock (`Date.now()`): read per request, not in a prerender.
  if (!cacheEnabled()) {
    await connection();
  }
  const [cars, collections, routes] = await Promise.all([
    orFallback("fleet", listFleetCars(lang), []),
    orFallback("fleet collections", listFleetCollections(lang), []),
    orFallback("page routes", listPageRoutes(lang), []),
  ]);
  // The cheapest car's "from" price with its condition, as the car page reads it.
  const classes = carClasses(cars).map(({ id, cheapest }) => ({
    id,
    label: messages.cars.categories[id],
    daily: cheapest.daily,
    image: cheapest.image,
  }));
  // The CMS collections marked "Show in fleet" that have cars now: each to its landing page in this
  // language, else to the fleet filtered to it (`fleetCollectionHref`).
  const quickLinks = collections
    .filter((collection) => collectionCars(collection, cars).length > 0)
    .map((collection) => ({ label: collection.title, icon: collection.icon, href: fleetCollectionHref(lang, collection, routes) }));

  return (
    <WithLinks links={links}>
      <div className="flex flex-col gap-6">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {classes.map((item) => (
            <li key={item.id}>
              <Link
                href={`${fleetHref(lang)}?category=${item.id}`}
                className="flex h-full items-center gap-3 rounded-xl border border-muted p-3 outline-none transition-colors duration-200 ease-out hover:border-blue-medium hover:bg-blue-light focus-visible:ring-2 focus-visible:ring-blue-medium motion-reduce:transition-none lg:flex-col lg:items-start"
              >
                {item.image ? (
                  <Image
                    src={item.image.src}
                    alt=""
                    width={160}
                    height={96}
                    sizes="160px"
                    className="h-12 w-20 shrink-0 object-contain lg:h-20 lg:w-full"
                  />
                ) : null}
                <span className="flex flex-col">
                  <span className="font-bold text-blue-dark">{item.label}</span>
                  {item.daily ? (
                    <span className="text-xs text-muted-dark">
                      {fill(t.fromPerDay, { price: formatPrice(lang, item.daily.price) })}
                    </span>
                  ) : null}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {quickLinks.length > 0 || button ? (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {quickLinks.length > 0 ? (
              <nav aria-label={t.fleetQuickLinks}>
                <ul className="flex flex-wrap gap-2">
                  {quickLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={chipClass}>
                        {link.icon ? <CtaIcon name={link.icon} className="size-4 shrink-0 text-blue-medium" /> : null}
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}
            <PanelButton button={button} />
          </div>
        ) : null}
      </div>
    </WithLinks>
  );
}

/** How many of the newest posts the blog submenu shows. */
export const MENU_POSTS = 4;

/** The newest posts (a small photo beside the title in the phone menu, as the car classes), with the entry's button under them. */
export async function BlogPanel({ lang, links, button }: { lang: Lang } & PanelExtras) {
  const posts = await listLatestPosts(lang, MENU_POSTS);

  return (
    <WithLinks links={links}>
      <div className="flex flex-col gap-6">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {posts.map((post) => (
            <li key={post.documentId}>
              <Link href={post.href} className="group flex h-full items-center gap-3 rounded-xl border border-muted p-3 outline-none transition-colors duration-200 ease-out hover:border-blue-medium hover:bg-blue-light focus-visible:ring-2 focus-visible:ring-blue-medium motion-reduce:transition-none lg:h-auto lg:flex-col lg:items-stretch lg:gap-2 lg:border-0 lg:p-0 lg:hover:bg-transparent">
                {post.image ? (
                  <Image
                    src={post.image.url}
                    alt=""
                    width={post.image.width ?? 640}
                    height={post.image.height ?? 360}
                    sizes="(min-width: 1024px) 25vw, 96px"
                    className="h-14 w-20 shrink-0 rounded-lg object-cover lg:aspect-video lg:h-auto lg:w-full lg:rounded-xl"
                  />
                ) : null}
                <span className="line-clamp-3 text-sm font-bold text-blue-dark lg:group-hover:text-blue-medium lg:group-hover:underline lg:line-clamp-none">
                  {post.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <PanelButton button={button} />
      </div>
    </WithLinks>
  );
}
