# Analytics

The site pushes events to `window.dataLayer`; Google Tag Manager decides which tool hears about them and after which consent. Tags, triggers and the cookie banner (CookieYes) live in the container, not here.

- **Switch on:** `NEXT_PUBLIC_GTM_ID` (Production only, needs a new deploy). Empty: nothing loads and no banner shows.
- **Consent:** `components/analytics/gtm-start.ts` queues "denied" before the container's start; the banner reports the choice.
- **Events:** `lib/analytics/track.ts` (`track`, `trackEcommerce`, page views), `lib/reservation/analytics.ts` (booking). Clicks on links are caught in one place, `components/analytics/site-events.tsx`; `data-track="<event>"` names an element's own event.
- **No personal data:** no name, email, customer phone, VAT number, password, comment or customer address in any payload.
- **Conversion:** `generate_lead`, once per booking, with the reservation number in `ecommerce.transaction_id`. Not `purchase`: the team still confirms the booking and nothing is paid yet.

Every event carries `page_type` and `page_language`.

| Area | Events |
| --- | --- |
| Pages | `page_view` |
| Search and list | `search_cars`, `search_error`, `view_item_list`, `filter_cars`, `select_item`, `view_item` |
| Booking | `booking_step`, `select_protection`, `extras_section_open`, `extra_add`, `extra_remove`, `price_details_open`, `begin_checkout`, `booking_form_error`, `booking_submit`, `booking_error`, `generate_lead`, `sign_up` |
| Upsells (`upsell_type`: car, longer_rental, protection) | `upsell_view`, `upsell_open`, `upsell_accept`, `upsell_dismiss` |
| Discount code | `promo_apply`, `promo_error`, `promo_remove` |
| Account | `login_open`, `login`, `login_error`, `logout`, `password_reset_request`, `password_reset` |
| Contact form | `contact_form_submit`, `contact_form_error` |
| Clicks (with `placement`) | `click_phone`, `click_email`, `click_whatsapp`, `click_directions`, `click_social`, `click_client_panel`, `click_menu`, `click_link`, `click_button`, `click_logo`, `click_car_details`, `book_click`, `add_to_calendar` |
| Other | `click_map`, `change_language`, `faq_open`, `share`, `resume_booking_view`, `resume_booking_continue`, `resume_booking_decline`, `resume_booking_close` |

The GTM agency has the full parameter list. Renaming an event or a parameter breaks their triggers: tell them first.
