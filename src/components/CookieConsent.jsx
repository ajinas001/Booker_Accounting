"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { ShieldCheck, X } from "lucide-react";
import {
  captureGclidFromUrl,
  getCookieConsent,
  setCookieConsent,
} from "@/lib/tracking";

const linkClass = "font-semibold text-white underline underline-offset-2";
const buttonClass =
  "h-10 flex-1 rounded-2xl text-xs font-semibold transition active:scale-95";

/**
 * Glass cookie notice that floats above the mobile contact bar.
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

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {visible && (
          <motion.div
            role="dialog"
            aria-label="Cookie consent"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.96 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="fixed inset-x-4 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-50 mx-auto max-w-sm rounded-[1.25rem] border border-white/30 bg-gray-900/75 p-4 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_16px_48px_rgba(0,0,0,0.3)] backdrop-blur-2xl backdrop-saturate-150 lg:bottom-6 lg:left-auto lg:right-6 lg:mx-0"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <ShieldCheck className="h-4 w-4" /> Cookie Preferences
              </p>
              <button
                type="button"
                onClick={() => handleChoice("rejected")}
                aria-label="Decline optional cookies"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-gray-200">
              We use essential cookies and, with your permission, analytics and advertising tags to measure our website and enquiries. See our{" "}
              <Link href="/cookie-policy" className={linkClass}>
                Cookie Notice
              </Link>{" "}
              and{" "}
              <Link href="/privacy-policy" className={linkClass}>
                Privacy Policy
              </Link>
              .
            </p>

            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => handleChoice("rejected")}
                className={`${buttonClass} border border-white/30 bg-white/10 hover:bg-white/20`}
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={() => handleChoice("accepted")}
                className={`${buttonClass} bg-white text-gray-900 hover:bg-gray-200`}
              >
                Accept All
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}