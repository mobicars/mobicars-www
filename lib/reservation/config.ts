/**
 * Reservation widget settings. A change here applies to both modes: by the day and by the month.
 */
export const reservationConfig = {
  /** Time zone used for "now". */
  timeZone: "Europe/Warsaw",
  /**
   * How many minutes after the current moment the earliest pickup slot may appear.
   * 0 means the first slot later than the current minute. With 30-minute slots,
   * 30 puts the first pickup 30 to 60 minutes ahead.
   * Enforced everywhere: calendar, "Szukaj", the reservation page, quotes and "Rezerwuj".
   * A booking whose pickup gets this close asks for a new time (`PickupTimeGuard`).
   */
  pickupLeadMinutes: 30,
  /** Hour list step. 15 yields 00:00, 00:15, 00:30. 30 yields 00:00, 00:30. */
  slotMinutes: 30,
  /**
   * When true, the bar opens with a pickup date and time already filled in.
   * The pickup is `defaultPickup` (tomorrow at 10:00), or the earliest slot
   * after `pickupLeadMinutes` if that were ever later.
   * When false, the pickup field stays empty.
   */
  prefillDates: true,
  /** The prefilled pickup: this many days ahead, at this time (the client's choice: tomorrow 10:00). */
  defaultPickup: { daysAhead: 1, hour: 10, minute: 0 },
  /**
   * Default rental length in days, added to the pickup date.
   * Daily rental only. Monthly rental has no return date; it still uses the same pickup start.
   * The return time stays on the same generated slot as pickup.
   */
  defaultRentalDays: 3,
  /** How many months the short-term calendar shows at once. */
  shortTermCalendarMonths: {
    mobile: 5,
    desktop: 2,
  },
  /** Month counts offered for monthly rental. */
  longTermMonthCounts: [1, 2, 3, 4, 5, 6, 12, 24, 36],
  /**
   * RentCarSoft status (`statusRez`) a monthly reservation is created with, as on the old site, so the
   * office finds it where it always did. The API has no status dictionary; the id comes from the old code.
   */
  longTermStatusId: 1219,
  /** Kilometer limits offered for monthly rental. */
  kilometerLimits: [1000, 2000, 3000, 4000, 5000, 6000],
  /**
   * Daily searches this long (in days) or longer get a note on the car list
   * suggesting monthly rental for the same pickup (`monthlyAlternative`).
   */
  monthlyHintDays: 28,
  /** Kilometre limit the monthly suggestion starts with; the customer can change it there. */
  monthlyHintKm: 2000,
} as const;
