"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, X } from "lucide-react";
import {
  captureGclidFromUrl,
  getCookieConsent,
  setCookieConsent,
} from "@/lib/tracking";

/**
 * Cookie Consent Notice positioned cleanly above the mobile bottom contact bar.
 */
export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    captureGclidFromUrl();
    const saved = getCookieConsent();
    if (!saved) {
      setVisible(true);
    }
  }, []);

  const handleChoice = (choice) => {
    setCookieConsent(choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-20 lg:bottom-4 left-3 right-3 lg:left-auto lg:right-6 lg:max-w-md z-50 rounded-2xl border border-gray-200 bg-white/95 backdrop-blur-md p-4 shadow-xl text-gray-800"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="w-5 h-5 text-textsecondary shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed">
            <p className="font-bold text-gray-900 mb-1">Cookie Preferences</p>
            <p className="text-gray-600">
              We use essential cookies and, with your permission, analytics and advertising tags to measure our website and enquiries. See our{" "}
              <Link href="/cookie-policy" className="text-textsecondary font-semibold underline">
                Cookie Notice
              </Link>{" "}
              and{" "}
              <Link href="/privacy-policy" className="text-textsecondary font-semibold underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => handleChoice("rejected")}
          aria-label="Decline optional cookies"
          className="text-gray-400 hover:text-gray-600 p-1"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="mt-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => handleChoice("rejected")}
          className="px-3.5 py-2 rounded-lg border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => handleChoice("accepted")}
          className="px-4 py-2 rounded-lg bg-textsecondary text-white text-xs font-bold hover:bg-teal-900 transition-colors cursor-pointer"
        >
          Accept All
        </button>
      </div>
    </div>
  );
}
