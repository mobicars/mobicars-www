import "server-only";

import { redirect } from "next/navigation";
import { cache } from "react";

import type { Lang } from "@/i18n/config";
import { reservationHref } from "@/i18n/routes";
import {
  CLIENT_BANNED_KEY_ID,
  getClient,
  isClientBanned,
  RentCarSoftError,
} from "@/lib/rentcarsoft";

import { toAccountDetails } from "@/lib/account/details";
import { DETAIL_KEY_IDS, type AccountDetails } from "@/lib/account/fields";

import { readSession } from "./session";

/**
 * Data Access Layer for the client account.
 * Every read of client data goes through here, and the client id always comes
 * from the session, never from the URL or a form field.
 */

export const getSession = cache(readSession);

/** Clears the cookie of a deleted or banned client, which a Server Component cannot do itself. */
const endSessionPath = (lang: Lang) => `/api/session/end?lang=${lang}`;

/** The signed-in client's data, for the booking form. */
export const getAccountDetails = cache(async (lang: Lang): Promise<AccountDetails> => {
  const session = await getSession();
  if (!session) {
    redirect(reservationHref(lang));
  }
  let client;
  try {
    client = await getClient(session.clientId, {
      lang,
      keyIds: [...DETAIL_KEY_IDS, CLIENT_BANNED_KEY_ID],
    });
  } catch (error) {
    if (error instanceof RentCarSoftError && error.code === "not_found") {
      redirect(endSessionPath(lang));
    }
    throw error;
  }
  if (isClientBanned(client)) {
    redirect(endSessionPath(lang));
  }
  return toAccountDetails(client);
});
