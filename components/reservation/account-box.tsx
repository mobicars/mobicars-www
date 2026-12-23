"use client";

import { LoaderCircle, LogIn, LogOut, UserRound } from "lucide-react";
import { Button } from "react-aria-components";

import { useBookingAccount } from "@/components/reservation/booking-account";
import { buttonClass } from "@/components/ui/button";
import { useAccountCopy } from "@/i18n/account";
import { useMessages } from "@/i18n/messages-context";

/** A text with the brand's "mobi" in blue: "Masz już {mobi}konto?". */
export function MobiText({ text }: { text: string }) {
  const [before, after = ""] = text.split("{mobi}");
  return (
    <>
      {before}
      <span className="text-blue-medium">mobi</span>
      {after}
    </>
  );
}

/**
 * "Masz już mobikonto?" on every booking step, daily and monthly, as on the
 * old site: sign in (the dialog of `BookingAccountProvider`) or, signed in,
 * the client's name and "Wyloguj".
 *
 * `panel` is the card above the summary, from `lg`. `row` stands in below that,
 * where the summary panel is hidden: the same card on a phone, one line with the
 * button beside the text from `sm`.
 */
export function AccountBox({ variant, className = "" }: { variant: "panel" | "row"; className?: string }) {
  const { account } = useBookingAccount();
  const t = useAccountCopy();
  const d = useMessages().details;
  const panel = variant === "panel";
  // 48px like the form's other buttons; 40px only where the box is one dense line.
  const buttonSize = panel ? "w-full" : "w-full sm:h-10 sm:w-auto";
  return (
    <section
      aria-label={t.login.title}
      className={`flex flex-col gap-4 rounded-card bg-white p-5 ring-1 ring-line ${
        panel ? "" : "sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:py-2.5 sm:pr-2.5 sm:pl-4"
      } ${className}`}
    >
      <div className="min-w-0">
        <p className={`font-semibold wrap-break-word text-blue-dark text-lg leading-snug ${panel ? "" : "sm:text-sm"}`}>
          {account ? t.greeting(account.name) : <MobiText text={d.accountQuestion} />}
        </p>
        {account ? (
          <p className={`font-semibold text-blue-dark text-sm ${panel ? "" : "sm:text-xs"}`}>
            <MobiText text={d.accountName} />
          </p>
        ) : (
          <p className={`mt-1 text-sm text-muted-dark ${panel ? "" : "sm:hidden"}`}>{d.loginPrompt}</p>
        )}
      </div>
      {account ? <LogoutButton className={buttonSize} /> : <LoginButton className={buttonSize} />}
    </section>
  );
}

function LoginButton({ className }: { className: string }) {
  const { openLogin, updating } = useBookingAccount();
  const t = useAccountCopy().login;
  return (
    <Button onPress={openLogin} isDisabled={updating} className={buttonClass("primary", "md", className)}>
      {updating ? <Spinner /> : <LogIn className="size-4" aria-hidden />}
      {t.submit}
    </Button>
  );
}

function LogoutButton({ className }: { className: string }) {
  const { logout, updating } = useBookingAccount();
  const d = useMessages().details;
  return (
    <Button onPress={logout} isDisabled={updating} className={buttonClass("secondary", "md", className)}>
      {updating ? <Spinner /> : <LogOut className="size-4" aria-hidden />}
      {d.logout}
    </Button>
  );
}

function Spinner() {
  return <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" aria-hidden />;
}

/** On the booking form of a signed-in client: whose data it holds and what of it can change. */
export function SignedInNote({ email }: { email: string }) {
  const [before, after = ""] = useMessages().details.signedInAs.split("{email}");
  return (
    <p className="flex items-start gap-2 rounded-xl bg-blue-light px-4 py-3 text-sm text-blue-dark">
      <UserRound className="mt-0.5 size-4 shrink-0 text-blue-medium" aria-hidden />
      <span>
        {before}
        <span className="font-semibold">{email}</span>
        {after}
      </span>
    </p>
  );
}
