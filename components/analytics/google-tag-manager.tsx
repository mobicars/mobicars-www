import { GtmLoader } from "./gtm-loader";
import { GTM_START_SCRIPT } from "./gtm-start";

const GTM_ID = /^GTM-[A-Z0-9]+$/;

/**
 * Google Tag Manager, only when `NEXT_PUBLIC_GTM_ID` is set (production).
 *
 * `GTM_START_SCRIPT` runs at once and loads nothing: it says "no consent yet" (Google
 * Consent Mode) and queues the container's start, so both come before any
 * event of the page. The container itself loads after the page (ADR 0009,
 * `GtmLoader`) and reads the queue from its beginning. The cookie banner lives
 * in the container and reports the visitor's choice (`consent`, `update`).
 */
export function GoogleTagManager() {
  const id = process.env.NEXT_PUBLIC_GTM_ID ?? "";
  if (!GTM_ID.test(id)) {
    return null;
  }
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: GTM_START_SCRIPT }} />
      <GtmLoader id={id} />
    </>
  );
}
