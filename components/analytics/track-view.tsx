"use client";

import { useEffect, useEffectEvent } from "react";

import { trackEcommerce, type Ecommerce } from "@/lib/analytics/track";

/** An ecommerce event of a server-rendered page, once when it is shown, e.g. `view_item` of a car. */
export function TrackView({ event, ecommerce }: { event: string; ecommerce: Ecommerce }) {
  const send = useEffectEvent(() => trackEcommerce(event, ecommerce));
  useEffect(() => {
    send();
  }, [event]);
  return null;
}
