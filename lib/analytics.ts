import { GA4_MEASUREMENT_ID, MEASUREMENT_VERSION } from "./analytics-config";

type FormName = "project_enquiry" | "website_audit";
type AnalyticsWindow = Window & {
  gtag?: (command: "event", name: string, params: Record<string, string>) => void;
};
const successfulReceipts = new WeakSet<object>();
const handledClicks = new WeakSet<Event>();
const lastActivation = new WeakMap<Element, number>();
const lastBriefExport = new Map<string, number>();

function event(name: string, params: Record<string, string>): boolean {
  if (typeof window === "undefined") return false;
  try {
    // Keep local development/QA out of the live property.
    if (!["anastanveer.com", "www.anastanveer.com"].includes(window.location.hostname)) return false;
    if ((window as unknown as Record<string, unknown>)[`ga-disable-${GA4_MEASUREMENT_ID}`] === true ||
        new URL(window.location.href).searchParams.get("utm_source") === "analytics_qa") return false;
    const gtag = (window as AnalyticsWindow).gtag;
    if (!gtag) return false;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    let page = "https://anastanveer.com/";
    if (canonical) {
      const url = new URL(canonical.href);
      if (url.hostname === "anastanveer.com") page = url.origin + url.pathname;
    }
    // No URL destination, link text, form values, response body, user ID or
    // conversation text is passed. send_to prevents routing to the Ads tag.
    gtag("event", name, {
      ...params,
      send_to: GA4_MEASUREMENT_ID,
      measurement_version: MEASUREMENT_VERSION,
      page_location: page,
      page_referrer: document.referrer ? new URL(document.referrer).origin + "/" : ""
    });
    return true;
  } catch {
    // Analytics must never interrupt an enquiry, download or navigation.
    return false;
  }
}

// One server-acknowledged response = one lead, even if a caller accidentally
// processes the same response twice. A form click/thank-you visit is not a lead.
export function trackLead(formName: FormName, response: { ok: boolean }, result: { success?: unknown }) {
  if (response.ok !== true || result.success !== true || successfulReceipts.has(response)) return;
  if (event("generate_lead", { form_name: formName })) successfulReceipts.add(response);
}

// Asset engagement only: never an enquiry, and never includes the brief contents.
export function trackDashboardBriefExport(format: "copy" | "txt") {
  const now = Date.now();
  const previous = lastBriefExport.get(format);
  if (previous !== undefined && now - previous < 1500) return;
  if (event("planning_brief_export", { asset_name: "dashboard_brief", export_format: format })) lastBriefExport.set(format, now);
}

export function trackLinkActivation(activation: MouseEvent) {
  if (handledClicks.has(activation)) return;
  if ((activation.type === "click" && activation.button !== 0) ||
      (activation.type === "auxclick" && activation.button !== 1)) return;
  if (!(activation.target instanceof Element)) return;
  const link = activation.target.closest("a");
  if (!(link instanceof HTMLAnchorElement)) return;

  let name: string;
  let params: Record<string, string>;
  if (["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(link.hostname) && link.protocol === "https:") {
    name = "whatsapp_click";
    params = { contact_method: "whatsapp" };
  } else if (link.origin === window.location.origin && link.pathname === "/files/anas-tanveer-web-developer-cv.pdf") {
    name = "cv_download";
    params = { document_name: "developer_cv" };
  } else if (link.protocol === "https:" && link.hostname === "apps.shopify.com" && /^\/packslip-dev\/?$/.test(link.pathname)) {
    name = "packslip_app_store_click";
    params = { product_name: "packslip" };
  } else if (link.protocol === "mailto:" || link.protocol === "tel:") {
    name = "contact_click";
    params = { contact_method: link.protocol === "mailto:" ? "email" : "phone" };
  } else return;

  handledClicks.add(activation);
  const now = Date.now();
  const previous = lastActivation.get(link);
  // Collapse accidental double-clicks, not later deliberate return visits.
  if (previous !== undefined && now - previous < 1500) return;
  if (event(name, params)) lastActivation.set(link, now);
}

export function installConversionTracking() {
  document.addEventListener("click", trackLinkActivation);
  document.addEventListener("auxclick", trackLinkActivation);
  return () => {
    document.removeEventListener("click", trackLinkActivation);
    document.removeEventListener("auxclick", trackLinkActivation);
  };
}
