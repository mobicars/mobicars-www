/** Google Consent Mode before the visitor has chosen: nothing for analytics and ads. */
const NO_CONSENT = {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: "denied",
  functionality_storage: "granted",
  security_storage: "granted",
  wait_for_update: 500,
};

/**
 * The head of the queue as a script in the page, before anything else runs:
 * consent denied by default, then the container's start. Google reads consent
 * commands only as an `arguments` object, not an array.
 */
export const GTM_START_SCRIPT = `window.gtmStarted=true;window.dataLayer=[];(function(){dataLayer.push(arguments)})("consent","default",${JSON.stringify(NO_CONSENT)});dataLayer.push({"gtm.start":Date.now(),event:"gtm.js"});`;

/** The same from the browser code, when the script did not run (`GtmLoader`): events pushed earlier are moved behind it. */
export function ensureGtmStart(): void {
  const page = window as unknown as { dataLayer?: unknown[]; gtmStarted?: boolean };
  if (page.gtmStarted) {
    return;
  }
  page.gtmStarted = true;
  const queue: unknown[] = [];
  const command = function () {
    // eslint-disable-next-line prefer-rest-params
    queue.push(arguments);
  } as (...parts: unknown[]) => void;
  command("consent", "default", NO_CONSENT);
  queue.push({ "gtm.start": Date.now(), event: "gtm.js" }, ...(page.dataLayer ?? []));
  page.dataLayer = queue;
}
