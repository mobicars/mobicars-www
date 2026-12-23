import { useMemo } from "react";

import { fill } from "./fill";
import type { Messages } from "./messages";
import { useMessages } from "./messages-context";

type PasswordErrors = {
  too_short: string;
  too_long: string;
  mismatch: string;
};

export type AuthFormsCopy = {
  phone: {
    country: (name: string, code: string) => string;
    chooseCountry: string;
    search: string;
    noResults: string;
    invalidFor: (country: string) => string;
  };
  forgotLink: string;
  backToLogin: string;
  password: PasswordErrors & {
    hint: string;
    newPassword: string;
    confirm: string;
  };
  common: {
    rate_limited: string;
    unavailable: string;
    saving: string;
  };
  forgot: {
    title: string;
    intro: string;
    email: string;
    submit: string;
    invalid_email: string;
  };
  code: {
    title: string;
    intro: (email: string) => string;
    label: string;
    spam: string;
    notReceived: string;
    resend: string;
    resendIn: (seconds: number) => string;
    resent: string;
    invalid_code: string;
    submit: string;
    close: string;
  };
  /** Company fields and "Pobierz dane" from the VAT register (booking). */
  company: {
    street: string;
    postalCode: string;
    city: string;
    fetch: string;
    fetchLabel: string;
    fetching: string;
    hint: string;
    badTaxId: string;
    filled: string;
    notFound: string;
    invalid: string;
    limit: string;
    error: string;
  };
};

/** Password recovery, phone and company field texts from `messages/{lang}.json` (`auth`). */
export function authFormsCopyOf({ auth }: Messages): AuthFormsCopy {
  return {
    ...auth,
    phone: {
      ...auth.phone,
      country: (name, code) => fill(auth.phone.country, { name, code }),
      invalidFor: (country) => fill(auth.phone.invalidFor, { country }),
    },
    code: {
      ...auth.code,
      intro: (email) => fill(auth.code.intro, { email }),
      resendIn: (seconds) => fill(auth.code.resendIn, { seconds }),
    },
  };
}

/** For client components: built from the page language's messages only. */
export function useAuthFormsCopy(): AuthFormsCopy {
  const messages = useMessages();
  return useMemo(() => authFormsCopyOf(messages), [messages]);
}
