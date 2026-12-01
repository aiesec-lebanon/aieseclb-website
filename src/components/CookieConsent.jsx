import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  CONSENT_COOKIE,
  CONSENT_MAX_AGE_SECONDS,
  COOKIE_CATEGORIES,
  COOKIE_POLICY_VERSION,
} from "../privacy/cookiePolicy";

const OPEN_PANEL_EVENT = "ail:open-cookie-panel";
const CHANGE_EVENT = "ail:cookie-consent-change";

// If the browser blocks cookies, the choice is kept for this page view only, so the banner
// still goes away once the visitor has answered.
let decidedInMemory = false;

function readConsent() {
  const raw = document.cookie
    .split("; ")
    .find((part) => part.startsWith(`${CONSENT_COOKIE}=`))
    ?.slice(CONSENT_COOKIE.length + 1);
  if (!raw) return null;
  try {
    return JSON.parse(decodeURIComponent(raw));
  } catch {
    return null;
  }
}

// A choice made under an older version of the policy no longer counts. The cookie's
// Max-Age makes the browser drop it after 6 months, which brings the banner back.
function hasDecided() {
  return decidedInMemory || readConsent()?.v === COOKIE_POLICY_VERSION;
}

function subscribe(onChange) {
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => window.removeEventListener(CHANGE_EVENT, onChange);
}

function saveConsent(allow) {
  // This website sets no performance or marketing cookies, so nothing loads or unloads either
  // way. The answer is still stored as given, ready for the day such a category is used.
  const value = {
    v: COOKIE_POLICY_VERSION,
    necessary: true,
    performance: allow,
    marketing: allow,
    ts: new Date().toISOString(),
  };
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(value))}; Max-Age=${CONSENT_MAX_AGE_SECONDS}; Path=/; SameSite=Lax${secure}`;
  decidedInMemory = true;
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

// Allow, Reject and Preferences carry equal weight (AIESEC cookie banner template)
const BUTTON =
  "min-h-11 rounded-full border-2 border-[#037ef3] bg-white px-5 py-2 text-sm md:text-base font-bold text-[#037ef3] transition-colors hover:bg-[#037ef3] hover:text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#0b63ff]";

/**
 * The AIESEC in Lebanon cookie banner and panel (M2 Annex L). It stays until the visitor
 * chooses, and the footer's "Cookies" button opens the panel again at any time.
 */
export default function CookieConsent() {
  const decided = useSyncExternalStore(subscribe, hasDecided);
  const [panelOpen, setPanelOpen] = useState(false);
  const heading = useRef(null);

  useEffect(() => {
    const open = () => setPanelOpen(true);
    window.addEventListener(OPEN_PANEL_EVENT, open);
    return () => window.removeEventListener(OPEN_PANEL_EVENT, open);
  }, []);

  useEffect(() => {
    if (panelOpen) heading.current?.focus();
  }, [panelOpen]);

  if (decided && !panelOpen) return null;

  function choose(allow) {
    saveConsent(allow);
    setPanelOpen(false);
  }

  return (
    <section
      aria-labelledby="cookie-consent-title"
      className="fixed inset-x-0 bottom-0 z-[100] p-3 md:p-6 font-lato"
    >
      <div className="mx-auto max-h-[85vh] max-w-[960px] overflow-y-auto rounded-[22px] md:rounded-[28px] border border-[#cfe3fb] bg-white p-5 md:p-7 text-left text-[#3c4a60] shadow-[0_18px_48px_rgba(3,40,90,0.22)]">
        <h2
          id="cookie-consent-title"
          ref={heading}
          tabIndex={-1}
          className="text-lg md:text-xl font-bold text-[#0b63ff] focus:outline-none"
        >
          {panelOpen ? "Cookie preferences" : "Cookies"}
        </h2>

        {panelOpen ? (
          <>
            <p className="mt-2 text-sm md:text-base leading-relaxed">
              Some cookies are needed to make our website work and cannot be turned off. For anything
              else we would need your consent. You can make your choice below and change it at any
              time with the <strong>Cookies</strong> button at the bottom of the page.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm md:text-base">
                <caption className="sr-only">Cookie categories on the AIESEC in Lebanon website</caption>
                <thead>
                  <tr className="border-b border-[#dbe7f5] text-[#1f2b3d]">
                    <th scope="col" className="py-2 pr-4">Category</th>
                    <th scope="col" className="py-2 pr-4">What it does</th>
                    <th scope="col" className="py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {COOKIE_CATEGORIES.map((c) => (
                    <tr key={c.name} className="border-b border-[#dbe7f5] align-top">
                      <th scope="row" className="py-2 pr-4 font-bold text-[#1f2b3d]">{c.name}</th>
                      <td className="py-2 pr-4">{c.description}</td>
                      <td className="py-2 whitespace-nowrap">{c.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm md:text-base">
              For details, see our{" "}
              <a href="/privacy#cookies" className="font-bold text-[#0b63ff] underline underline-offset-2">
                Privacy &amp; Cookie Policy
              </a>
              .
            </p>
          </>
        ) : (
          <p className="mt-2 text-sm md:text-base leading-relaxed">
            AIESEC in Lebanon uses only one <strong>strictly necessary</strong> cookie on this
            website, to remember your cookie choice. We do not use analytics or marketing cookies
            here. You can change your mind at any time with the <strong>Cookies</strong> button at
            the bottom of the page. Read our{" "}
            <a href="/privacy" className="font-bold text-[#0b63ff] underline underline-offset-2">
              Privacy &amp; Cookie Policy
            </a>
            .
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" onClick={() => choose(true)} className={BUTTON}>
            Allow all
          </button>
          <button type="button" onClick={() => choose(false)} className={BUTTON}>
            Reject all
          </button>
          {!panelOpen && (
            <button type="button" onClick={() => setPanelOpen(true)} className={BUTTON}>
              Learn more / choose preferences
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

// The footer's "Cookies" link: opens the panel again, whatever was chosen before
export function CookieSettingsButton({ className = "" }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_PANEL_EVENT))}
      className={className}
    >
      Cookies
    </button>
  );
}
