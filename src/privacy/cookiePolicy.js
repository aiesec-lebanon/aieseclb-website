// The cookie list behind the banner and the privacy page. It follows Annex A of the AIESEC in
// Lebanon Privacy & Cookie Policy (M2); change both together. The banner reads its cookie name
// from here, so the page and the code cannot drift apart.

// A new version shows the banner again to everyone who already chose.
export const COOKIE_POLICY_VERSION = "2026-12-01";

export const CONSENT_COOKIE = "ail_cookie_consent";
export const CONSENT_MAX_AGE_SECONDS = 15552000; // 180 days, about 6 months

// Every cookie and browser-storage item this website sets. Nothing else is stored on the device.
export const COOKIES = [
  {
    name: CONSENT_COOKIE,
    purpose: "Remembers your cookie choice",
    lifetime: "6 months",
    category: "Strictly necessary",
  },
];

// The categories in the cookie panel (M2 Annex L3)
export const COOKIE_CATEGORIES = [
  {
    name: "Strictly necessary",
    description: "Needed for the website to work. Here, only remembering your cookie choice.",
    status: "Always on",
  },
  {
    name: "Performance",
    description: "Tell us how visitors use a website, so we can improve it.",
    status: "Not used on this website",
  },
  {
    name: "Marketing",
    description: "Help decide which offers may be relevant to you and tailor ads on other sites.",
    status: "Not used on this website",
  },
];

// Last date the privacy page was changed
export const PRIVACY_LAST_UPDATED = "1 December 2026";
export const PRIVACY_CONTACT_EMAIL = "platforms@aieseclb.org";
