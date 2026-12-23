"use client";

import { startTransition, useActionState, useEffect, useState, useTransition } from "react";

import { useAccountCopy } from "@/i18n/account";
import { useAuthFormsCopy } from "@/i18n/auth-forms";
import type { Lang } from "@/i18n/config";
import {
  requestPasswordReset,
  resendPasswordResetCode,
  resetPasswordInPlace,
  type RecoveryRequestResult,
  type ResetPasswordState,
} from "@/lib/auth/account-actions";

import { FormAlert, PasswordField, SubmitButton, TextField } from "./fields";

const RESEND_COOLDOWN_S = 60;

function useCopy() {
  const login = useAccountCopy().login;
  const forms = useAuthFormsCopy();
  const errorText = (code: string): string =>
    (forms.password as Record<string, string>)[code] ??
    (forms.code as unknown as Record<string, string>)[code] ??
    (forms.common as Record<string, string>)[code] ??
    code;
  return { login, forms, errorText };
}

/** New password + confirmation. */
function NewPasswordFields({ invalid }: { invalid: boolean }) {
  const { login, forms } = useCopy();
  return (
    <>
      <PasswordField
        label={forms.password.newPassword}
        name="password"
        autoComplete="new-password"
        required
        minLength={8}
        maxLength={256}
        invalid={invalid}
        hint={forms.password.hint}
        showLabel={login.showPassword}
        hideLabel={login.hidePassword}
      />
      <PasswordField
        label={forms.password.confirm}
        name="confirm"
        autoComplete="new-password"
        required
        maxLength={256}
        invalid={invalid}
        showLabel={login.showPassword}
        hideLabel={login.hidePassword}
      />
    </>
  );
}

/** Step 1 of recovery: ask for the email; the caller then shows the code step. */
export function ForgotPasswordForm({
  lang,
  defaultEmail,
  onSent,
}: {
  lang: Lang;
  defaultEmail?: string;
  onSent: (email: string) => void;
}) {
  const { forms, errorText } = useCopy();
  const t = forms.forgot;
  const [state, action, pending] = useActionState<RecoveryRequestResult | null, FormData>(
    async (previous, formData) => {
      const result = await requestPasswordReset(previous, formData);
      if ("ok" in result) {
        onSent(result.email);
      }
      return result;
    },
    null,
  );

  const error = state && "error" in state ? state.error : null;
  return (
    <form action={action} className="flex flex-col gap-4">
      <input type="hidden" name="lang" value={lang} />
      <TextField
        label={t.email}
        name="email"
        type="email"
        autoComplete="email"
        required
        maxLength={254}
        defaultValue={state?.email ?? defaultEmail}
        invalid={error === "invalid_email"}
      />
      {error ? (
        <FormAlert tone="error">{error === "invalid_email" ? t.invalid_email : errorText(error)}</FormAlert>
      ) : null}
      <SubmitButton pending={pending} label={t.submit} pendingLabel={forms.common.saving} />
    </form>
  );
}

/**
 * The code and the new password in one form: RentCarSoft checks the code only
 * when it saves the password, so there is no "is the code right?" step before.
 */
export function ResetPasswordStep({
  lang,
  email,
  titleId,
  focusCode = true,
  onDone,
}: {
  lang: Lang;
  email: string;
  titleId: string;
  /** False when the caller moves the focus itself (a view that slides in). */
  focusCode?: boolean;
  /** The password is saved; false when the account may not sign in. */
  onDone: (signedIn: boolean) => void;
}) {
  const { forms, errorText } = useCopy();
  const t = forms.code;
  const [state, dispatch, pending] = useActionState<ResetPasswordState, FormData>(async (_previous, formData) => {
    const result = await resetPasswordInPlace(formData);
    if ("ok" in result) {
      onDone(result.signedIn);
      return null;
    }
    return result;
  }, null);
  const [value, setValue] = useState("");
  // A code was sent a moment ago: the countdown runs from the start.
  const [cooldown, setCooldown] = useState(RESEND_COOLDOWN_S);
  const [resendState, setResendState] = useState<RecoveryRequestResult | null>(null);
  const [resending, startResend] = useTransition();

  useEffect(() => {
    if (cooldown <= 0) {
      return;
    }
    const timer = setTimeout(() => setCooldown((seconds) => seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const resend = () =>
    startResend(async () => {
      const result = await resendPasswordResetCode(email);
      setResendState(result);
      if ("ok" in result) {
        setCooldown(RESEND_COOLDOWN_S);
        setValue("");
      }
    });

  const error = state?.error ?? null;
  return (
    <>
      <div className="pr-8">
        <h2 id={titleId} className="text-xl font-semibold text-blue-dark">{t.title}</h2>
        <p className="mt-1 text-sm text-muted-dark">{t.intro(email)}</p>
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          // Dispatched by hand, not through `action=`, so a wrong code does not empty the password fields.
          startTransition(() => dispatch(data));
        }}
        className="flex flex-col gap-4"
      >
        <input type="hidden" name="lang" value={lang} />
        <input type="hidden" name="email" value={email} />
        {/* Lets password managers save the new password under the right account. */}
        <input type="email" name="username" autoComplete="username" value={email} readOnly hidden />
        <label className="flex flex-col gap-1.5 text-sm font-medium text-blue-dark">
          {t.label}
          <input
            name="code"
            value={value}
            onChange={(event) => setValue(event.target.value.replace(/\D/g, "").slice(0, 12))}
            inputMode="numeric"
            autoComplete="one-time-code"
            required
            autoFocus={focusCode}
            maxLength={12}
            aria-invalid={error === "invalid_code" || undefined}
            className="h-14 rounded-lg border border-muted bg-white text-center font-mono text-2xl tracking-[0.5em] text-ink outline-none focus:border-blue-medium focus:ring-2 focus:ring-blue-light aria-invalid:border-red-500"
          />
        </label>
        <NewPasswordFields invalid={error === "too_short" || error === "too_long" || error === "mismatch"} />
        {error ? <FormAlert tone="error">{errorText(error)}</FormAlert> : null}
        {resendState && "ok" in resendState ? <FormAlert tone="success">{t.resent}</FormAlert> : null}
        {resendState && "error" in resendState ? <FormAlert tone="error">{errorText(resendState.error)}</FormAlert> : null}
        <SubmitButton pending={pending} label={t.submit} pendingLabel={forms.common.saving} />
      </form>
      <div className="flex flex-col items-center gap-1 text-sm text-muted-dark">
        <p>{t.spam}</p>
        <p>
          {t.notReceived}{" "}
          <button
            type="button"
            onClick={resend}
            disabled={cooldown > 0 || resending}
            className="font-semibold text-blue-medium hover:underline disabled:cursor-default disabled:text-muted-dark disabled:no-underline"
          >
            {cooldown > 0 ? t.resendIn(cooldown) : t.resend}
          </button>
        </p>
      </div>
    </>
  );
}
