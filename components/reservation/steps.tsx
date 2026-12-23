"use client";

import { useEffect, useRef } from "react";
import { Car, CircleCheck, LoaderCircle, Package, ShieldCheck, UserRound, type LucideIcon } from "lucide-react";

import { currentHrefWith } from "@/components/reservation/url";
import { useBookingNavigation } from "@/components/reservation/use-booking-navigation";
import { useMessages } from "@/i18n/messages-context";
import { QUERY_KEYS } from "@/lib/reservation/search";

/**
 * Steps in order: the label key in `steps`, the icon and the `step` value that
 * opens each one (`null`: the car list).
 */
const STEPS: { id: "car" | "protection" | "extras" | "details"; icon: LucideIcon; step: string | null }[] = [
  { id: "car", icon: Car, step: null },
  { id: "protection", icon: ShieldCheck, step: "protection" },
  { id: "extras", icon: Package, step: "extras" },
  { id: "details", icon: UserRound, step: "details" },
];

/**
 * The step shown last in this page visit. A full load starts at `null`, so a
 * refresh or a shared link stays where the browser put it.
 */
let shownStep: string | null = null;

/**
 * Booking progress above the step content, like the old site: an icon per
 * step (a check once done) joined by lines across the width. Below `md` only
 * the current step keeps its label. `current` counts from 0. A step already
 * done is a button back to it; the choices in the URL (car, protection,
 * extras) stay, so going back loses nothing.
 */
export function ReservationSteps({
  current,
  screen = "",
}: {
  current: number;
  /** Tells two screens of one step apart (the monthly car list and the car). */
  screen?: string;
}) {
  const { go, going } = useBookingNavigation<string>();
  const { steps } = useMessages();
  const list = useRef<HTMLOListElement>(null);

  // Step changes navigate with `scroll: false`; the new step starts here, not at
  // the top of the page under the search widget. Focus moves to the new step's
  // heading (`data-step-heading`, `tabIndex={-1}`), or to this list on the car
  // step, so keyboard and screen reader users do not fall back to <body>.
  useEffect(() => {
    const shown = `${current}${screen}`;
    if (shownStep !== null && shownStep !== shown) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      list.current?.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
      const heading = document.querySelector<HTMLElement>("[data-step-heading]");
      (heading ?? list.current)?.focus({ preventScroll: true });
    }
    shownStep = shown;
  }, [current, screen]);

  return (
    <ol ref={list} tabIndex={-1} aria-label={steps.label} className="mb-8 flex w-full scroll-mt-4 items-center outline-none">
      {STEPS.map(({ id, icon: Icon, step }, index) => {
        const label = steps[id];
        const done = index < current;
        const active = index === current;
        const content = (
          <>
            <span
              className={`flex size-9 shrink-0 items-center justify-center rounded-full border md:size-10 transition-colors duration-200 ease-out motion-reduce:transition-none ${
                done
                  ? "border-go-strong bg-go-strong text-white"
                  : active
                    ? "border-blue-medium bg-blue-medium text-white"
                    : "border-muted-dark/60 text-muted-dark"
              }`}
            >
              {going === id ? (
                <LoaderCircle className="size-5 animate-spin motion-reduce:animate-none" strokeWidth={1.75} aria-hidden />
              ) : done ? (
                <CircleCheck className="size-5" strokeWidth={1.75} aria-hidden />
              ) : (
                <Icon className="size-5" strokeWidth={1.75} aria-hidden />
              )}
            </span>
            <span
              // Below `md` the other labels stay for screen readers only.
              className={`${active ? "text-blue-medium" : "sr-only text-muted-dark md:not-sr-only"} ${
                done ? "md:text-blue-dark/70" : ""
              }`}
            >
              {label}
            </span>
          </>
        );
        const last = index === STEPS.length - 1;
        return (
          <li
            key={id}
            aria-current={active ? "step" : undefined}
            className={`flex items-center text-sm font-semibold md:text-base ${last ? "" : "flex-1"}`}
          >
            {done ? (
              <button
                type="button"
                onClick={() => go(id, currentHrefWith({ [QUERY_KEYS.step]: step }))}
                aria-busy={going === id || undefined}
                className="flex shrink-0 cursor-pointer items-center gap-2 rounded-full md:gap-3 outline-none focus-visible:ring-2 focus-visible:ring-blue-medium focus-visible:ring-offset-2 [&>span:last-child]:underline-offset-2 hover:[&>span:last-child]:underline"
              >
                <span className="sr-only">{steps.backTo} </span>
                {content}
              </button>
            ) : (
              <span className="flex shrink-0 items-center gap-2 md:gap-3">
                {content}
              </span>
            )}
            {last ? null : (
              <span
                aria-hidden
                className={`mx-1.5 h-px min-w-3 flex-1 sm:mx-3 md:mx-6 xl:mx-10 ${done ? "bg-green-medium/40" : "bg-muted"}`}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
