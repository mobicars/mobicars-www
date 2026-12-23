"use client";

import { useEffect, useEffectEvent } from "react";

import { trackPlacedBooking, type PlacedBooking } from "@/lib/reservation/analytics";

/**
 * `generate_lead` for the thank-you page, once per booking: a refresh within
 * the receipt's two hours would count it again, so the sent key is kept in
 * `sessionStorage`. Without storage (private mode) a refresh may repeat it;
 * `transaction_id` then lets GA4 and Ads drop the second one.
 */
export function BookingSentEvent(booking: PlacedBooking) {
  const { bookingKey } = booking;
  const send = useEffectEvent(() => {
    const storageKey = `mobicars:lead-sent:${bookingKey}`;
    try {
      if (sessionStorage.getItem(storageKey)) {
        return;
      }
      sessionStorage.setItem(storageKey, "1");
    } catch {
      // Storage blocked: send anyway.
    }
    trackPlacedBooking(booking);
  });
  useEffect(() => {
    send();
  }, [bookingKey]);
  return null;
}
