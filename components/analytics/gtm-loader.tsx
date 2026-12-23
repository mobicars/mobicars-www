"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

import { ensureGtmStart } from "./gtm-start";

/**
 * Loads the container once the page is done, and only after "no consent yet" is
 * queued: when a server error makes the browser render the page itself, the inline
 * script does not run, and the container must never start without "no consent yet".
 */
export function GtmLoader({ id }: { id: string }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    ensureGtmStart();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the script may load only after the line above
    setReady(true);
  }, []);
  return ready ? <Script id="gtm" src={`https://www.googletagmanager.com/gtm.js?id=${id}`} strategy="lazyOnload" /> : null;
}
