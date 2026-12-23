import assert from "node:assert/strict";
import { runInNewContext } from "node:vm";
import { describe, it } from "node:test";

import { ensureGtmStart, GTM_START_SCRIPT } from "./gtm-start";

const page = globalThis as unknown as { window?: { dataLayer?: unknown[]; gtmStarted?: boolean } };

/** `[command parts]` for the consent command, `[event name]` for an event. */
const plain = (queue: unknown[] = []) =>
  // `Array.from`: the script's own realm has its own `Array`.
  Array.from(queue).map((entry) => ((entry as { event?: string }).event ? [(entry as { event: string }).event] : JSON.parse(JSON.stringify(Array.from(entry as ArrayLike<unknown>)))));

describe("GTM start", () => {
  it("puts denied consent and the start before events pushed earlier, once", () => {
    page.window = { dataLayer: [{ event: "page_view" }] };
    ensureGtmStart();
    ensureGtmStart();
    const [consent, ...rest] = plain(page.window.dataLayer);
    assert.deepEqual(consent.slice(0, 2), ["consent", "default"]);
    for (const signal of ["ad_storage", "ad_user_data", "ad_personalization", "analytics_storage"]) {
      assert.equal(consent[2][signal], "denied");
    }
    assert.deepEqual(rest, [["gtm.js"], ["page_view"]]);
  });

  it("does the same as a script in the page", () => {
    const scope: Record<string, unknown> = {};
    scope.window = scope;
    runInNewContext(GTM_START_SCRIPT, scope);
    page.window = {};
    ensureGtmStart();
    assert.deepEqual(plain(scope.dataLayer as unknown[]), plain(page.window.dataLayer));
    assert.equal(scope.gtmStarted, true);
  });
});
