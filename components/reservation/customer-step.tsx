"use client";

import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Banknote, ChevronLeft } from "lucide-react";
import { FieldError, Label, TextArea, TextField as AriaTextField } from "react-aria-components";
import { toast } from "sonner";

import { ClientTypeTabs } from "@/components/auth/client-type-tabs";
import { CompanyFields } from "@/components/auth/company-fields";
import { PasswordField, TextField } from "@/components/auth/fields";
import { PhoneField } from "@/components/auth/phone-field";
import { SignedInNote } from "@/components/reservation/account-box";
import { useBookingAccount } from "@/components/reservation/booking-account";
import { formatMoney } from "@/components/reservation/format";
import {
  MobileSummaryBar,
  PriceLines,
  SummaryPanel,
  quotePrices,
  type SummaryAction,
  type TripSummary,
} from "@/components/reservation/summary";
import { PromoCode } from "@/components/reservation/promo-code";
import { currentHrefWith, restartCarChoice } from "@/components/reservation/url";
import { useBookingNavigation } from "@/components/reservation/use-booking-navigation";
import { useQuote } from "@/components/reservation/use-quote";
import { useLiveSearchQuery } from "@/components/reservation/use-search-query";
import { RichText } from "@/components/ui/rich-text";
import { PendingIcon } from "@/components/ui/pending-icon";
import type { Lang } from "@/i18n/config";
import { fill } from "@/i18n/fill";
import { useMessages } from "@/i18n/messages-context";
import { placeReservation, type PlaceReservationState } from "@/lib/reservation/actions";
import {
  CONSENTS,
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH,
  customerFromForm,
  validateCustomer,
  type ConsentName,
  type CustomerError,
  type CustomerField,
  type CustomerType,
} from "@/lib/reservation/customer";
import { track, trackEcommerce } from "@/lib/analytics/track";
import { CURRENCY, bookingParams, choiceParams, placeFees, quoteItems, termOfSearchQuery, useBookingStep } from "@/lib/reservation/analytics";
import type { OfferCard } from "@/lib/reservation/offers";
import { quoteQuery, type QuoteAccessory, type QuoteView } from "@/lib/reservation/quote";
import { QUERY_KEYS } from "@/lib/reservation/search";

/** The signed-in client's data, read on the server from their account. */
export type AccountPrefill = {
  type: CustomerType;
  firstName: string;
  lastName: string;
  companyName: string;
  vatNumber: string;
  email: string;
  phone: string;
  transferConsent: boolean;
};

const FORM_ID = "customer-form";

/**
 * Last step: the customer's data and the booking button. What was chosen is in the side
 * panel (`SummaryPanel`) or, below `lg`, in the bottom bar's "Szczegóły ceny".
 * A guest books as a new client and sets a password, as on the old site; a
 * signed-in client books as their account (type, name and email fixed, phone
 * editable). The form is checked here first and again by `placeReservation`,
 * which also re-quotes and refuses a total other than the one shown.
 */
export function CustomerStep({
  lang,
  searchQuery: serverSearchQuery,
  car,
  protection,
  addonIds,
  accessories,
  selectionQuery,
  kids,
  initialQuote,
  trip,
  airport,
  account,
}: {
  lang: Lang;
  searchQuery: string;
  car: OfferCard;
  protection: { id: number } | null;
  /** Protection and extras, as quoted. */
  addonIds: number[];
  accessories: QuoteAccessory[];
  /** `zone`, `extras` and `acc` as they stand in the URL. */
  selectionQuery: { zone: string | null; extras: string | null; acc: string | null };
  /** Ids of the children's extras, for analytics. */
  kids: number[];
  initialQuote: { request: string; quote: QuoteView | null };
  trip: TripSummary;
  /** Pickup at an airport: asks for the flight number. */
  airport: boolean;
  account: AccountPrefill | null;
}) {
  const searchQuery = useLiveSearchQuery(serverSearchQuery);
  const { go, going } = useBookingNavigation<"back" | "car">();
  const messages = useMessages();
  const t = messages.details;
  const fieldError = (code: CustomerError) => fill(t.errors[code], { count: MIN_PASSWORD_LENGTH });
  const quote = useQuote(quoteQuery(lang, searchQuery, car.id, addonIds, accessories), initialQuote);
  const [errors, setErrors] = useState<Partial<Record<CustomerField, CustomerError>>>({});
  /** The booking as it stands, without anything about the person. */
  function trackCheckout(event: string, params: Record<string, unknown> = {}) {
    const zone = Number(selectionQuery.zone) || null;
    trackEcommerce(
      event,
      {
        currency: CURRENCY,
        value: quote.quote?.total,
        coupon: new URLSearchParams(searchQuery).get(QUERY_KEYS.promo) ?? undefined,
        items: quoteItems(car, termOfSearchQuery(searchQuery), quote.quote ?? { lines: [] }),
      },
      {
        ...bookingParams(searchQuery),
        ...choiceParams({
          protectionId: protection?.id ?? null,
          zone,
          addons: addonIds.filter((id) => id !== protection?.id && id !== zone),
          accessories,
          kids,
        }),
        place_fees: placeFees(quote.quote ?? { lines: [] }),
        logged_in: account !== null,
        ...params,
      },
    );
  }
  useBookingStep("details", serverSearchQuery, car, () => trackCheckout("begin_checkout"));
  const [state, dispatch, pending] = useActionState<PlaceReservationState, FormData>(async (previous, data) => {
    const result = await placeReservation(previous, data);
    if (result) {
      track("booking_error", { reason: result.error, fields: Object.keys(result.fields ?? {}).join(",") || null });
      toast.error(t.submitErrors[result.error]);
      setErrors(result.fields ?? {});
      if (result.error === "price") {
        // The panel asks for the new price; the customer confirms it with another click.
        quote.retry();
      }
    }
    return result;
  }, null);
  const [type, setType] = useState<CustomerType>(account?.type ?? "individual");
  const [invoice, setInvoice] = useState(false);
  const [consents, setConsents] = useState<Record<ConsentName, boolean>>({
    regulations: false,
    standardTerms: false,
    privacyPolicy: false,
    transfer: account?.transferConsent ?? false,
  });
  const signedIn = account !== null;
  /** Also offered when "an account with these details exists". */
  const { openLogin } = useBookingAccount();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const found = validateCustomer(customerFromForm(data, account?.type ?? null), { signedIn, airport });
    setErrors(found);
    if (Object.keys(found).length > 0) {
      track("booking_form_error", { fields: Object.keys(found).join(",") });
      toast.error(t.submitErrors.invalid);
      // After the fields re-render with `aria-invalid`.
      window.setTimeout(() => form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus(), 0);
      return;
    }
    // Dispatched by hand, not through `action=`, so React does not reset the fields.
    trackCheckout("booking_submit", { customer_type: type });
    startTransition(() => dispatch(data));
  }

  /** Typing in a flagged field clears its message. */
  function clearError(name: string) {
    const field = (name.startsWith("consent-") ? "consents" : name) as CustomerField;
    if (errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
  }

  const ready = quote.quote !== null && !quote.loading && !quote.failed;
  const action: SummaryAction = {
    label: pending ? t.submitting : t.submit,
    form: ready ? FORM_ID : undefined,
    busy: pending,
    hint: ready ? undefined : t.waitingForPrice,
  };
  const prices = quotePrices(quote);
  const backToExtras = () => go("back", currentHrefWith({ [QUERY_KEYS.step]: "extras" }));
  const backToCars = () => go("car", restartCarChoice());
  const error = (field: CustomerField, hint?: ReactNode) =>
    errors[field] ? <span className="text-red-700">{fieldError(errors[field])}</span> : hint;
  const required = CONSENTS.filter((consent) => consent.required);
  const allRequired = required.every(({ name }) => consents[name]);
  const someRequired = required.some(({ name }) => consents[name]);
  // Some but not all ticked: "mixed", drawn as a dash and read out as partly checked.
  const checkAll = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (checkAll.current) {
      checkAll.current.indeterminate = someRequired && !allRequired;
    }
  }, [someRequired, allRequired]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="@container flex min-w-0 flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="customer-title" tabIndex={-1} data-step-heading className="text-title text-blue-dark outline-none">{t.title}</h2>
            {signedIn ? null : <p className="mt-1 text-sm text-muted-dark">{t.description}</p>}
          </div>
          <button
            type="button"
            onClick={backToExtras}
            className="flex cursor-pointer items-center gap-1 text-sm font-semibold text-blue-medium underline-offset-2 hover:underline"
          >
            <PendingIcon icon={ChevronLeft} pending={going === "back"} />
            {t.backToExtras}
          </button>
        </div>

        {/* Below `lg` the side panel is hidden: its code box goes here, and the retry when there is no price. */}
        <div className="rounded-card bg-blue-light p-5 lg:hidden">
          <PromoCode searchQuery={searchQuery} />
        </div>
        {prices.failed ? (
          <div className="rounded-card bg-white px-5 pb-5 ring-1 ring-line lg:hidden">
            <PriceLines prices={prices} />
          </div>
        ) : null}

        {/* One card: the signed-in note and the booking form. */}
        <section aria-labelledby="customer-title" className="flex flex-col gap-6 rounded-card bg-white p-5 ring-1 ring-line @xl:p-6">
          {account ? <SignedInNote email={account.email} /> : null}

        <form
          id={FORM_ID}
          noValidate
          onSubmit={submit}
          onChange={(event) => clearError((event.target as unknown as HTMLInputElement).name ?? "")}
          aria-labelledby="customer-title"
          className="flex flex-col gap-6"
        >
          <input type="hidden" name="lang" value={lang} />
          <input type="hidden" name="search" value={searchQuery} />
          <input type="hidden" name={QUERY_KEYS.offer} value={car.id} />
          {protection ? <input type="hidden" name={QUERY_KEYS.protection} value={protection.id} /> : null}
          {selectionQuery.zone ? <input type="hidden" name={QUERY_KEYS.zone} value={selectionQuery.zone} /> : null}
          {selectionQuery.extras ? <input type="hidden" name={QUERY_KEYS.extras} value={selectionQuery.extras} /> : null}
          {selectionQuery.acc ? <input type="hidden" name={QUERY_KEYS.accessories} value={selectionQuery.acc} /> : null}
          <input type="hidden" name="total" value={quote.quote?.total ?? ""} />

          <ClientTypeTabs
            legend={t.customerType}
            name="type"
            options={(["individual", "company"] as const).map((option) => ({ value: option, label: t[option] }))}
            value={type}
            onChange={setType}
            disabled={signedIn}
          />

          {type === "individual" ? (
            <div className="grid gap-4 @xl:grid-cols-2">
              <TextField
                label={`${t.firstName} *`}
                required
                name="firstName"
                autoComplete="given-name"
                maxLength={100}
                defaultValue={account?.firstName}
                disabled={signedIn}
                invalid={!!errors.firstName}
                hint={error("firstName")}
              />
              <TextField
                label={`${t.lastName} *`}
                required
                name="lastName"
                autoComplete="family-name"
                maxLength={100}
                defaultValue={account?.lastName}
                disabled={signedIn}
                invalid={!!errors.lastName}
                hint={error("lastName")}
              />
            </div>
          ) : (
            <CompanyFields
              labels={{ companyName: `${t.companyName} *`, vatNumber: `${t.vatNumber} *` }}
              defaults={{ companyName: account?.companyName, vatNumber: account?.vatNumber }}
              invalid={{
                companyName: !!errors.companyName,
                vatNumber: !!errors.vatNumber,
                companyAddress: !!errors.companyAddress,
                companyPostalCode: !!errors.companyPostalCode,
                companyCity: !!errors.companyCity,
              }}
              hints={{
                companyName: error("companyName"),
                vatNumber: errors.vatNumber ? error("vatNumber") : undefined,
                companyAddress: error("companyAddress"),
                companyPostalCode: error("companyPostalCode"),
                companyCity: error("companyCity"),
              }}
              locked={signedIn}
              gridClass="grid gap-4 @xl:grid-cols-2"
            >
              <TextField
                label={`${t.contactPerson} *`}
                required
                name="contactPerson"
                autoComplete="name"
                maxLength={200}
                className="col-span-full"
                invalid={!!errors.contactPerson}
                hint={error("contactPerson", t.contactPersonHint)}
              />
            </CompanyFields>
          )}

          <div className="grid gap-4 @xl:grid-cols-2">
            <TextField
              label={`${t.email} *`}
              required
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              defaultValue={account?.email}
              disabled={signedIn}
              invalid={!!errors.email}
              hint={error("email")}
            />
            <div className="flex flex-col gap-1.5">
              <PhoneField
                lang={lang}
                label={`${t.phone} *`}
                name="phone"
                defaultValue={account?.phone || undefined}
                required
                invalid={!!errors.phone}
                errorId={errors.phone ? "phone-error" : undefined}
              />
              {errors.phone ? (
                <span id="phone-error" className="text-xs text-red-700">
                  {fieldError(errors.phone)}
                </span>
              ) : null}
            </div>
          </div>

          {signedIn ? null : (
            <div className="flex flex-col gap-2">
              <div className="grid gap-4 @xl:grid-cols-2">
                <PasswordField
                  label={`${t.password} *`}
                  required
                  name="password"
                  autoComplete="new-password"
                  minLength={MIN_PASSWORD_LENGTH}
                  maxLength={MAX_PASSWORD_LENGTH}
                  invalid={!!errors.password}
                  hint={error("password", fill(t.passwordMin, { count: MIN_PASSWORD_LENGTH }))}
                  showLabel={messages.account.login.showPassword}
                  hideLabel={messages.account.login.hidePassword}
                />
                <PasswordField
                  label={`${t.confirm} *`}
                  required
                  name="confirm"
                  autoComplete="new-password"
                  maxLength={MAX_PASSWORD_LENGTH}
                  invalid={!!errors.confirm}
                  hint={error("confirm")}
                  showLabel={messages.account.login.showPassword}
                  hideLabel={messages.account.login.hidePassword}
                />
              </div>
              <p className="text-xs text-muted-dark">{t.passwordHint}</p>
            </div>
          )}

          {type === "individual" ? (
            <div className="flex flex-col gap-3">
              <label className="flex cursor-pointer items-start gap-3 text-sm text-blue-dark">
                <input
                  type="checkbox"
                  name="invoice"
                  checked={invoice}
                  onChange={(event) => setInvoice(event.target.checked)}
                  className="mt-0.5 size-4 shrink-0 accent-green-medium"
                />
                <span>
                  <span className="font-semibold">{t.invoice}</span>
                  <span className="block text-xs text-muted-dark">{t.invoiceHint}</span>
                </span>
              </label>
              {invoice ? (
                <TextField
                  label={`${t.vatNumber} *`}
                  required
                  name="vatNumber"
                  inputMode="numeric"
                  maxLength={32}
                  defaultValue={account?.vatNumber}
                  className="@xl:max-w-[calc(50%-0.5rem)]"
                  invalid={!!errors.vatNumber}
                  hint={error("vatNumber")}
                />
              ) : null}
            </div>
          ) : null}

          {airport ? (
            <TextField
              label={t.flightNumber}
              name="flightNumber"
              maxLength={20}
              autoCapitalize="characters"
              placeholder={t.flightPlaceholder}
              className="@xl:max-w-[calc(50%-0.5rem)]"
              invalid={!!errors.flightNumber}
              hint={error("flightNumber", t.flightHint)}
            />
          ) : null}

          {/* Like `TextField`: the error is linked to the field, so it is read out with it. */}
          <AriaTextField
            name="comment"
            isInvalid={!!errors.comment}
            validationBehavior="aria"
            className="flex flex-col gap-1.5 text-sm font-medium text-blue-dark"
          >
            <Label>{t.comment}</Label>
            <TextArea
              rows={3}
              maxLength={2000}
              className="w-full rounded-lg border border-muted bg-white px-4 py-3 font-normal text-ink outline-none transition-colors focus:border-blue-medium focus:ring-2 focus:ring-blue-light aria-invalid:border-red-500"
            />
            <FieldError className="text-xs font-normal text-red-700">{errors.comment ? fieldError(errors.comment) : null}</FieldError>
          </AriaTextField>

          <fieldset className="flex flex-col gap-3 border-t border-muted-light pt-5">
            <legend className="sr-only">{t.consentsLegend}</legend>
            <p className="text-sm text-blue-dark/80">
              <RichText text={t.documents} />
            </p>
            <label className="flex cursor-pointer items-start gap-3 text-sm font-semibold text-blue-dark">
              <input
                type="checkbox"
                checked={allRequired}
                ref={checkAll}
                onChange={(event) => {
                  const on = event.target.checked;
                  setConsents((current) => ({
                    ...current,
                    ...Object.fromEntries(required.map(({ name }) => [name, on])),
                  }));
                  clearError("consents");
                }}
                className="mt-0.5 size-4 shrink-0 accent-green-medium"
              />
              {t.checkAll}
            </label>
            {CONSENTS.map(({ name, required: needed }) => (
              <label
                key={name}
                className={`flex cursor-pointer items-start gap-3 pl-7 text-sm ${
                  errors.consents && needed && !consents[name] ? "text-red-700" : "text-blue-dark/80"
                }`}
              >
                <input
                  type="checkbox"
                  name={`consent-${name}`}
                  checked={consents[name]}
                  onChange={(event) => setConsents((current) => ({ ...current, [name]: event.target.checked }))}
                  required={needed}
                  aria-invalid={errors.consents && needed && !consents[name] ? true : undefined}
                  aria-describedby={errors.consents && needed && !consents[name] ? "consents-error" : undefined}
                  className="mt-0.5 size-4 shrink-0 accent-green-medium"
                />
                <span>
                  {needed ? <span aria-hidden>* </span> : null}
                  <RichText text={t.consents[name]} />
                  {needed ? <span className="sr-only"> {t.requiredMark}</span> : null}
                </span>
              </label>
            ))}
            {errors.consents ? (
              <p id="consents-error" className="text-sm text-red-700">
                {fieldError("consents")}
              </p>
            ) : null}
          </fieldset>

          {/* The booking button is in the side panel or, below `lg`, in the bottom bar: one per screen. */}
          {state || quote.quote?.deposit ? (
            <div className="flex flex-col gap-3">
              {state ? (
                <div role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                  {t.submitErrors[state.error]}
                  {state.error === "account_exists" ? (
                    <>
                      {" "}
                      <button type="button" onClick={openLogin} className="cursor-pointer font-semibold underline">
                        {messages.account.login.submit}
                      </button>
                    </>
                  ) : null}
                </div>
              ) : null}
              {quote.quote?.deposit ? (
                <p className="flex items-center gap-2 text-xs text-muted-dark">
                  <Banknote className="size-4 text-blue-medium" strokeWidth={1.75} aria-hidden />
                  {t.deposit}: <span className="font-semibold text-blue-dark">{formatMoney(lang, quote.quote.deposit)}</span>
                </p>
              ) : null}
            </div>
          ) : null}
        </form>
        </section>
      </div>
      <SummaryPanel trip={trip} car={car} prices={prices} action={action} onChangeCar={backToCars} changingCar={going === "car"} searchQuery={searchQuery} />
      <MobileSummaryBar trip={trip} car={car} prices={prices} action={action} />
    </div>
  );
}
