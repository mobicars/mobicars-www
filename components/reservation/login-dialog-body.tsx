"use client";

/**
 * The sign-in dialog's content on the booking pages: sign in, and next to it
 * the password recovery (e-mail, then the code with the new password). The views slide inside
 * the one dialog, like the place dialog's own address, instead of opening
 * another dialog. Its own module, loaded on the first open (`booking-account.tsx`).
 */

import { useActionState, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Button, Dialog } from "react-aria-components";
import { ChevronLeft, X } from "lucide-react";

import { FormAlert, PasswordField, SubmitButton, TextField } from "@/components/auth/fields";
import { ForgotPasswordForm, ResetPasswordStep } from "@/components/auth/password-forms";
import { MobiText } from "@/components/reservation/account-box";
import { useAccountCopy } from "@/i18n/account";
import { useAuthFormsCopy } from "@/i18n/auth-forms";
import { useLang } from "@/i18n/lang-context";
import { useMessages } from "@/i18n/messages-context";
import { track } from "@/lib/analytics/track";
import { loginInPlace, type LoginState } from "@/lib/auth/actions";

const VIEWS = ["login", "forgot", "reset"] as const;
type View = (typeof VIEWS)[number];

const SLIDE_MS = 300;

export function LoginDialogBody({ onSignedIn }: { onSignedIn: () => void }) {
  const lang = useLang();
  const t = useAccountCopy().login;
  const forms = useAuthFormsCopy();
  const messages = useMessages();
  const d = messages.details;
  const id = useId();
  const [view, setView] = useState<View>("login");
  const [email, setEmail] = useState("");
  /** The address the code went to; a new `run` starts the last view over. */
  const [recovery, setRecovery] = useState<{ email: string; run: number } | null>(null);
  /** The password was changed, but the account may not sign in. */
  const [blocked, setBlocked] = useState(false);

  function askForCode(address: string) {
    track("password_reset_request");
    setRecovery((current) => ({ email: address, run: (current?.run ?? 0) + 1 }));
    setView("reset");
  }

  const [state, action, pending] = useActionState<LoginState, FormData>(async (previous, data) => {
    setBlocked(false);
    const result = await loginInPlace(previous, data);
    if (result) {
      track("login_error", { reason: result.error });
    } else {
      track("login", { method: "password" });
      onSignedIn();
    }
    return result;
  }, null);

  const titleId = (name: View) => `${id}-${name}`;
  const error = blocked ? "banned" : state?.error;

  return (
    <Dialog aria-labelledby={titleId(view)} className="relative flex max-h-[inherit] min-h-0 flex-col outline-none">
      <Button
        slot="close"
        aria-label={messages.search.close}
        className="absolute top-4 right-4 z-10 flex size-8 cursor-pointer items-center justify-center rounded-full bg-muted-light text-muted-dark outline-none transition-colors duration-200 ease-out hover:bg-muted data-focus-visible:ring-2 data-focus-visible:ring-blue-medium motion-reduce:transition-none"
      >
        <X className="size-4" aria-hidden />
      </Button>
      <SlidingViews
        active={VIEWS.indexOf(view)}
        views={[
          <>
            <div className="pr-8">
              <h2 id={titleId("login")} className="text-xl font-semibold text-blue-dark">
                <MobiText text={d.haveAccount} />
              </h2>
              <p className="mt-1 text-sm text-muted-dark">{d.loginPrompt}</p>
            </div>
            <form action={action} className="flex flex-col gap-4">
              <TextField
                label={t.email}
                name="email"
                type="email"
                autoComplete="username"
                required
                maxLength={254}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                invalid={error === "invalid"}
              />
              <PasswordField
                label={t.password}
                name="password"
                autoComplete="current-password"
                required
                maxLength={256}
                invalid={error === "invalid"}
                showLabel={t.showPassword}
                hideLabel={t.hidePassword}
              />
              {error ? <FormAlert tone="error">{t.errors[error]}</FormAlert> : null}
              <SubmitButton pending={pending} label={t.submit} pendingLabel={t.submitting} />
              <button
                type="button"
                onClick={() => setView("forgot")}
                className="cursor-pointer self-center rounded text-sm font-medium text-blue-medium underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-blue-medium"
              >
                {forms.forgotLink}
              </button>
            </form>
          </>,
          <>
            <BackButton label={forms.backToLogin} onPress={() => setView("login")} />
            <div>
              <h2 id={titleId("forgot")} className="text-xl font-semibold text-blue-dark">{forms.forgot.title}</h2>
              <p className="mt-1 text-sm text-muted-dark">{forms.forgot.intro}</p>
            </div>
            {/* Starts from the address typed for signing in. */}
            <ForgotPasswordForm key={view === "login" ? "idle" : "open"} lang={lang} defaultEmail={email} onSent={askForCode} />
          </>,
          recovery ? (
            <>
              <BackButton label={forms.backToLogin} onPress={() => setView("login")} />
              <ResetPasswordStep
                key={recovery.run}
                lang={lang}
                email={recovery.email}
                titleId={titleId("reset")}
                focusCode={false}
                onDone={(signedIn) => {
                  track("password_reset");
                  if (signedIn) {
                    track("login", { method: "password_reset" });
                    onSignedIn();
                  } else {
                    setBlocked(true);
                    setView("login");
                  }
                }}
              />
            </>
          ) : null,
        ]}
      />
    </Dialog>
  );
}

function BackButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Button
      onPress={onPress}
      className="-mt-1 -ml-2 flex h-8 w-fit cursor-pointer items-center gap-1 rounded-control px-2 text-sm font-semibold text-blue-dark outline-none transition-colors duration-200 ease-out hover:bg-tint data-focus-visible:ring-2 data-focus-visible:ring-blue-medium motion-reduce:transition-none"
    >
      <ChevronLeft className="size-5" aria-hidden />
      {label}
    </Button>
  );
}

/**
 * Views side by side, one shown; the frame takes the shown one's height.
 * Written by hand: these are steps in an order, not tabs to pick from, and
 * React Aria has no component for that. The others are `inert`, and a view
 * is in the page only once reached, so password managers do not fill it early.
 */
function SlidingViews({ active, views }: { active: number; views: ReactNode[] }) {
  const frame = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | null>(null);
  const [reached, setReached] = useState(active);
  if (active > reached) {
    setReached(active);
  }

  useLayoutEffect(() => {
    const panel = frame.current?.querySelector<HTMLElement>("[data-view]:not([inert])");
    if (!panel) {
      return;
    }
    const observer = new ResizeObserver(() => setHeight(panel.offsetHeight));
    observer.observe(panel);
    return () => observer.disconnect();
  }, [active]);

  // After the slide: focusing a field that is still off to the side would make the browser scroll the frame.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      frame.current
        ?.querySelector<HTMLElement>("[data-view]:not([inert]) input:not([type='hidden']):not([hidden])")
        ?.focus({ preventScroll: true });
    }, SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [active]);

  return (
    <div className="min-h-0 overflow-x-hidden overflow-y-auto overscroll-contain">
      <div
        ref={frame}
        className="overflow-hidden transition-[height] duration-300 ease-out motion-reduce:transition-none"
        style={{ height: height ?? undefined }}
      >
        <div
          className="flex items-start transition-transform duration-300 ease-out motion-reduce:transition-none"
          style={{ transform: `translate3d(${-active * 100}%, 0, 0)` }}
        >
          {views.map((content, index) => (
            <div key={VIEWS[index]} data-view inert={index !== active} className="box-border flex w-full shrink-0 flex-col gap-5 p-6">
              {index <= reached ? content : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
