import { useMemo } from "react";

import { fill } from "./fill";
import type { Messages } from "./messages";
import { useMessages } from "./messages-context";

export type AccountCopy = {
  login: {
    title: string;
    email: string;
    password: string;
    showPassword: string;
    hidePassword: string;
    submit: string;
    submitting: string;
    errors: {
      invalid: string;
      banned: string;
      rate_limited: string;
      unavailable: string;
    };
  };
  /** "Witaj, Jan" on the signed-in client's box. */
  greeting: (name: string | null) => string;
};

/** Sign-in texts from `messages/{lang}.json` (`account`), with the placeholders turned into functions. */
export function accountCopyOf({ account }: Messages): AccountCopy {
  const { greeting, greetingAnonymous, login } = account;
  return { login, greeting: (name) => (name ? fill(greeting, { name }) : greetingAnonymous) };
}

/** For client components: built from the page language's messages only. */
export function useAccountCopy(): AccountCopy {
  const messages = useMessages();
  return useMemo(() => accountCopyOf(messages), [messages]);
}
