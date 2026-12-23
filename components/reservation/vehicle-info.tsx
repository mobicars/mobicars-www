import { CalendarCheck, CarFront, LifeBuoy, ShieldCheck, Snowflake, Wrench, type LucideIcon } from "lucide-react";

import { CarGallery } from "@/components/fleet/car-gallery";
import { Equipment, Section, Specs } from "@/components/fleet/car-info";
import type { Lang } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { getFleetCar } from "@/lib/fleet/cars";
import type { OfferCard } from "@/lib/reservation/offers";

/** In the order of `vehicle.items` in the messages. */
const ICONS: LucideIcon[] = [CarFront, CalendarCheck, Wrench, Snowflake, LifeBuoy, ShieldCheck];

/**
 * The car on its step of a monthly booking, as on the old site: photos, specs, equipment, its text for monthly
 * rental and what the monthly rate includes. Without the details from RentCarSoft the list's photo stands in, so
 * the booking goes on.
 */
export async function VehicleInfo({ lang, offer }: { lang: Lang; offer: OfferCard }) {
  const messages = getMessages(lang);
  const t = messages.fleet;
  const vehicle = messages.vehicle;
  const car = await getFleetCar(lang, offer.id).catch((error: unknown) => {
    console.error(`[reservation] car ${offer.id} details unavailable, showing the list's photo`, error);
    return null;
  });
  const listPhoto = offer.image ? [{ src: offer.image.src, thumb: offer.image.src, alt: offer.image.alt, studio: true }] : [];
  // German and Ukrainian have no text for monthly rental; the car's general one is translated.
  const description = car?.longTermDescription ?? car?.description ?? null;
  const [lead, rest] = description ? splitLead(description) : ["", ""];
  return (
    <>
      <CarGallery images={car && car.gallery.length > 0 ? car.gallery : listPhoto} name={offer.name} t={t} />
      {car ? <Specs car={car} lang={lang} t={t} /> : null}
      {car ? <Equipment car={car} t={t} /> : null}
      {description ? (
        <Section title={t.descriptionTitle} id="description">
          <div className="rich-text text-blue-dark/85" dangerouslySetInnerHTML={{ __html: lead }} />
          {rest ? (
            <details className="group">
              <summary className="cursor-pointer list-none text-sm font-bold text-blue-medium underline-offset-4 group-open:hidden hover:underline [&::-webkit-details-marker]:hidden">
                {vehicle.readMore}
              </summary>
              <div className="rich-text text-blue-dark/85" dangerouslySetInnerHTML={{ __html: rest }} />
            </details>
          ) : null}
        </Section>
      ) : null}
      <Section title={vehicle.includedTitle} id="included">
        <p className="text-sm text-muted-dark">{vehicle.includedLead}</p>
        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-x-6">
          {vehicle.items.map((item, index) => {
            const Icon = ICONS[index] ?? ShieldCheck;
            return (
              <li key={item.title} className="flex gap-3">
                <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-full bg-tint text-blue-medium">
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-blue-dark">{item.title}</h3>
                  <p className="mt-0.5 text-sm text-muted-dark">{item.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>
    </>
  );
}

/** The text up to its first paragraph's end, and the rest behind "Czytaj dalej": the texts run to several phone screens. */
function splitLead(html: string): [string, string] {
  const end = html.indexOf("</p>");
  return end === -1 ? [html, ""] : [html.slice(0, end + 4), html.slice(end + 4).trim()];
}
