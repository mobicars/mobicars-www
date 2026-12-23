"use client";

import type { ReactNode } from "react";
import { ChevronLeft } from "lucide-react";

import { MobileSummaryBar, SummaryPanel, quotePrices, type TripSummary } from "@/components/reservation/summary";
import { currentHrefWith } from "@/components/reservation/url";
import { useBookingNavigation } from "@/components/reservation/use-booking-navigation";
import { useLiveSearchQuery } from "@/components/reservation/use-search-query";
import { useQuote } from "@/components/reservation/use-quote";
import { PendingIcon } from "@/components/ui/pending-icon";
import { useMessages } from "@/i18n/messages-context";
import { trackEcommerce } from "@/lib/analytics/track";
import { CURRENCY, offerItem, termOfSearchQuery, useBookingStep } from "@/lib/reservation/analytics";
import type { OfferCard } from "@/lib/reservation/offers";
import { quoteQuery, type QuoteView } from "@/lib/reservation/quote";
import { QUERY_KEYS } from "@/lib/reservation/search";

/**
 * Monthly rental only: the car opened from the list with "Szczegóły", as on the old site. Its description comes
 * from the server (`VehicleInfo`); "Dalej" goes on to the protection step.
 */
export function VehicleStep({
  lang,
  searchQuery: serverSearchQuery,
  car,
  initialQuote,
  trip,
  children,
}: {
  lang: string;
  /** The search's canonical query, for the quote request. */
  searchQuery: string;
  car: OfferCard;
  /** The server's quote for the car alone. */
  initialQuote: { request: string; quote: QuoteView | null } | null;
  trip: TripSummary;
  children: ReactNode;
}) {
  const searchQuery = useLiveSearchQuery(serverSearchQuery);
  const { go, going } = useBookingNavigation<"next" | "back">();
  useBookingStep("vehicle", serverSearchQuery, car, () => {
    const item = offerItem(car, termOfSearchQuery(serverSearchQuery));
    trackEcommerce("view_item", { currency: CURRENCY, value: item.price, items: [item] });
  });
  const { cars } = useMessages();
  const prices = quotePrices(useQuote(quoteQuery(lang, searchQuery, car.id, []), initialQuote));
  const action = {
    label: cars.next,
    onClick: () => go("next", currentHrefWith({ [QUERY_KEYS.step]: "protection" })),
    busy: going !== null,
  };
  // Nothing is chosen yet, so the list opens without a car (and without choices made for an earlier one).
  const backToList = () =>
    go(
      "back",
      currentHrefWith({
        [QUERY_KEYS.offer]: null,
        [QUERY_KEYS.step]: null,
        [QUERY_KEYS.protection]: null,
        [QUERY_KEYS.zone]: null,
        [QUERY_KEYS.extras]: null,
        [QUERY_KEYS.accessories]: null,
      }),
    );
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <section aria-labelledby="vehicle-title" className="flex min-w-0 flex-col gap-6">
        <div className="flex flex-col items-start gap-1">
          <button
            type="button"
            onClick={backToList}
            className="mb-2 flex cursor-pointer items-center gap-1 text-sm font-semibold text-blue-medium underline-offset-2 hover:underline"
          >
            <PendingIcon icon={ChevronLeft} pending={going === "back"} />
            {cars.backToList}
          </button>
          <p className="text-eyebrow text-green-dark uppercase">{car.segment}</p>
          <h2 id="vehicle-title" tabIndex={-1} data-step-heading className="text-title text-balance text-blue-dark outline-none">
            {car.name}
          </h2>
        </div>
        {children}
      </section>
      <SummaryPanel trip={trip} car={car} prices={prices} action={action} searchQuery={searchQuery} />
      <MobileSummaryBar trip={trip} car={car} prices={prices} action={action} />
    </div>
  );
}
