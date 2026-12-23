"use client";

import type { Ref } from "react";
import { CircleAlert, Search, type LucideIcon } from "lucide-react";

import { PendingIcon } from "@/components/ui/pending-icon";
import { useMessages } from "@/i18n/messages-context";
import type { PickupPlace } from "@/lib/reservation/places";
import type { SearchDraft, SearchField } from "@/lib/reservation/search";

export const fieldHover =
  "transition-colors duration-200 ease-out hover:bg-[color-mix(in_srgb,var(--color-blue-dark)_4%,white)] motion-reduce:transition-none";

/**
 * A field the last search attempt rejected: a red tint, no ring. An inset ring is cut by the bar's
 * rounded corners (the stacked card and the desktop pill); the warning icon in place of the field's
 * own (`FieldIcon`) and the message under the form say it without relying on colour alone.
 */
export const invalidField = "data-invalid:bg-red-50 data-invalid:hover:bg-red-50";

/**
 * Keyboard focus: a ring drawn on a rounded inner frame (`::after`), not on the field's edge. An inset ring on
 * the edge is cut by the bar's rounded corners; this one stays clear of them, rounded in the stacked card and a
 * pill in the desktop bar, like the bar itself.
 */
const focusFrame =
  "relative after:pointer-events-none after:absolute after:inset-1 after:rounded-xl focus-visible:after:ring-2 @5xl:after:inset-1.5 @5xl:after:rounded-full";
export const fieldFocus = `${focusFrame} focus-visible:after:ring-blue-medium`;

/** The field's icon, or a red warning icon while the field is invalid. */
export function FieldIcon({ icon: Icon, invalid }: { icon: LucideIcon; invalid: boolean }) {
  const Shown = invalid ? CircleAlert : Icon;
  return <Shown className={`size-5 shrink-0 ${invalid ? "text-red-600" : "text-blue-medium"}`} strokeWidth={1.75} aria-hidden />;
}

/** One white cell of the search bar: icon, small label, bold value. */
export function BarField({
  icon: Icon,
  label,
  value,
  onClick,
  invalid = false,
  buttonRef,
  className = "",
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  onClick: () => void;
  invalid?: boolean;
  buttonRef?: Ref<HTMLButtonElement>;
  className?: string;
}) {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      data-invalid={invalid || undefined}
      className={`group flex min-h-16 w-full min-w-0 cursor-pointer items-center gap-3 border-blue-medium bg-white px-4 py-3 text-left outline-none @5xl:px-5 ${fieldFocus} ${fieldHover} ${invalidField} ${className}`}
    >
      <FieldIcon icon={Icon} invalid={invalid} />
      <span className="min-w-0">
        <span className="block truncate text-xs text-blue-dark/75 group-data-invalid:text-red-700">
          {label}
        </span>
        <span className="block truncate text-xs font-bold text-blue-dark">{value}</span>
      </span>
    </button>
  );
}

/** Props every term bar takes from `ReservationPicker`. */
export type TermBarProps = {
  places: PickupPlace[];
  draft: SearchDraft;
  onChange: (patch: Partial<SearchDraft>) => void;
  invalid: ReadonlySet<SearchField>;
  /** Ref for the button of a field, so the picker can focus the first invalid one. */
  fieldRef: (field: SearchField) => Ref<HTMLButtonElement>;
  /** The search was sent and its page is on its way. */
  opening: boolean;
};

/** Submits the picker form. Sits in the last cell of each bar. Spins until the results page shows. */
export function SearchButton({ opening }: { opening: boolean }) {
  const texts = useMessages().search;
  return (
    <div className="bg-blue-medium @lg:col-span-2 @5xl:col-span-1">
      <button
        type="submit"
        aria-busy={opening || undefined}
        className={`flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 bg-blue-medium px-5 text-sm font-bold text-white outline-none transition-colors duration-200 ease-out hover:bg-blue-dark motion-reduce:transition-none @5xl:h-full @5xl:px-6 ${focusFrame} focus-visible:after:ring-white`}
      >
        <PendingIcon icon={Search} pending={opening} className="size-5" />
        {texts.submit}
      </button>
    </div>
  );
}
