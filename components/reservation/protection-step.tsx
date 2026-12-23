"use client";

import { useEffect, useId, useState } from "react";
import Image from "next/image";
import { Button, Dialog, Disclosure, DisclosureGroup, DisclosurePanel, GridList, GridListItem, Heading, type Selection } from "react-aria-components";
import { ChevronDown, ChevronLeft, Check, ShieldCheck } from "lucide-react";

import { DescriptionButton } from "@/components/reservation/description-button";
import { DialogActions, DialogHeader, WidgetModal } from "@/components/reservation/dialog-parts";
import { formatMoney } from "@/components/reservation/format";
import { ExtendHintSlot } from "@/components/reservation/nudges";
import { Upsell } from "@/components/reservation/upsell";
import { ChoiceOpeningContext, ChooseFace, chooseClass } from "@/components/reservation/offer-parts";
import { MobileCarCard, MobileSummaryBar, SummaryPanel, periodLabel, quotePrices, type TripSummary } from "@/components/reservation/summary";
import { useBookingNavigation } from "@/components/reservation/use-booking-navigation";
import { useQuote } from "@/components/reservation/use-quote";
import { currentHrefWith, replaceParam, restartCarChoice } from "@/components/reservation/url";
import { useLiveSearchQuery } from "@/components/reservation/use-search-query";
import { roundIconClass } from "@/components/ui/surface";
import { PendingIcon } from "@/components/ui/pending-icon";
import { useLang } from "@/i18n/lang-context";
import { useMessages } from "@/i18n/messages-context";
import { track } from "@/lib/analytics/track";
import { termOfSearchQuery, useBookingStep } from "@/lib/reservation/analytics";
import type { ExtensionHint } from "@/lib/reservation/extend";
import type { OfferCard } from "@/lib/reservation/offers";
import { rowValue, type ProtectionOption, type ProtectionTier } from "@/lib/reservation/protection";
import { quoteQuery, type QuoteView } from "@/lib/reservation/quote";
import type { UpsellOption } from "@/lib/reservation/upsell";
import { QUERY_KEYS } from "@/lib/reservation/search";

/**
 * Second step: one insurance package. None is preselected; the customer picks
 * one before going on, and the choice goes into the URL (`protection=`).
 */
export function ProtectionStep({
  lang,
  searchQuery: serverSearchQuery,
  car,
  options,
  initialProtection,
  initialQuote,
  trip,
  protectionDropped = false,
  upsell = [],
  extension = null,
}: {
  lang: string;
  /** The search's canonical query, for the quote request. */
  searchQuery: string;
  car: OfferCard;
  options: ProtectionOption[];
  /** The URL's package when it is valid; none on the first visit. */
  initialProtection: number | null;
  /** The quote the server calculated for `initialProtection`. */
  initialQuote: { request: string; quote: QuoteView | null };
  trip: TripSummary;
  /** The URL named a package this car (segment, dates) does not offer. */
  protectionDropped?: boolean;
  /** Dearer classes to suggest, see `lib/reservation/upsell.ts`. */
  upsell?: UpsellOption[];
  /** "Weź 4 dni zamiast 3", when the next price band is close (`extensionHint`). */
  extension?: Promise<ExtensionHint | null> | null;
}) {
  const searchQuery = useLiveSearchQuery(serverSearchQuery);
  const { go, going } = useBookingNavigation<"choice" | "next" | "back" | "car">();
  useBookingStep("protection", serverSearchQuery, car);
  const messages = useMessages();
  const t = messages.protection;
  const [selectedId, setSelectedId] = useState<number | null>(initialProtection);
  const quote = useQuote(
    quoteQuery(lang, searchQuery, car.id, selectedId === null ? [] : [selectedId]),
    initialQuote,
  );
  // "za 3 doby": the packages read as the summary's total does, for the whole rental.
  const period = periodLabel(useLang(), car, quotePrices(quote), messages.summary.forPeriod);

  // Drop a package the API no longer offers from the URL, so a refresh does not carry it on.
  useEffect(() => {
    if (protectionDropped) {
      replaceParam(QUERY_KEYS.protection, null);
    }
  }, [protectionDropped]);

  // Options are sorted cheapest first, so a lower index is a lower package.
  const [downgradeTo, setDowngradeTo] = useState<ProtectionOption | null>(null);
  const rank = (id: number | null) => options.findIndex((option) => option.id === id);
  const selected = options.find((option) => option.id === selectedId) ?? null;

  /** Choosing a package moves on to the extras, like "Wybierz" on the car list. */
  function apply(id: number) {
    const option = options.find((item) => item.id === id);
    track("select_protection", {
      protection_id: id,
      protection_name: option?.name ?? null,
      // For the whole rental, unless RentCarSoft sent only the price of one day (or month).
      protection_price: option ? (option.oneTime ? option.price : (option.totalPrice ?? option.price)) : null,
      previous_protection_id: selectedId,
      change: selectedId === null ? "first" : id === selectedId ? "same" : rank(id) < rank(selectedId) ? "downgrade" : "upgrade",
    });
    setSelectedId(id);
    go("choice", currentHrefWith({ [QUERY_KEYS.step]: "extras", [QUERY_KEYS.protection]: String(id) }));
  }

  /** A switch to a cheaper package asks first; any other choice (the same one too) goes on at once. */
  function choose(id: number) {
    if (going) {
      return;
    }
    if (selectedId !== null && id !== selectedId && rank(id) < rank(selectedId)) {
      setDowngradeTo(options.find((option) => option.id === id) ?? null);
      return;
    }
    apply(id);
  }

  // A package must be chosen before the extras, unless the car has none to choose.
  const canContinue = selectedId !== null || options.length === 0;
  const action = {
    label: t.next,
    hint: t.hint,
    onClick: canContinue
      ? () =>
          go(
            "next",
            currentHrefWith({
              [QUERY_KEYS.step]: "extras",
              [QUERY_KEYS.protection]: selectedId === null ? null : String(selectedId),
            }),
          )
      : undefined,
    busy: going === "choice" || going === "next",
  };
  // Every choice stays in the URL. Monthly rental goes back to the car's own step, daily to the list.
  const backToCarList = () =>
    go("back", currentHrefWith({ [QUERY_KEYS.step]: termOfSearchQuery(serverSearchQuery) === "long" ? "vehicle" : null }));
  const backToCars = () => go("car", restartCarChoice());

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <section aria-labelledby="protection-title" className="@container min-w-0">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <h2 id="protection-title" tabIndex={-1} data-step-heading className="text-title text-blue-dark outline-none">
            {t.title}
          </h2>
          <button
            type="button"
            onClick={backToCarList}
            className="flex cursor-pointer items-center gap-1 text-sm font-semibold text-blue-medium underline-offset-2 hover:underline"
          >
            <PendingIcon icon={ChevronLeft} pending={going === "back"} />
            {t.backToCar}
          </button>
        </div>

        {car ? <MobileCarCard car={car} onChangeCar={backToCars} changing={going === "car"} className="mb-4" /> : null}
        {protectionDropped ? (
          <p role="status" className="mb-4 rounded-xl bg-blue-light px-4 py-3 text-sm text-blue-dark">
            {t.dropped}
          </p>
        ) : null}
        {/* A longer rental comes first, above the packages: the step every customer sees whole, on phones too. */}
        {extension ? <ExtendHintSlot hint={extension} currentDays={car.days} className="mb-6" /> : null}
        {options.length === 0 ? (
          <p className="rounded-card bg-white p-6 text-sm text-blue-dark ring-1 ring-line">
            {t.none}
          </p>
        ) : (
          <>
            <ChoiceOpeningContext value={going === "choice"}>
            <ProtectionTable options={options} period={period} selectedId={selectedId} onChoose={choose} />
            {/* Phones: the packages one under another, the chosen (or recommended) one open. */}
            <ProtectionAccordion options={options} period={period} selectedId={selectedId} onChoose={choose} />
            </ChoiceOpeningContext>
          </>
        )}
        {/* A bigger car last, under the packages. */}
        <Upsell options={upsell} current={car} step="protection" className="mt-8" />
      </section>
      <SummaryPanel
        trip={trip}
        car={car}
        prices={quotePrices(quote)}
        action={action}
        onChangeCar={backToCars}
        changingCar={going === "car"}
        searchQuery={searchQuery}
      />
      <MobileSummaryBar trip={trip} car={car} prices={quotePrices(quote)} action={action} />
      <DowngradeDialog
        from={selected}
        to={downgradeTo}
        onCancel={() => setDowngradeTo(null)}
        onConfirm={() => {
          if (downgradeTo) {
            apply(downgradeTo.id);
          }
          setDowngradeTo(null);
        }}
      />
    </div>
  );
}

/** Asks before a cheaper package replaces the chosen one. */
function DowngradeDialog({
  from,
  to,
  onCancel,
  onConfirm,
}: {
  from: ProtectionOption | null;
  to: ProtectionOption | null;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const t = useMessages().protection;
  const titleId = useId();
  return (
    <WidgetModal
      open={to !== null}
      onOpenChange={(open) => (open ? undefined : onCancel())}
      className="w-[min(28rem,calc(100%-1.5rem))] rounded-card shadow-float"
    >
      <Dialog aria-labelledby={titleId} className="flex flex-col outline-none">
        <DialogHeader titleId={titleId} title={t.downgradeTitle} className="pt-4 pb-1" />
        <div className="flex flex-col items-center gap-4 px-5 pb-5 text-center">
          {from ? <Shield option={from} size="small" /> : null}
          <p className="text-sm text-blue-dark/80">{t.downgradeText}</p>
          {from && to ? (
            <p className="text-sm font-semibold text-blue-dark">
              {from.name} → {to.name}
            </p>
          ) : null}
          <DialogActions cancel={t.cancel} confirm={t.confirmDowngrade} onCancel={onCancel} onConfirm={onConfirm} />
        </div>
      </Dialog>
    </WidgetModal>
  );
}

/**
 * Comparison table from `md`, like carfree.pl: a label column, then one
 * rounded column per package with the same row heights. The chosen package
 * has a blue frame; the recommended one a green frame and a tab above it.
 */
function ProtectionTable({
  options,
  period,
  selectedId,
  onChoose,
}: {
  options: ProtectionOption[];
  period: string | null;
  selectedId: number | null;
  onChoose: (id: number) => void;
}) {
  const t = useMessages().protection;
  const lang = useLang();
  // Every cover any package lists, in the packages' order.
  const keys = [...new Set(options.flatMap((option) => option.rows.map((row) => row.key)))];
  const head = "flex h-52 flex-col items-center justify-end gap-1 px-3 pb-4 text-center";
  const cell = "flex h-14 items-center border-t border-muted-light px-3 text-sm";

  return (
    <div
      className="hidden gap-3 pt-8 md:grid"
      style={{ gridTemplateColumns: `minmax(8rem,1.1fr) minmax(0,${options.length}fr)` }}
    >
      <div aria-hidden className="rounded-card bg-white ring-1 ring-line">
        <div className={head} />
        {keys.map((key) => (
          <div key={key} className={`${cell} px-5 text-blue-dark/80`}>
            {t.rows[key]}
          </div>
        ))}
        <div className="h-20" />
      </div>

      <GridList
        aria-labelledby="protection-title"
        layout="grid"
        {...packageSelection(selectedId, onChoose)}
        className="grid gap-3 outline-none"
        style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0,1fr))` }}
      >
        {options.map((option) => (
          <GridListItem
            key={option.id}
            id={option.id}
            textValue={option.name}
            className={({ isSelected }) =>
              `relative cursor-pointer rounded-card bg-white outline-none transition-shadow duration-200 ease-out data-focus-visible:ring-2 data-focus-visible:ring-blue-medium data-focus-visible:ring-offset-4 motion-reduce:transition-none ${
                isSelected ? "" : "ring-1 ring-line hover:ring-blue-medium/40"
              }`
            }
          >
            {({ isSelected }) => (
              <>
                {option.recommended ? (
                  // Narrower than the column: it starts where the column's rounded corners end,
                  // overlaps the top border by 2px so the two read as one piece, and grows
                  // upwards when the label wraps in a narrow column. It takes the frame's colour.
                  <span
                    className={`absolute inset-x-6 bottom-[calc(100%-2px)] z-30 flex min-h-7 items-center justify-center rounded-t-xl px-2 py-1 text-center text-xxs leading-tight font-bold text-white transition-colors duration-200 ease-out motion-reduce:transition-none ${
                      isSelected ? "bg-go-strong" : "bg-blue-medium"
                    }`}
                  >
                    {t.recommended}
                  </span>
                ) : null}
                {/* The frame is its own top layer, so the chosen column's border runs over the green tab. */}
                <span
                  aria-hidden
                  className={`pointer-events-none absolute inset-0 z-20 rounded-card border transition-colors duration-200 ease-out motion-reduce:transition-none ${
                    isSelected ? "border-green-medium ring-1 ring-green-medium" : option.recommended ? "border-blue-medium ring-1 ring-blue-medium" : "border-transparent"
                  }`}
                />
                <div className={`${head} relative z-10 rounded-t-card bg-white`}>
                  <Shield option={option} size="small" />
                  <h3 className="flex items-center gap-1 text-sm font-semibold text-blue-dark">
                    {option.name}
                    {option.description ? <DescriptionButton title={option.name} description={option.description} tone="light" /> : null}
                  </h3>
                  <PackagePrice option={option} period={period} />
                </div>
                {keys.map((key) => {
                  const row = option.rows.find((item) => item.key === key);
                  return (
                    <div key={key} className={`${cell} justify-center text-center font-semibold`}>
                      <span className="sr-only">{t.rows[key]}: </span>
                      {!row ? (
                        <span className="text-muted-dark">—</span>
                      ) : row.covered ? (
                        <>
                          <Check className="size-5 text-green-medium" aria-hidden />
                          <span className="sr-only">{rowValue(row, lang, t.included)}</span>
                        </>
                      ) : (
                        <span className="text-blue-dark">{rowValue(row, lang, t.included)}</span>
                      )}
                    </div>
                  );
                })}
                <div className="flex h-20 items-center justify-center border-t border-muted-light px-3">
                  <ChooseLook selected={isSelected} className="w-full max-w-40" />
                </div>
              </>
            )}
          </GridListItem>
        ))}
      </GridList>
    </div>
  );
}

/**
 * The packages are a grid list of selectable cards (table and phone cards
 * alike): one tab stop, arrow keys move between packages without choosing,
 * Enter, Space or a click chooses and moves on, and the "i" opens the details.
 * The chosen package stays selected while a downgrade waits for its answer.
 */
function packageSelection(selectedId: number | null, onChoose: (id: number) => void) {
  return {
    selectionMode: "single" as const,
    disallowEmptySelection: true,
    selectedKeys: selectedId === null ? [] : [selectedId],
    onSelectionChange: (keys: Selection) => {
      const [id] = keys === "all" ? [] : keys;
      if (typeof id === "number") {
        onChoose(id);
      }
    },
  };
}

/** "Wybierz" / "Wybrany" on a card that is itself the control. */
function ChooseLook({ selected, className }: { selected: boolean; className: string }) {
  return (
    <span aria-hidden className={`${chooseClass(selected)} ${className}`}>
      <ChooseFace selected={selected} />
    </span>
  );
}

/**
 * A package's price, the same in the table head and on the phone cards. The
 * whole rental leads ("297 zł", "brutto za 3 dni"), with no plus: it is the
 * package's price, not the difference to the one chosen. The car list, the
 * summary and the phone bar count it the same way, so the total never jumps;
 * the regular total is struck through during a promotion, and the per-day (or
 * per-month) price sits small below. A one-time fee shows once; a free package
 * reads "W cenie", over two empty lines.
 */
function PackagePrice({ option, period }: { option: ProtectionOption; period: string | null }) {
  const t = useMessages().protection;
  const lang = useLang();
  const whole = period ?? t.wholeRental;
  if (!option.price) {
    return (
      <div className="flex flex-col items-center text-center">
        <p className="text-2xl font-bold text-green-medium">{t.included}</p>
        {/* Empty lines as tall as a paid package's, so the cards' prices line up. */}
        <p aria-hidden className="text-xs font-semibold">&nbsp;</p>
        <p aria-hidden className="text-xxs">&nbsp;</p>
      </div>
    );
  }
  const total = option.oneTime ? option.price : option.totalPrice;
  if (total === null) {
    return (
      <div className="flex flex-col items-center text-center">
        <p className="text-2xl font-bold text-blue-medium">{formatMoney(lang, option.price)}</p>
        <p className="text-xs font-semibold text-muted-dark">
          {t.gross} {option.unit === "month" ? t.perMonth : t.perDay}
        </p>
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center text-center">
      <p className="flex flex-wrap items-baseline justify-center gap-x-1.5">
        {option.regularTotalPrice && option.regularTotalPrice > total ? <s className="text-sm text-muted-dark">{formatMoney(lang, option.regularTotalPrice)}</s> : null}
        <span className="text-2xl font-bold text-blue-medium">{formatMoney(lang, total)}</span>
      </p>
      <p className="text-xs font-semibold text-muted-dark">
        {t.gross} {option.oneTime ? t.oneTime : whole}
      </p>
      {option.oneTime ? null : (
        <p className="text-xxs text-muted-dark">
          {formatMoney(lang, option.price)} {option.unit === "month" ? t.perMonth : t.perDay}
        </p>
      )}
    </div>
  );
}

/**
 * Phones: the packages as a list that opens one at a time (React Aria Disclosure), in the table's colours:
 * the chosen package framed green, the recommended one blue with its tab on top. The closed row shows the
 * shield, the name with its "i" and the price; open, the covers and "Wybierz", which chooses and goes on
 * like the table.
 * It opens on the chosen package, else the recommended one.
 */
function ProtectionAccordion({
  options,
  period,
  selectedId,
  onChoose,
}: {
  options: ProtectionOption[];
  period: string | null;
  selectedId: number | null;
  onChoose: (id: number) => void;
}) {
  const t = useMessages().protection;
  const lang = useLang();
  const opened = options.find((option) => option.id === selectedId) ?? options.find((option) => option.recommended) ?? options[0];
  return (
    <DisclosureGroup defaultExpandedKeys={[String(opened.id)]} className="flex flex-col gap-3 md:hidden" aria-labelledby="protection-title">
      {options.map((option) => {
        const selected = option.id === selectedId;
        const headingId = `protection-${option.id}`;
        return (
          <Disclosure
            key={option.id}
            id={String(option.id)}
            className={`relative rounded-card bg-white transition-shadow duration-200 ease-out motion-reduce:transition-none ${
              selected ? "ring-2 ring-green-medium" : option.recommended ? "ring-2 ring-blue-medium" : "ring-1 ring-line"
            } ${option.recommended ? "mt-7" : ""}`}
          >
            {({ isExpanded }) => (
              <>
                {option.recommended ? (
                  // As in the table: a tab on the frame's top edge, in the frame's colour.
                  <span
                    className={`absolute inset-x-6 bottom-[calc(100%+1px)] flex min-h-7 items-center justify-center rounded-t-xl px-2 py-1 text-center text-xxs leading-tight font-bold text-white ${
                      selected ? "bg-go-strong" : "bg-blue-medium"
                    }`}
                  >
                    {t.recommended}
                  </span>
                ) : null}
                {/* The whole row opens the package (the trigger's ::after covers it); the "i" sits above, as its own button. */}
                <div className="group relative flex min-h-18 items-center gap-3 px-4 py-3">
                  <Shield option={option} size="row" />
                  <Heading level={3} className="m-0 flex min-w-0 flex-1 items-center gap-1 text-sm font-semibold text-blue-dark">
                    <Button
                      slot="trigger"
                      id={headingId}
                      className="cursor-pointer text-left outline-none after:absolute after:inset-0 after:rounded-card data-focus-visible:after:ring-2 data-focus-visible:after:ring-blue-medium data-focus-visible:after:ring-inset"
                    >
                      {option.name}
                    </Button>
                    {option.description ? (
                      <span className="relative z-10">
                        <DescriptionButton title={option.name} description={option.description} tone="light" />
                      </span>
                    ) : null}
                  </Heading>
                  <RowPrice option={option} period={period} />
                  <span aria-hidden className={roundIconClass(isExpanded)}>
                    <ChevronDown
                      className={`size-4 transition-transform duration-150 ease-out-soft motion-reduce:transition-none ${isExpanded ? "rotate-180" : ""}`}
                    />
                  </span>
                </div>
                <DisclosurePanel>
                  <div className="flex flex-col gap-4 px-4 pb-4">
                    <dl className="flex flex-col border-t border-muted-light text-sm">
                      {option.rows.map((row) => (
                        <div key={row.key} className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-muted-light py-2.5">
                          <dt className="text-blue-dark/80">{t.rows[row.key]}</dt>
                          <dd className={`flex items-center gap-1 text-right font-semibold ${row.covered ? "text-green-medium" : "text-blue-dark"}`}>
                            {row.covered ? (
                              <>
                                <Check className="size-5" aria-hidden />
                                <span className="sr-only">{rowValue(row, lang, t.included)}</span>
                              </>
                            ) : (
                              rowValue(row, lang, t.included)
                            )}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <Button
                      onPress={() => onChoose(option.id)}
                      aria-describedby={headingId}
                      className={`${chooseClass(selected)} w-full outline-none data-focus-visible:ring-2 data-focus-visible:ring-blue-medium data-focus-visible:ring-offset-2`}
                    >
                      <ChooseFace selected={selected} />
                    </Button>
                  </div>
                </DisclosurePanel>
              </>
            )}
          </Disclosure>
        );
      })}
    </DisclosureGroup>
  );
}

/** The closed row's price: the whole rental (or "W cenie"), and what it is for, right-aligned. */
function RowPrice({ option, period }: { option: ProtectionOption; period: string | null }) {
  const t = useMessages().protection;
  const lang = useLang();
  if (!option.price) {
    return <span className="shrink-0 text-base font-bold text-green-medium">{t.included}</span>;
  }
  const total = option.oneTime ? option.price : option.totalPrice;
  return (
    <span className="flex shrink-0 flex-col items-end text-right">
      <span className="text-base font-bold text-blue-medium">{formatMoney(lang, total ?? option.price)}</span>
      <span className="text-xxs text-muted-dark">
        {t.gross}{" "}
        {total === null ? (option.unit === "month" ? t.perMonth : t.perDay) : option.oneTime ? t.oneTime : (period ?? t.wholeRental)}
      </span>
    </span>
  );
}

const TIER_COLORS: Record<ProtectionTier, string> = {
  bronze: "text-[#9b5a66]",
  silver: "text-[#8a939c]",
  gold: "text-[#c9a227]",
};

/** The shield picture from RentCarSoft; a coloured lucide shield when there is none. */
function Shield({ option, size = "large" }: { option: ProtectionOption; size?: "large" | "small" | "row" }) {
  const box = size === "large" ? "size-36" : size === "small" ? "size-20" : "size-11";
  if (option.image) {
    return (
      <span className={`relative block shrink-0 ${box}`}>
        <Image src={option.image} alt="" fill sizes={size === "large" ? "144px" : size === "small" ? "80px" : "44px"} className="object-contain" />
      </span>
    );
  }
  return (
    <ShieldCheck
      className={`${size === "large" ? "size-28" : size === "small" ? "size-16" : "size-10"} shrink-0 ${TIER_COLORS[option.tier]}`}
      strokeWidth={1.25}
      aria-hidden
    />
  );
}
