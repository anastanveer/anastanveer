// Only fixed event labels leave the browser. Never send enquiry text, contact
// details, link URLs (which can contain a message), or form values to analytics.
type AnalyticsWindow = Window & {
  gtag?: (command: "event", name: string, params: Record<string, string>) => void;
};

function event(name: string, params: Record<string, string>) {
  if (typeof window === "undefined") return;
  try {
    (window as AnalyticsWindow).gtag?.("event", name, params);
  } catch {
    // Analytics must never interrupt a successful enquiry or contact click.
  }
}

export function trackLead(formName: "project_enquiry" | "website_audit") {
  event("generate_lead", { form_name: formName });
}

export function trackContactClick(method: "whatsapp" | "email" | "phone") {
  event("contact_click", { contact_method: method });
}
