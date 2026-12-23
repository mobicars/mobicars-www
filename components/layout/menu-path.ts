/** The path of a site link without its query and hash; `null` for other sites, `mailto:` and `tel:`. */
function pathOf(href: string): string | null {
  return href.startsWith("/") && !href.startsWith("//") ? decode(href.split(/[?#]/, 1)[0].replace(/(.)\/$/, "$1")) : null;
}

function decode(path: string): string {
  try {
    return decodeURI(path);
  } catch {
    return path;
  }
}

/** The link opens the page shown. */
export function isCurrentPage(href: string, path: string | null): boolean {
  return path !== null && pathOf(href) === pathOf(path);
}

/**
 * The page shown is one of the entry's links or lies under one (a car under `/pl/flota`), so the entry is marked, as
 * Drupal's active trail does. The home page (`/pl`) is above every page, so it only counts for itself.
 */
export function isInTrail(hrefs: readonly string[], path: string | null): boolean {
  const current = path === null ? null : pathOf(path);
  return (
    current !== null &&
    hrefs.some((href) => {
      const own = pathOf(href);
      return own !== null && (own === current || (own.split("/").length > 2 && current.startsWith(`${own}/`)));
    })
  );
}
