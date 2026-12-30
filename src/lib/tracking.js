/**
 * Client-side conversion tracking, GCLID capture, and cookie consent helpers.
 */

export const CONSENT_STORAGE_KEY = "bac_cookie_consent";
export const GCLID_STORAGE_KEY = "bac_gclid";
export const LAST_LEAD_STORAGE_KEY = "last_assessment_lead";
export const TRACKED_LEADS_KEY = "bac_tracked_leads";

export function getCookieConsent() {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setCookieConsent(value) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
    if (typeof window.gtag === "function") {
      const granted = value === "accepted" ? "granted" : "denied";
      window.gtag("consent", "update", {
        analytics_storage: granted,
        ad_storage: granted,
        ad_user_data: granted,
        ad_personalization: granted,
      });
    }
    window.dispatchEvent(new CustomEvent("bac-consent-change", { detail: value }));
  } catch {
    // ignore storage errors
  }
}

export function captureGclidFromUrl() {
  if (typeof window === "undefined") return "";
  try {
    const params = new URLSearchParams(window.location.search);
    const gclid = params.get("gclid");
    if (gclid) {
      window.sessionStorage.setItem(GCLID_STORAGE_KEY, gclid);
      window.localStorage.setItem(GCLID_STORAGE_KEY, gclid);
      return gclid;
    }
    return (
      window.sessionStorage.getItem(GCLID_STORAGE_KEY) ||
      window.localStorage.getItem(GCLID_STORAGE_KEY) ||
      ""
    );
  } catch {
    return "";
  }
}

export function getStoredGclid() {
  if (typeof window === "undefined") return "";
  try {
    return (
      window.sessionStorage.getItem(GCLID_STORAGE_KEY) ||
      window.localStorage.getItem(GCLID_STORAGE_KEY) ||
      ""
    );
  } catch {
    return "";
  }
}

export function hasTrackingConsent() {
  // Respect explicit user choice: only fire analytics/ads events when not declined.
  // If user explicitly rejected ("rejected"), do not fire tracking events.
  const consent = getCookieConsent();
  return consent === "accepted";
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === "undefined") return;
  if (!hasTrackingConsent()) return;

  const page = params.page || window.location.pathname || "/";
  const payload = {
    ...params,
    page,
  };

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, payload);
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      ...payload,
    });
  }
}

export function trackWhatsAppClick(service = "General", page) {
  trackEvent("whatsapp_click", {
    service,
    page: page || (typeof window !== "undefined" ? window.location.pathname : "/"),
  });
}

export function trackPhoneClick(service = "General", page) {
  trackEvent("phone_click", {
    service,
    page: page || (typeof window !== "undefined" ? window.location.pathname : "/"),
  });
}
