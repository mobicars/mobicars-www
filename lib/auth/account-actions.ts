"use server";

import {
  CLIENT_BANNED_KEY_ID,
  completePasswordRecovery,
  getClient,
  isClientBanned,
  loginClient,
  RentCarSoftError,
  startPasswordRecovery,
} from "@/lib/rentcarsoft";

import {
  checkNewPassword,
  formPassword,
  formText,
  isEmail,
  type PasswordProblem,
} from "./form";
import {
  clearFailures,
  isRateLimited,
  recordFailure,
  requestIp,
  type LimitKey,
} from "./rate-limit";
import { createSession } from "./session";

function logFailure(label: string, error: unknown) {
  console.error(label, error instanceof RentCarSoftError ? error.code : error);
}

// Password recovery, from the booking pages' sign-in dialog.
//
// RentCarSoft emails the customer a numeric code when recovery starts, and
// checks it itself when the new password is saved. The code cannot be read or
// checked beforehand, so the form asks for it together with the password.

export type RecoveryRequestResult =
  | { ok: true; email: string }
  | { error: "invalid_email" | "rate_limited" | "unavailable"; email: string };

function recoveryLimit(email: string, ip: string): LimitKey[] {
  return [
    { key: `forgot:${email.toLowerCase()}`, max: 3 },
    { key: `forgot-ip:${ip}`, max: 10 },
  ];
}

/**
 * Asks RentCarSoft to email a recovery code. Used for the first request and
 * for “send again”. The answer is the same whether or not the email has an
 * account, so it cannot be used to look up customers.
 */
async function sendRecoveryCode(rawEmail: string): Promise<RecoveryRequestResult> {
  const email = rawEmail.trim().slice(0, 254);
  if (!isEmail(email)) {
    return { error: "invalid_email", email };
  }
  const keys = recoveryLimit(email, await requestIp());
  if (isRateLimited(keys)) {
    return { error: "rate_limited", email };
  }
  recordFailure(keys);

  try {
    await startPasswordRecovery(email);
  } catch (error) {
    if (!(error instanceof RentCarSoftError && error.code === "not_found")) {
      logFailure("Password recovery start failed", error);
      return { error: "unavailable", email };
    }
  }
  return { ok: true, email };
}

export async function requestPasswordReset(
  _previous: RecoveryRequestResult | null,
  formData: FormData,
): Promise<RecoveryRequestResult> {
  return sendRecoveryCode(formText(formData, "email"));
}

export async function resendPasswordResetCode(email: string): Promise<RecoveryRequestResult> {
  return sendRecoveryCode(typeof email === "string" ? email : "");
}

/** Digits only, so “20 598” and “20598” are the same code. */
function normalizeCode(value: string): string {
  return value.replace(/\D/g, "").slice(0, 12);
}

export type ResetPasswordState =
  | { error: PasswordProblem | "invalid_code" | "rate_limited" | "unavailable" }
  | null;

/**
 * Sets the password with the e-mailed code and signs in; `signedIn` is false for a client who may not rent.
 * No redirect: the booking page refreshes itself afterwards.
 */
export async function resetPasswordInPlace(formData: FormData): Promise<NonNullable<ResetPasswordState> | { ok: true; signedIn: boolean }> {
  const email = formText(formData, "email");
  const code = normalizeCode(formText(formData, "code", 32));
  const password = formPassword(formData, "password");
  if (!isEmail(email) || !code) {
    return { error: "invalid_code" };
  }
  const problem = checkNewPassword(password, formPassword(formData, "confirm"));
  if (problem) {
    return { error: problem };
  }

  // Our own limit on guessing the code, whatever RentCarSoft does.
  const keys: LimitKey[] = [
    { key: `code:${email.toLowerCase()}`, max: 5 },
    { key: `code-ip:${await requestIp()}`, max: 20 },
  ];
  if (isRateLimited(keys)) {
    return { error: "rate_limited" };
  }
  try {
    await completePasswordRecovery({ email, password, token: code });
  } catch (error) {
    // Any refusal (4xx) is about the code; an unknown email (404) gets the same answer, so it cannot be looked up.
    if (error instanceof RentCarSoftError && error.status !== undefined && error.status < 500 && error.status !== 405) {
      recordFailure(keys);
      return { error: "invalid_code" };
    }
    logFailure("Password reset failed", error);
    return { error: "unavailable" };
  }
  clearFailures(keys);

  let clientId: number;
  try {
    ({ clientId } = await loginClient({ email, password }));
    const client = await getClient(clientId, { keyIds: [CLIENT_BANNED_KEY_ID] });
    if (isClientBanned(client)) {
      return { ok: true, signedIn: false };
    }
  } catch (error) {
    logFailure("Sign-in after the password reset failed", error);
    return { error: "unavailable" };
  }
  await createSession(clientId, "password");
  return { ok: true, signedIn: true };
}
