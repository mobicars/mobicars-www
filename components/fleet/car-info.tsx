import { AirVent, Camera, Check, CircleParking, Fuel, Gauge, MonitorSmartphone, Settings2, Users, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import type { FleetTexts } from "@/components/fleet/fleet-card";
import type { Lang } from "@/i18n/config";
import { fill } from "@/i18n/fill";
import type { FeatureKey, FleetCar, SpecKey } from "@/lib/fleet/cars";
import { countLabel } from "@/lib/fleet/format";

/** What a car is like, on its page and on the car step of a monthly booking: the card, the specs and the equipment. */

export function Section({ title, id, children }: { title: string; id: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-32 flex-col gap-4 rounded-card bg-white p-5 ring-1 ring-line sm:p-6">
      <h2 id={`${id}-title`} className="text-subtitle text-blue-dark">
        {title}
      </h2>
      {children}
    </section>
  );
}

/** The equipment keys as tiles, then the `details` lines; nothing for a car without either. */
export function Equipment({ car, t }: { car: FleetCar; t: FleetTexts }) {
  if (car.features.length === 0 && car.equipment.length === 0) {
    return null;
  }
  return (
    <Section title={t.featuresTitle} id="equipment">
      <FeatureTiles car={car} t={t} />
      {/* The `details` lines as RentCarSoft has them (Polish in every language), filled top to bottom. */}
      <ul className="text-sm text-blue-dark sm:columns-2 sm:gap-x-6">
        {car.equipment.map((line) => (
          <li key={line} className="flex break-inside-avoid gap-2 py-1">
            <Check className="mt-0.5 size-4 shrink-0 text-green-medium" aria-hidden />
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

type Fact = { icon: LucideIcon; label: string; value: string };

/** Fuel, gearbox and seats as tiles, at the top of the specs section. */
function KeyFacts({ car, lang, t }: { car: FleetCar; lang: Lang; t: FleetTexts }) {
  const facts: Fact[] = [];
  if (car.fuel) facts.push({ icon: Fuel, label: t.specs.fuel, value: car.fuel.label });
  if (car.transmission) facts.push({ icon: Settings2, label: t.specs.transmission, value: car.transmission });
  if (car.seats) facts.push({ icon: Users, label: t.specs.seats, value: countLabel(lang, car.seats, t.seatCount) });
  // One row of three.
  return <FactTiles facts={facts} className="grid-cols-3" />;
}

const FEATURE_ICONS: Record<FeatureKey, LucideIcon> = {
  rearCamera: Camera,
  parkingSensors: CircleParking,
  airConditioningType: AirVent,
  androidAuto: MonitorSmartphone,
  cruiseControl: Gauge,
};

/**
 * The equipment select keys as tiles, over the `details` list: two per row on
 * phones (their values run long), three from `sm`. A shorter last row stretches
 * across the full width (six tracks: three tiles take two each, two take three).
 */
function FeatureTiles({ car, t }: { car: FleetCar; t: FleetTexts }) {
  const facts = car.features.map((feature) => ({ icon: FEATURE_ICONS[feature.key], label: t.features[feature.key], value: feature.value }));
  const count = facts.length;
  const lastRow = count % 3;
  const span = (index: number) => {
    const phone = count % 2 === 1 && index === count - 1 ? "col-span-2" : "";
    const inLastRow = lastRow > 0 && index >= count - lastRow;
    const wide = !inLastRow ? "sm:col-span-2" : lastRow === 2 ? "sm:col-span-3" : "sm:col-span-6";
    return `${phone} ${wide}`;
  };
  return <FactTiles facts={facts} className="grid-cols-2 sm:grid-cols-6" itemClassName={span} />;
}

/** Tiles with an icon, a grey label and a navy value: on phones the icon sits over the text, from `sm` beside it. */
function FactTiles({
  facts,
  className,
  itemClassName = () => "",
}: {
  facts: Fact[];
  className: string;
  itemClassName?: (index: number) => string;
}) {
  if (facts.length === 0) {
    return null;
  }
  return (
    <dl className={`grid gap-2 sm:gap-3 ${className}`}>
      {facts.map((fact, index) => (
        // `dt` and `dd` sit right in the group (a `dl` allows nothing else there); the icon rides in the `dt`.
        <div
          key={fact.label}
          className={`relative flex min-w-0 flex-col items-center justify-center rounded-control border border-line bg-white px-1 pt-14 pb-3 text-center sm:min-h-16 sm:items-start sm:py-3 sm:pr-3 sm:pl-16 sm:text-left ${itemClassName(index)}`}
        >
          <dt className="text-xs text-muted-dark">
            <span aria-hidden className="absolute top-3 left-1/2 flex size-10 -translate-x-1/2 items-center justify-center rounded-full bg-tint text-blue-medium sm:top-1/2 sm:left-3 sm:translate-x-0 sm:-translate-y-1/2">
              <fact.icon className="size-5" strokeWidth={1.75} />
            </span>
            {fact.label}
          </dt>
          <dd className="text-xs font-bold break-words text-blue-dark sm:text-sm">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

const UNIT_KEYS = new Set<SpecKey>(["power", "trunk", "acceleration", "maxSpeed"]);

export function hasSpecs(car: FleetCar): boolean {
  return car.specs.length > 0 || car.fuel !== null || car.transmission !== null || Boolean(car.seats);
}

/** The key facts as tiles, then the table in `SPEC_KEYS` order (`lib/fleet/cars.ts`). */
export function Specs({ car, lang, t }: { car: FleetCar; lang: Lang; t: FleetTexts }) {
  if (!hasSpecs(car)) {
    return null;
  }
  const rows = car.specs.map((spec) => ({
    label: t.specs[spec.key],
    value: UNIT_KEYS.has(spec.key) && /^[\d.,\s]+$/.test(spec.value)
      ? fill(t.units[spec.key as keyof FleetTexts["units"]], { value: spec.value })
      : spec.value,
  }));
  return (
    <Section title={t.specsTitle} id="specs">
      <KeyFacts car={car} lang={lang} t={t} />
      <dl className="text-sm sm:columns-2 sm:gap-x-8">
        {rows.map((row) => (
          <div key={row.label} className="flex break-inside-avoid justify-between gap-4 border-b border-line py-3">
            <dt className="text-muted-dark">{row.label}</dt>
            <dd className="text-right font-semibold text-blue-dark">{row.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
