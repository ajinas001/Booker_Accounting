"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { CONSENT_STORAGE_KEY, captureGclidFromUrl } from "@/lib/tracking";

/**
 * Loads Google Analytics (G-QFX59S5C1E) and Google Ads (NEXT_PUBLIC_GOOGLE_ADS_ID)
 * strictly respecting the visitor's cookie consent choice via Google Consent Mode.
 */
export default function GoogleAdsTag() {
  const gaId = "G-QFX59S5C1E";
  const googleAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    captureGclidFromUrl();
    const checkConsent = () => {
      try {
        const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
        setConsented(val === "accepted");
      } catch {
        setConsented(false);
      }
    };
    checkConsent();

    const handler = (e) => {
      setConsented(e.detail === "accepted");
    };
    window.addEventListener("bac-consent-change", handler);
    return () => window.removeEventListener("bac-consent-change", handler);
  }, []);

  if (!consented) {
    return null;
  }

  return (
    <>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
      />
      <Script
        id="google-analytics-ads-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${gaId}', { page_path: window.location.pathname });
            ${googleAdsId ? `gtag('config', '${googleAdsId}', { page_path: window.location.pathname });` : ""}
          `,
        }}
      />
    </>
  );
}
