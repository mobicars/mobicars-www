"use client";

import Link from "next/link";

import { useCurrentPath } from "@/components/layout/current-path";
import { isCurrentPage } from "@/components/layout/menu-path";
import type { NavLink } from "@/lib/strapi";

/**
 * A link in the editor's column of a submenu: a row tinted on hover, blue on the page it opens. Lighter and smaller
 * than the menu's own entries, so the two levels read apart.
 */
export function ColumnLink({ link }: { link: NavLink }) {
  const current = isCurrentPage(link.href, useCurrentPath());
  const className =
    "block rounded-lg px-3 py-3 text-sm leading-5 font-medium text-blue-dark/80 outline-none transition-colors duration-200 ease-out hover:bg-surface focus-visible:bg-surface focus-visible:ring-2 focus-visible:ring-blue-medium aria-[current=page]:bg-tint aria-[current=page]:font-semibold aria-[current=page]:text-blue-medium motion-reduce:transition-none lg:py-2.5 lg:font-semibold lg:text-blue-dark";
  return link.newTab ? (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
      {link.label}
    </a>
  ) : (
    <Link href={link.href} aria-current={current ? "page" : undefined} className={className}>
      {link.label}
    </Link>
  );
}
