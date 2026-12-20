const SITE_KEY = "6Lf_8-ksAAAAAJt3RbumC-30_Y6CrVfo5u_uvx7f";
const SCRIPT_ID = "anas-recaptcha-v3";
const SCRIPT_URL = `https://www.google.com/recaptcha/api.js?render=${SITE_KEY}`;
type CaptchaClient = { ready(callback: () => void): void; execute(key: string, options: { action: string }): Promise<string> };
let clientPromise: Promise<CaptchaClient> | null = null;

function client(): Promise<CaptchaClient> {
  if (clientPromise) return clientPromise;
  clientPromise = new Promise<CaptchaClient>((resolve, reject) => {
    const browser = window as Window & { grecaptcha?: CaptchaClient };
    let settled = false;
    const apiReady = typeof browser.grecaptcha?.ready === "function" && typeof browser.grecaptcha?.execute === "function";
    let script = apiReady ? null : document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_URL}"]`);
    const owned = !script || script.id === SCRIPT_ID;
    const cleanup = () => {
      window.clearTimeout(timer);
      script?.removeEventListener("load", loaded);
      script?.removeEventListener("error", failed);
    };
    const fail = (message: string) => {
      if (settled) return;
      settled = true;
      cleanup();
      if (owned) script?.remove();
      reject(new Error(message));
    };
    const failed = () => fail("Security verification could not load.");
    const loaded = () => {
      if (!browser.grecaptcha?.ready) return;
      browser.grecaptcha.ready(() => {
        if (settled) return;
        if (!browser.grecaptcha?.execute) return fail("Security verification is unavailable.");
        settled = true;
        cleanup();
        resolve(browser.grecaptcha);
      });
    };
    const timer = window.setTimeout(() => fail("Security verification timed out."), 8000);
    if (typeof browser.grecaptcha?.ready === "function" && typeof browser.grecaptcha?.execute === "function") {
      loaded();
      return;
    }
    if (!script) {
      script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.src = SCRIPT_URL;
      script.async = true;
      script.defer = true;
      script.addEventListener("load", loaded);
      script.addEventListener("error", failed);
      document.head.appendChild(script);
    } else {
      script.addEventListener("load", loaded);
      script.addEventListener("error", failed);
      loaded();
    }
  }).catch((error: unknown) => {
    clientPromise = null;
    throw error;
  });
  return clientPromise;
}

/** Every submission gets a fresh protected token from the shared ready client. */
export async function getContactRecaptchaToken(): Promise<string> {
  const captcha = await client();
  let timer: number | undefined;
  try {
    const token = await Promise.race([
      captcha.execute(SITE_KEY, { action: "contact_form" }),
      new Promise<never>((_, reject) => { timer = window.setTimeout(() => reject(new Error("Security verification timed out.")), 5000); }),
    ]);
    if (!token) throw new Error("Security verification returned no token.");
    return token;
  } finally {
    if (timer !== undefined) window.clearTimeout(timer);
  }
}

/** Preserve early page-level risk signals; share the same retryable client with both forms. */
export function warmContactRecaptcha(): void {
  void client().catch(() => { /* A later valid submit can retry a failed load. */ });
}
