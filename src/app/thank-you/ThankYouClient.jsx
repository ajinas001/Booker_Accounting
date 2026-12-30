"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check, MessageCircle, Phone } from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { COMPANY_CREDENTIALS, buildWhatsAppUrl } from "@/data/companyInfo";
import {
  LAST_LEAD_STORAGE_KEY,
  TRACKED_LEADS_KEY,
  hasTrackingConsent,
  trackEvent,
  trackPhoneClick,
  trackWhatsAppClick,
} from "@/lib/tracking";

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#185561]";

const steps = [
  "An accounting or e-invoicing specialist reviews your enquiry.",
  "We call you during business hours (Monday to Saturday, 9 AM to 6 PM) to understand your business.",
  "We share clear next steps, required documents, and written pricing.",
];

export default function ThankYouClient() {
  const [leadInfo, setLeadInfo] = useState(null);

  useEffect(() => {
    let parsedLead = null;

    try {
      const stored =
        window.sessionStorage.getItem(LAST_LEAD_STORAGE_KEY) ||
        window.sessionStorage.getItem("last_tax_lead");
      if (stored) {
        parsedLead = JSON.parse(stored);
        setLeadInfo(parsedLead);
      }
    } catch {
      // ignore storage access issues
    }

    // Only count a lead once per successful submission; refreshing /thank-you must not double-count
    if (!parsedLead || !parsedLead.leadId) return;

    const fireLeadConversion = () => {
      if (!hasTrackingConsent()) return;

      try {
        const rawTracked = window.sessionStorage.getItem(TRACKED_LEADS_KEY);
        const trackedIds = rawTracked ? JSON.parse(rawTracked) : [];
        if (trackedIds.includes(parsedLead.leadId)) {
          return;
        }

        trackEvent("generate_lead", {
          page: parsedLead.pageSource || "/contact",
          service: parsedLead.service || "General",
          gclid: parsedLead.gclid || undefined,
          value: 1.0,
          currency: "AED",
        });

        const googleAdsConversionId =
          process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID;
        if (googleAdsConversionId && typeof window.gtag === "function") {
          window.gtag("event", "conversion", {
            send_to: googleAdsConversionId,
            value: 1.0,
            currency: "AED",
          });
        }

        trackedIds.push(parsedLead.leadId);
        window.sessionStorage.setItem(TRACKED_LEADS_KEY, JSON.stringify(trackedIds));
      } catch {
        // ignore storage errors
      }
    };

    fireLeadConversion();

    const onConsent = () => fireLeadConversion();
    window.addEventListener("bac-consent-change", onConsent);
    return () => window.removeEventListener("bac-consent-change", onConsent);
  }, []);

  const serviceName = leadInfo?.service || "your enquiry";
  const whatsappHref = buildWhatsAppUrl(leadInfo?.service);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA] text-[#0E2F36] font-inter-body leading-normal antialiased">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div className="w-full max-w-[780px] bg-white border border-[#E2E8F0] rounded-[18px] p-7 sm:p-10 lg:p-12 flex flex-col items-center gap-5 text-center shadow-sm">
          <div className="w-[72px] h-[72px] rounded-full bg-[#E3F2F5] text-[#185561] flex items-center justify-center">
            <Check className="w-9 h-9" strokeWidth={2.4} aria-hidden="true" />
          </div>

          <h1 className="font-jakarta font-extrabold text-[26px] lg:text-4xl leading-[1.2]">
            Thank You. We Have Received Your Enquiry.
          </h1>

          <p className="text-[#4A5568] text-[17px] max-w-xl leading-relaxed">
            {leadInfo?.fullName ? (
              <>
                Thank you, <strong>{leadInfo.fullName}</strong>. We have received your enquiry for{" "}
                <strong>{serviceName}</strong> and will contact you during business hours,{" "}
                <strong>Monday to Saturday, 9 AM to 6 PM</strong>.
              </>
            ) : (
              "Thank you. We have received your enquiry and will contact you during business hours, Monday to Saturday, 9 AM to 6 PM."
            )}
          </p>

          <div className="w-full text-left bg-[#F5F7FA] rounded-xl px-6 py-5 flex flex-col gap-3">
            <span className="font-bold text-[15px]">What happens next</span>
            {steps.map((text, i) => (
              <div key={text} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="flex-none w-7 h-7 rounded-full bg-[#0E2F36] text-white flex items-center justify-center text-sm font-bold"
                >
                  {i + 1}
                </span>
                <span className="text-[#2D3748] text-sm sm:text-base">{text}</span>
              </div>
            ))}
          </div>

          <p className="font-semibold text-sm sm:text-base">
            Need help sooner? Message us on WhatsApp or call {COMPANY_CREDENTIALS.phone}.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick(leadInfo?.service || "Thank You", "/thank-you")}
              className={`inline-flex items-center gap-2 min-h-[48px] px-[22px] rounded-[10px] bg-[#1F8F4E] text-white font-bold hover:bg-[#197741] transition-colors ${FOCUS}`}
            >
              <MessageCircle className="w-4 h-4" />
              <span>{COMPANY_CREDENTIALS.secondaryCtaLabel}</span>
            </a>
            <a
              href={`tel:+${COMPANY_CREDENTIALS.phoneDigits}`}
              onClick={() => trackPhoneClick(leadInfo?.service || "Thank You", "/thank-you")}
              className={`inline-flex items-center gap-2 min-h-[48px] px-[22px] rounded-[10px] bg-[#185561] text-white font-bold hover:bg-[#0E2F36] transition-colors ${FOCUS}`}
            >
              <Phone className="w-4 h-4" />
              <span>Call Us</span>
            </a>
            <Link
              href="/"
              className={`inline-flex items-center min-h-[48px] px-[22px] rounded-[10px] border border-[#C9D1DC] text-[#0E2F36] font-semibold hover:bg-[#F5F7FA] transition-colors ${FOCUS}`}
            >
              Back to Homepage
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
