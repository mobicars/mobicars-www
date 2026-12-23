"use server";

import {
  CLIENT_BANNED_KEY_ID,
  getClient,
  isClientBanned,
  loginClient,
  RentCarSoftError,
} from "@/lib/rentcarsoft";

import { MAX_EMAIL_LENGTH, MAX_PASSWORD_LENGTH } from "./form";
import {
  clearFailures,
  isRateLimited,
  recordFailure,
  requestIp,
  type LimitKey,
} from "./rate-limit";
import { createSession, deleteSession } from "./session";

export type LoginState = {
  error: "invalid" | "banned" | "rate_limited" | "unavailable";
  email: string;
} | null;

async function limitKeys(email: string): Promise<LimitKey[]> {
  const ip = await requestIp();
  return [
    { key: `email:${email.toLowerCase()}`, max: 5 },
    { key: `ip:${ip}`, max: 20 },
  ];
}

/**
 * Checks the credentials and opens a session. Returns the error, or null
 * when signed in.
 */
async function signIn(email: string, password: string): Promise<NonNullable<LoginState>["error"] | null> {
  if (
    !email ||
    !password ||
    email.length > MAX_EMAIL_LENGTH ||
    password.length > MAX_PASSWORD_LENGTH
  ) {
    return "invalid";
  }

  const keys = await limitKeys(email);
  if (isRateLimited(keys)) {
    return "rate_limited";
  }

  let clientId: number;
  try {
    ({ clientId } = await loginClient({ email, password }));
  } catch (error) {
    if (
      error instanceof RentCarSoftError &&
      (error.code === "unauthorized" ||
        error.code === "not_found" ||
        error.code === "invalid_request")
    ) {
      recordFailure(keys);
      // Same answer for an unknown email and a wrong password.
      return "invalid";
    }
    console.error("Login failed", error instanceof RentCarSoftError ? error.code : error);
    return "unavailable";
  }

  try {
    const client = await getClient(clientId, { keyIds: [CLIENT_BANNED_KEY_ID] });
    if (isClientBanned(client)) {
      return "banned";
    }
  } catch (error) {
    console.error("Login client check failed", error instanceof RentCarSoftError ? error.code : error);
    return "unavailable";
  }

  clearFailures(keys);
  await createSession(clientId, "password");
  return null;
}

/**
 * Sign-in on the booking pages ("Masz już mobikonto?"), like the old site:
 * no redirect, so the chosen car and extras stay on screen. The page
 * refreshes itself afterwards with the account's data and prices.
 */
export async function loginInPlace(
  _previous: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const error = await signIn(email, String(formData.get("password") ?? ""));
  return error ? { error, email } : null;
}

/** Sign-out from the booking pages; the page refreshes itself afterwards. */
export async function logoutInPlace(): Promise<void> {
  await deleteSession();
}
