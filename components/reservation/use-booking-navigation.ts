"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

/**
 * Moves between the booking steps and says which control is waiting: a step
 * takes a moment on the server (RentCarSoft quotes it), and until it shows,
 * the pressed button spins and further presses are ignored.
 */
export function useBookingNavigation<Target extends string>() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [target, setTarget] = useState<Target | null>(null);
  return {
    /** The control whose page is still on its way, else null. */
    going: pending ? target : null,
    go(to: Target, href: string) {
      if (pending) {
        return;
      }
      setTarget(to);
      startTransition(() => router.push(href, { scroll: false }));
    },
  };
}
