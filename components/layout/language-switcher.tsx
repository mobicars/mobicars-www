"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Dialog } from "react-aria-components";
import { Globe, Square, SquareCheck } from "lucide-react";

import { DialogHeader, WidgetModal } from "@/components/reservation/dialog-parts";
import { languages, type Lang } from "@/i18n/config";
import { fill } from "@/i18n/fill";
import { useMessages } from "@/i18n/messages-context";
import { track } from "@/lib/analytics/track";
import { switchLangHref } from "@/i18n/routes";
import de from "@/public/assets/flags/de.svg";
import en from "@/public/assets/flags/en.svg";
import pl from "@/public/assets/flags/pl.svg";
import uk from "@/public/assets/flags/uk.svg";

/** Imported, so each file gets a hashed address the browser keeps for a year. */
const flags: Record<Lang, string> = { pl: pl.src, en: en.src, de: de.src, uk: uk.src };

/** `.pickup-modal[data-exiting]` in globals.css runs 180 ms. */
const EXIT_MS = 200;

const triggerClass = {
  // The header's navy top bar (`SiteHeader`): a white-framed pill, as "Zaloguj się" next to it (`TOP_BAR_PILL`).
  header:
    "flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-white/60 px-3 text-xs font-semibold text-white uppercase outline-none transition-colors duration-200 ease-out hover:border-white hover:bg-white/10 data-focus-visible:ring-2 data-focus-visible:ring-white data-focus-visible:ring-offset-2 data-focus-visible:ring-offset-blue-dark motion-reduce:transition-none",
  menu:
    "flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-control px-3 py-2 text-left text-base font-bold text-blue-dark outline-none hover:bg-blue-dark/[0.04] data-focus-visible:ring-2 data-focus-visible:ring-blue-medium",
  footer:
    "flex cursor-pointer items-center gap-2 rounded-full py-1 text-sm font-bold text-white/85 outline-none underline-offset-4 hover:text-white hover:underline data-focus-visible:ring-2 data-focus-visible:ring-white",
};

/**
 * Language button and its dialog: the languages one under another, each with its
 * own name and, below, its name in the page's language. Languages come from
 * `i18n/config`; flags from `public/assets/flags/{lang}.svg` (`flags`). Picking one
 * opens the same page in that language, search included: from the page's
 * hreflang links when it has them (CMS pages and the fleet, whose slugs differ
 * per language), otherwise by translating the path (`switchLangHref`).
 */
export function LanguageSwitcher({ lang, variant = "header" }: { lang: Lang; variant?: "header" | "menu" | "footer" }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const current = languages.find((item) => item.lang === lang) ?? languages[0];
  const t = useMessages().layout;

  const choose = (target: Lang) => {
    setOpen(false);
    if (target === lang) {
      return;
    }
    track("change_language", { from: lang, to: target });
    // Read at the click, not with `usePathname`: that hook would make every page
    // with an unknown param (e.g. a reservation id) fail to prerender.
    const href = alternateHref(target, window.location.search) ?? switchLangHref(window.location.pathname, window.location.search, target);
    // After the closing animation: Next keeps the left page hidden for the back
    // button, and a dialog hidden mid-exit came back as an invisible overlay.
    window.setTimeout(() => router.push(href), EXIT_MS);
  };

  return (
    <>
      {/* Named by its own (hidden) text, not `aria-label`, holding what it shows ("PL" in the header) so the name and the
          visible text agree and voice control ("click PL") finds it. */}
      <Button onPress={() => setOpen(true)} className={triggerClass[variant]}>
        {variant === "menu" ? <Globe className="size-5 shrink-0 text-blue-medium" aria-hidden /> : null}
        {/* eslint-disable-next-line @next/next/no-img-element -- tiny static SVG flag */}
        <img src={flags[current.lang]} alt="" width={20} height={14} className="h-3.5 w-5 rounded-[2px] object-cover" />
        <span aria-hidden>{variant === "header" ? current.lang : current.label}</span>
        <span className="sr-only">
          {fill(t.languageCurrent, { label: current.label })}
          {variant === "header" ? ` (${current.lang.toUpperCase()})` : null}
        </span>
      </Button>
      <WidgetModal open={open} onOpenChange={setOpen} className="w-[min(26rem,calc(100%-1.5rem))] rounded-2xl shadow-2xl">
        <Dialog aria-labelledby={titleId} className="flex flex-col outline-none">
          <DialogHeader titleId={titleId} title={t.languageChoose} className="pt-4 pb-3" />
          <ul className="flex flex-col gap-2 px-5 pb-5">
            {languages.map((item) => {
              const selected = item.lang === lang;
              return (
                <li key={item.lang}>
                  <Button
                    onPress={() => choose(item.lang)}
                    aria-current={selected ? "true" : undefined}
                    lang={item.lang}
                    className={`relative flex w-full cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-left outline-none transition-colors duration-200 ease-out data-focus-visible:ring-2 data-focus-visible:ring-blue-medium data-focus-visible:ring-offset-2 motion-reduce:transition-none ${
                      selected ? "border-go-strong bg-go-strong text-white" : "border-muted hover:border-blue-dark/30 hover:bg-blue-light/60"
                    }`}
                  >
                    {/* The booking steps' "Wybrany" state: green, a check before the rest. */}
                    {selected ? (
                      <SquareCheck className="size-5 shrink-0" aria-hidden />
                    ) : (
                      <Square className="size-5 shrink-0 text-blue-dark/30" aria-hidden />
                    )}
                    {/* eslint-disable-next-line @next/next/no-img-element -- tiny static SVG flag */}
                    <img src={flags[item.lang]} alt="" width={28} height={20} className="h-5 w-7 shrink-0 rounded-[3px] object-cover shadow-sm" />
                    <span className="flex min-w-0 flex-col">
                      <span className="font-semibold">{item.label}</span>
                      <span className={`text-sm ${selected ? "text-white/85" : "text-muted-dark"}`} lang={lang}>
                        {t.languageNames[item.lang]}
                      </span>
                    </span>
                  </Button>
                </li>
              );
            })}
          </ul>
        </Dialog>
      </WidgetModal>
    </>
  );
}

/**
 * The page in `target` from its `<link rel="alternate" hreflang>` tags, or `null`
 * when the page has none (the booking and the account translate their paths).
 * A page without a `target` version opens its English text at the English path
 * under `target` (served as the EN fallback, like `/de/for-business`), and a page
 * English lacks too opens the home page of `target` instead of a 404.
 */
function alternateHref(target: Lang, search: string): string | null {
  const links = [...document.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]')];
  if (links.length === 0) {
    return null;
  }
  const pathOf = (hreflang: string) => {
    const link = links.find((item) => item.hreflang === hreflang);
    return link ? new URL(link.href).pathname : null;
  };
  const own = pathOf(target);
  if (own) {
    return `${own}${search}`;
  }
  const english = pathOf("en");
  if (english) {
    return `/${target}${english.replace(/^\/en(?=\/|$)/, "")}${search}`;
  }
  return `/${target}`;
}
