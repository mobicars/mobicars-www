"use client";

import { createContext, lazy, Suspense, use, useContext, useState, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import { WidgetModal } from "@/components/reservation/dialog-parts";
import { DialogLoading, useIdlePreload } from "@/components/reservation/lazy-dialog";
import { track } from "@/lib/analytics/track";
import { logoutInPlace } from "@/lib/auth/actions";

const loadLoginDialog = () => import("@/components/reservation/login-dialog-body");
/** Loaded at the visitor's first interaction or the first open, not with the page. */
const LoginDialogBody = lazy(() => loadLoginDialog().then((module) => ({ default: module.LoginDialogBody })));

/** The signed-in client as the booking pages greet them. */
export type BookingAccount = {
  /** First and last name, or the company; null when the account has none (or it could not be read). */
  name: string | null;
  /** Tells one client's prices from another's, see `useQuote`. */
  key: string;
};

type BookingAccountState = {
  account: BookingAccount | null;
  openLogin: () => void;
  logout: () => void;
  /** Signing in or out: the page is refreshing with the account's data and prices. */
  updating: boolean;
};

const BookingAccountContext = createContext<BookingAccountState>({
  account: null,
  openLogin: () => undefined,
  logout: () => undefined,
  updating: false,
});

export function useBookingAccount(): BookingAccountState {
  return useContext(BookingAccountContext);
}

/**
 * Who is booking, for every booking step, and the one sign-in dialog they all
 * open. Signing in or out stays on the page: it refreshes on the server, so
 * the prices take the client's discounts and the form their data, while the
 * car, protection and extras stay in the URL.
 *
 * `account` is a promise so the client is read alongside the offers.
 */
export function BookingAccountProvider({
  account: promise,
  children,
}: {
  account: Promise<BookingAccount | null>;
  children: ReactNode;
}) {
  const account = use(promise);
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [updating, startUpdate] = useTransition();
  useIdlePreload(loadLoginDialog);

  return (
    <BookingAccountContext
      value={{
        account,
        updating,
        openLogin: () => {
          track("login_open");
          setOpen(true);
        },
        logout: () =>
          startUpdate(async () => {
            await logoutInPlace();
            track("logout");
            router.refresh();
          }),
      }}
    >
      {children}
      <WidgetModal
        open={open}
        onOpenChange={setOpen}
        className="max-h-[calc(100dvh-1.5rem)] w-[min(26rem,calc(100%-1.5rem))] rounded-card shadow-float"
      >
        <Suspense fallback={<DialogLoading />}>
          <LoginDialogBody
            onSignedIn={() => {
              setOpen(false);
              startUpdate(() => router.refresh());
            }}
          />
        </Suspense>
      </WidgetModal>
    </BookingAccountContext>
  );
}
