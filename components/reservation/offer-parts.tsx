"use client";

import { BadgePercent, Check, Flame, Fuel, LoaderCircle, Settings2, Users, type LucideIcon } from "lucide-react";

import Image from "next/image";
import { createContext, useContext, type ReactNode } from "react";

import { formatDayCount, formatMoney } from "@/components/reservation/format";
import { buttonClass } from "@/components/ui/button";
import { intlLocales, type Lang } from "@/i18n/config";
import { fill } from "@/i18n/fill";
import { useLang } from "@/i18n/lang-context";
import { useMessages } from "@/i18n/messages-context";
import { plural } from "@/i18n/plural";
import type { OfferCard, PlaceFees } from "@/lib/reservation/offers";
import type { ReservationTerm } from "@/lib/reservation/search";

/** Pieces shared by the car tile (monthly grid) and the segment row (daily list). */

/**
 * The search's place fees (delivery, collection, one-way), the same for every
 * car of a daily list. `OfferList` provides them; daily card prices include
 * them and say how much, so the total does not jump on the next step.
 */
export const PlaceFeesContext = createContext<PlaceFees | null>(null);

/** A daily total with the place fees added, rounded to the grosz like the quote. */
function withFees(amount: number, fees: PlaceFees | null): number {
  return fees ? Math.round((amount + fees.total) * 100) / 100 : amount;
}

/** "w tym podstawienie 158 zł" under a daily price that includes the place fees. */
function FeesNote({ fees }: { fees: PlaceFees | null }) {
  const lang = useLang();
  const { cars } = useMessages();
  return fees ? (
    <p className="text-xxs text-muted-dark">
      {fill(fees.atAddress ? cars.placeFeesAddress : cars.placeFees, { amount: formatMoney(lang, fees.total) })}
    </p>
  ) : null;
}

/** Seats, gearbox and fuel in one row: icons carry the meaning, so seats is just the number. */
export function SpecList({ offer, className = "" }: { offer: OfferCard; className?: string }) {
  const lang = useLang();
  const { cars } = useMessages();
  // `seats` is the API's text; a non-number still gets the general form.
  const seats = offer.seats ? `${offer.seats} ${plural(lang, Number(offer.seats), cars.seats)}` : undefined;
  return (
    <ul className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-blue-dark/80 ${className}`}>
      <Spec icon={Users} value={offer.seats} label={seats} />
      <Spec icon={Settings2} value={offer.transmission} />
      <Spec icon={Fuel} value={offer.fuelType} />
    </ul>
  );
}

/**
 * True while a choice just made is opening the next step: the chosen button
 * then spins in place of its tick (`ChooseFace`).
 */
export const ChoiceOpeningContext = createContext(false);

/** Choose / chosen, with an empty or a ticked square. */
export function ChooseButton({
  selected,
  onClick,
  className = "",
  describedBy,
}: {
  selected: boolean;
  onClick: () => void;
  className?: string;
  /** Id of what is chosen (e.g. the package's heading), so "Wybierz" says what it picks. */
  describedBy?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-describedby={describedBy}
      onClick={onClick}
      className={`${chooseClass(selected)} ${className}`}
    >
      <ChooseFace selected={selected} />
    </button>
  );
}

/**
 * Monthly list, in place of "Wybierz": opens the car's own step, where "Dalej" chooses it, as on the old site.
 */
export function DetailsButton({ name, selected, onClick, className = "" }: { name: string; selected: boolean; onClick: () => void; className?: string }) {
  const { cars } = useMessages();
  const opening = useContext(ChoiceOpeningContext) && selected;
  return (
    <button type="button" onClick={onClick} aria-busy={opening || undefined} className={`${buttonClass("primary")} ${className}`}>
      {opening ? <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" aria-hidden /> : null}
      {cars.details}
      <span className="sr-only"> {name}</span>
    </button>
  );
}

/** The look of `ChooseButton`, for a control that is not a button (the zone radios). */
export function chooseClass(selected: boolean): string {
  return buttonClass(selected ? "success" : "primary");
}

export function ChooseFace({ selected }: { selected: boolean }) {
  const { cars } = useMessages();
  const opening = useContext(ChoiceOpeningContext) && selected;
  return (
    <>
      {opening ? (
        <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" aria-hidden />
      ) : selected ? (
        <Check className="size-4" aria-hidden />
      ) : null}
      {selected ? cars.chosen : cars.choose}
    </>
  );
}

function Spec({ icon: Icon, value, label }: { icon: LucideIcon; value: string | null; label?: string }) {
  if (!value) {
    return null;
  }
  return (
    <li className="flex min-w-0 items-center gap-1">
      <Icon className="size-4 shrink-0 text-blue-medium" strokeWidth={1.75} aria-hidden />
      {/* A bare "4" next to the people icon; screen readers still hear "4 seats". */}
      {label ? (
        <>
          <span aria-hidden>{value}</span>
          <span className="sr-only">{label}</span>
        </>
      ) : (
        <span className="min-w-0 break-words">{value}</span>
      )}
    </li>
  );
}

/**
 * The promotion lowers this price. The office also uses RentCarSoft promotions to
 * raise prices (Christmas 2026: 497 zł → 708,90 zł): such a price is never called a
 * promotion, nor green, nor next to a lower one struck through (`RaisedPriceLine`).
 */
function isCheaper(offer: OfferCard): boolean {
  return offer.regularTotalPrice !== null && offer.totalPrice !== null && offer.regularTotalPrice > offer.totalPrice;
}

/** VAT rate used to show the net monthly price, as on the old site. */
const VAT = 1.23;

export function Price({ offer, term }: { offer: OfferCard; term: ReservationTerm }) {
  const lang = useLang();
  const { cars } = useMessages();
  const fees = useContext(PlaceFeesContext);
  // Only a real deposit is worth a line; "Bez kaucji" was noise.
  const deposit = offer.deposit ? (
    <p className="text-xxs text-muted-dark">{fill(cars.deposit, { amount: formatMoney(lang, offer.deposit) })}</p>
  ) : null;
  if (term === "long") {
    if (offer.monthlyPrice === null) {
      return <p className="text-xs text-muted-dark">{cars.priceLater}</p>;
    }
    return (
      <div className="min-w-0">
        <p className="text-xl font-bold text-blue-dark">
          {formatMoney(lang, offer.monthlyPrice)}
          <span className="text-xs font-semibold"> {cars.perMonth}</span>
        </p>
        <p className="text-xxs text-muted-dark">{fill(cars.net, { amount: formatMoney(lang, offer.monthlyPrice / VAT) })}</p>
        {deposit}
      </div>
    );
  }
  if (offer.totalPrice === null) {
    return <p className="text-xs text-muted-dark">{cars.priceLater}</p>;
  }
  return (
    <div className="min-w-0">
      {offer.regularTotalPrice !== null && isCheaper(offer) ? (
        <p className="text-xs text-muted-dark">
          <span className="sr-only">{cars.regularPrice} </span>
          <s>{formatMoney(lang, withFees(offer.regularTotalPrice, fees))}</s>
        </p>
      ) : null}
      <p className={`text-xl font-bold whitespace-nowrap ${isCheaper(offer) ? "text-green-medium" : "text-blue-dark"}`}>
        {isCheaper(offer) ? <span className="sr-only">{cars.promoPrice} </span> : null}
        {formatMoney(lang, withFees(offer.totalPrice, fees))}
        <DaysSuffix days={offer.days} />
      </p>
      <FeesNote fees={fees} />
      {deposit}
    </div>
  );
}

/** " / 2 dni" after a total: the price is for the whole rental. */
function DaysSuffix({ days }: { days: number | null }) {
  const lang = useLang();
  return days ? <span className="text-xs font-semibold text-muted-dark"> / {formatDayCount(lang, days)}</span> : null;
}

/**
 * The promotion on its own row right above the price, after a divider, in
 * every car view (above, so price and button line up across cards): a green icon, the name and when it ends, no background. The
 * old site said "Cena obowiązuje przy odbiorze auta do 2026-12-17 20:00:00";
 * this reads "−10% · Jesień z Mobicars", then "przy odbiorze do 15 grudnia".
 */
export function PromotionLine({
  offer,
  divider = true,
  className = "",
}: {
  offer: OfferCard;
  /** Line above it; off where the container already draws one. */
  divider?: boolean;
  className?: string;
}) {
  const lang = useLang();
  const { cars } = useMessages();
  if (!offer.promotion) {
    return null;
  }
  if (!isCheaper(offer)) {
    return <RaisedPriceLine name={offer.promotion.name} divider={divider} className={className} />;
  }
  const endsAt = promotionEnd(lang, offer.promotion.endsAt);
  const percent = discountPercent(offer);
  // RentCarSoft names promotions in Polish only, whatever `lang` asks for
  // ("Jesień z Mobicars" on /en), so other languages show the generic word.
  const name = lang === "pl" ? (offer.promotion.name ?? cars.promotion) : cars.promotion;
  return (
    <p
      className={`flex items-start gap-1.5 text-xs leading-snug text-blue-dark ${
        divider ? "border-t border-muted-light pt-3" : ""
      } ${className}`}
    >
      <BadgePercent className="mt-px size-4 shrink-0 text-green-medium" aria-hidden />
      <span className="min-w-0">
        <span className="block font-bold">
          {percent ? `${fill(cars.promotionDiscount, { percent })} · ${name}` : name}
        </span>
        {/* Its own line and never split, so "przy odbiorze do 6 listopada" is read in one piece. */}
        {endsAt ? (
          <span className="block whitespace-nowrap text-muted-dark">{fill(cars.promotionUntil, { date: endsAt })}</span>
        ) : null}
      </span>
    </p>
  );
}

/**
 * In a promotion's place when it raises the price: only the office's own words, in red ("ostatnie auta na święta!").
 * Nothing in other languages (RentCarSoft has the name in Polish only) or when the name itself speaks of a discount.
 */
function RaisedPriceLine({ name, divider, className }: { name: string | null; divider: boolean; className: string }) {
  const lang = useLang();
  if (lang !== "pl" || !name || /promo|rabat|zniżk|obniżk|taniej|okazj|%/i.test(name)) {
    return null;
  }
  return (
    <p
      className={`flex items-start gap-1.5 text-xs leading-snug font-bold text-red-700 ${
        divider ? "border-t border-muted-light pt-3" : ""
      } ${className}`}
    >
      <Flame className="mt-px size-4 shrink-0" aria-hidden />
      <span className="min-w-0">{name}</span>
    </p>
  );
}

/**
 * The promotion's last pickup day without the hour ("6 listopada"), as the
 * client asked: the old "do 2026-11-06 23:55:00" read like a deadline to book.
 * The year shows only when it is not the current one.
 */
function promotionEnd(lang: Lang, value: string | null): string | null {
  const match = value?.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) {
    return null;
  }
  const [, year, month, day] = match.map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  const withYear = year !== new Date().getFullYear();
  return new Intl.DateTimeFormat(intlLocales[lang], {
    day: "numeric",
    month: "long",
    ...(withYear ? { year: "numeric" } : {}),
    timeZone: "UTC",
  }).format(date);
}

/** Whole percent off the struck-through total, or null when there is nothing to compare. */
function discountPercent(offer: OfferCard): number | null {
  const regular = offer.regularTotalPrice;
  const price = offer.totalPrice;
  if (!regular || price === null || price >= regular) {
    return null;
  }
  const percent = Math.round(((regular - price) / regular) * 100);
  return percent > 0 ? percent : null;
}

/** The price a card leads with: the whole rental by the day, or one month. */
export function priceOf(offer: OfferCard, term: ReservationTerm): number | null {
  return term === "long" ? offer.monthlyPrice : offer.totalPrice;
}


/**
 * Phone layout of a car or class: photo on the left, name and key specs on the
 * right, price and "Wybierz" in one row below. About 170px tall, so a phone
 * shows four or five at once instead of one.
 */
export function CompactOfferCard({
  offer,
  term,
  title,
  subtitle,
  selected,
  highlighted = selected,
  onChoose,
  preload = false,
  children,
}: {
  offer: OfferCard;
  term: ReservationTerm;
  title: string;
  subtitle: ReactNode;
  selected: boolean;
  /** Green frame: the chosen car is in this card (a class may preview another one). */
  highlighted?: boolean;
  onChoose: () => void;
  /** The first card of the list: its photo is the page's largest paint. */
  preload?: boolean;
  /** Extra row, e.g. the other cars of a class. */
  children?: ReactNode;
}) {
  const lang = useLang();
  const { cars } = useMessages();
  const listFees = useContext(PlaceFeesContext);
  const fees = term === "short" ? listFees : null;
  const rent = priceOf(offer, term);
  const price = rent === null ? null : withFees(rent, fees);
  return (
    <article
      className={`flex flex-col gap-3 rounded-card border bg-white p-3 transition-[border-color,box-shadow] duration-200 ease-out motion-reduce:transition-none ${
        highlighted ? "border-green-medium ring-1 ring-green-medium" : "border-line"
      }`}
    >
      <div className="flex gap-3">
        <span className="relative block h-20 w-32 shrink-0 overflow-hidden rounded-control bg-surface">
          {offer.image ? (
            <Image src={offer.image.src} alt="" fill sizes="128px" preload={preload} className="object-contain" />
          ) : null}
          {/* No "Popularny" badge: on a photo this small it covers half the car. */}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <h3 className="font-semibold leading-snug text-blue-dark">{title}</h3>
          <p className="text-xs text-muted-dark">{subtitle}</p>
        </div>
      </div>
      {/* Full width under photo and name, so seats, gearbox and fuel fit one line. */}
      <SpecList offer={offer} />
      {children}
      {/* Above the price, so price and button stay the card's last row. */}
      {term === "short" ? <PromotionLine offer={offer} /> : null}
      <div className="flex items-center justify-between gap-3 border-t border-muted-light pt-3">
        {price === null ? (
          <p className="text-xs text-muted-dark">{cars.priceLater}</p>
        ) : (
          <div className="flex min-w-0 flex-col items-start gap-1">
            <p className="flex flex-wrap items-baseline gap-x-2">
              {term === "short" && offer.regularTotalPrice !== null && isCheaper(offer) ? (
                <s className="text-xxs text-muted-dark">
                  <span className="sr-only">{cars.regularPrice} </span>
                  {formatMoney(lang, withFees(offer.regularTotalPrice, fees))}
                </s>
              ) : null}
              <span className={`text-lg font-bold whitespace-nowrap ${term === "short" && isCheaper(offer) ? "text-green-medium" : "text-blue-dark"}`}>
                {formatMoney(lang, price)}
                {term === "long" ? <span className="text-xs font-semibold"> {cars.perMonth}</span> : <DaysSuffix days={offer.days} />}
              </span>
            </p>
            <FeesNote fees={fees} />
            {offer.deposit ? <p className="text-xxs text-muted-dark">{fill(cars.deposit, { amount: formatMoney(lang, offer.deposit) })}</p> : null}
          </div>
        )}
        {term === "long" ? (
          <DetailsButton name={offer.name} selected={selected} onClick={onChoose} />
        ) : (
          <ChooseButton selected={selected} onClick={onChoose} />
        )}
      </div>
    </article>
  );
}
