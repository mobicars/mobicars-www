"use client";

import { Suspense, use, useRef, useState, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { CalendarPlus, Check, LoaderCircle, ShieldCheck } from "lucide-react";

import { useSeen } from "@/components/analytics/use-seen";
import { ConfirmQuestion } from "@/components/reservation/dialog-parts";
import { formatDayCount, formatMoney } from "@/components/reservation/format";
import { currentHrefWith } from "@/components/reservation/url";
import { buttonClass } from "@/components/ui/button";
import { fill } from "@/i18n/fill";
import { useLang } from "@/i18n/lang-context";
import { useMessages } from "@/i18n/messages-context";
import { track, type EventParams } from "@/lib/analytics/track";
import type { ExtensionHint } from "@/lib/reservation/extend";
import { rowValue, type ProtectionOption } from "@/lib/reservation/protection";
import { QUERY_KEYS } from "@/lib/reservation/search";

/**
 * Small, honest upsells on the booking steps. Each one asks first, then
 * changes the URL; the page then quotes again, so every price shown after the
 * change is RentCarSoft's.
 */

const promiseIds = new WeakMap<object, number>();
let lastPromiseId = 0;

/**
 * `ExtendHint` for a hint still being quoted: the step shows without waiting
 * for its two extra quotes, and the card appears once they arrive. Each new
 * promise (a new server render) gets a fresh boundary, so a navigation never
 * waits for the hint either. Meanwhile the card's place is kept (the page
 * passes a promise only when a cheaper band is within reach), so the packages
 * below do not jump when it arrives.
 */
export function ExtendHintSlot({
  hint,
  currentDays,
  className,
}: {
  hint: Promise<ExtensionHint | null>;
  currentDays: number | null;
  className?: string;
}) {
  if (!promiseIds.has(hint)) {
    promiseIds.set(hint, ++lastPromiseId);
  }
  return (
    <Suspense key={promiseIds.get(hint)} fallback={currentDays ? <ExtendHintPlaceholder currentDays={currentDays} className={className} /> : null}>
      <ResolvedExtendHint hint={hint} currentDays={currentDays} className={className} />
    </Suspense>
  );
}

function ResolvedExtendHint({
  hint,
  currentDays,
  className,
}: {
  hint: Promise<ExtensionHint | null>;
  currentDays: number | null;
  className?: string;
}) {
  // A refresh in development can hand over the settled value instead of the promise.
  const value = isThenable(hint) ? use(hint) : (hint as ExtensionHint | null);
  if (!value || !currentDays) {
    return null;
  }
  const card = <ExtendHint hint={value} currentDays={currentDays} />;
  return className ? <div className={className}>{card}</div> : card;
}

/**
 * The same card with stand-in numbers and its content hidden: the hint's own
 * height at every width (the text wraps the same way), a quiet pulse instead
 * of words. Hidden from screen readers and from the keyboard.
 */
function ExtendHintPlaceholder({ currentDays, className }: { currentDays: number; className?: string }) {
  const stand: ExtensionHint = { addDays: 1, days: currentDays + 1, dailyBefore: 125.1, dailyAfter: 95.2, end: "", extraCost: 25.5 };
  return (
    <div aria-hidden inert className={`animate-pulse motion-reduce:animate-none [&_aside>*]:invisible ${className ?? ""}`.trim()}>
      <ExtendHint hint={stand} currentDays={currentDays} placeholder />
    </div>
  );
}

function isThenable(value: unknown): value is Promise<ExtensionHint | null> {
  return typeof (value as { then?: unknown } | null)?.then === "function";
}

/** "Weź 4 dni zamiast 3": the next price band is a day or two away (see `extensionHint`). */
export function ExtendHint({ hint, currentDays, placeholder = false }: { hint: ExtensionHint; currentDays: number; placeholder?: boolean }) {
  const t = useMessages().booking.extend;
  const lang = useLang();
  const days = formatDayCount(lang, hint.days);
  const about: EventParams = { upsell_type: "longer_rental", from_days: currentDays, to_days: hint.days, price_difference: hint.extraCost, price_unit: "rental" };

  return (
    <NudgeCard
      about={placeholder ? null : about}
      icon={<CalendarPlus className="size-6" strokeWidth={1.75} aria-hidden />}
      title={fill(t.title, { days, current: formatDayCount(lang, currentDays) })}
      action={
        <NudgeAction
          about={about}
          label={fill(t.button, { days })}
          pendingLabel={t.extending}
          question={fill(t.confirmTitle, { days })}
          href={() => currentHrefWith({ [QUERY_KEYS.end]: hint.end })}
        />
      }
    >
      {fill(t.text, { before: formatMoney(lang, hint.dailyBefore), after: formatMoney(lang, hint.dailyAfter) })}{" "}
      <span className="font-semibold text-green-dark">
        {hint.extraCost > 0 ? fill(t.cost, { cost: formatMoney(lang, hint.extraCost) }) : t.free}
      </span>
    </NudgeCard>
  );
}

/**
 * The best package, offered once more on the extras step to someone who chose
 * a lesser one: the price difference per day (or month) and what it adds.
 */
export function ProtectionUpgrade({ from, to }: { from: ProtectionOption; to: ProtectionOption }) {
  const messages = useMessages();
  const t = messages.extras.upgrade;
  const rows = messages.protection.rows;
  const lang = useLang();
  // Covers the better package pays in full where the chosen one does not.
  const gains = to.rows.filter(
    (row) => row.covered && !from.rows.some((other) => other.key === row.key && other.covered),
  );
  const difference = Math.round(((to.price ?? 0) - (from.price ?? 0)) * 100) / 100;
  // The difference is per day (or month) here, as the card shows it.
  const about: EventParams = {
    upsell_type: "protection",
    from_id: from.id,
    from_name: from.name,
    to_id: to.id,
    to_name: to.name,
    price_difference: difference,
    price_unit: to.unit,
  };

  return (
    <NudgeCard
      about={about}
      icon={<ShieldCheck className="size-6" strokeWidth={1.75} aria-hidden />}
      title={fill(t.title, { name: to.name })}
      action={
        <NudgeAction
          about={about}
          label={fill(t.button, { name: to.name })}
          pendingLabel={t.changing}
          question={fill(t.confirmTitle, { name: to.name })}
          confirmLabel={messages.upsell.confirmProtection}
          href={() => currentHrefWith({ [QUERY_KEYS.protection]: String(to.id) })}
        />
      }
    >
      <span className="font-semibold text-green-dark">
        {fill(t.price, { price: formatMoney(lang, difference), unit: to.unit === "month" ? t.perMonth : t.perDay })}
      </span>
      {gains.length > 0 ? (
        <span className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1">
          <span className="sr-only">{t.gains}</span>
          {gains.map((row) => (
            <span key={row.key} className="flex items-center gap-1">
              <Check className="size-3.5 shrink-0 text-green-medium" aria-hidden />
              {rows[row.key]}: {rowValue(row, lang, messages.protection.included)}
            </span>
          ))}
        </span>
      ) : null}
    </NudgeCard>
  );
}

/** The card's button: asks `question`, then moves to `href()` (read on confirm, so it keeps the latest URL). */
function NudgeAction({
  about,
  label,
  pendingLabel,
  question,
  confirmLabel,
  href,
}: {
  /** The offer, for analytics. */
  about: EventParams;
  label: string;
  pendingLabel: string;
  question: string;
  /** The dialog's yes button; the shared "Tak, zmień" without it. */
  confirmLabel?: string;
  href: () => string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [asking, setAsking] = useState(false);

  return (
    <>
      <button
        type="button"
        disabled={pending}
        onClick={() => {
          track("upsell_open", about);
          setAsking(true);
        }}
        className={buttonClass("success", "md", "w-full sm:w-auto")}
      >
        {pending ? <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" aria-hidden /> : null}
        {pending ? pendingLabel : label}
      </button>
      <ConfirmQuestion
        open={asking}
        title={question}
        confirmLabel={confirmLabel}
        onCancel={() => {
          track("upsell_dismiss", about);
          setAsking(false);
        }}
        onConfirm={() => {
          track("upsell_accept", about);
          setAsking(false);
          startTransition(() => router.replace(href(), { scroll: false }));
        }}
      />
    </>
  );
}

function NudgeCard({
  about,
  icon,
  title,
  action,
  children,
}: {
  /** The offer, for analytics; `null` for a stand-in that nobody sees. */
  about: EventParams | null;
  icon: ReactNode;
  title: string;
  action: ReactNode;
  children: ReactNode;
}) {
  const card = useRef<HTMLElement>(null);
  useSeen(card, () => {
    if (about) {
      track("upsell_view", about);
    }
  });
  return (
    <aside ref={card} className="flex flex-col gap-4 rounded-card border border-green-medium/40 bg-green-light/40 p-4 sm:flex-row sm:items-center sm:p-5">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-green-medium">
        {icon}
      </span>
      <div className="min-w-0 flex-1 text-sm text-blue-dark/80">
        <p className="text-base font-semibold text-blue-dark">{title}</p>
        <p className="flex flex-col">{children}</p>
      </div>
      {action}
    </aside>
  );
}
