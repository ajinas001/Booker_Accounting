"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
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
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#185561]";

const ROW = `group flex items-center gap-4 py-5 px-3 sm:px-5 border-b border-[#CFDEE1] transition-colors ${FOCUS}`;
const ICON = "flex-none w-11 h-11 rounded-full flex items-center justify-center";
const ARROW = "ml-auto w-6 h-6 flex-none transition-transform duration-300 group-hover:rotate-45";

// A slow drifting band on top; everything else rises in once.
const CSS = `
.ty-band{animation:ty-band 28s linear infinite}
.ty-in{animation:ty-in .9s cubic-bezier(.16,1,.3,1) both}
@keyframes ty-band{to{transform:translateX(-50%)}}
@keyframes ty-in{from{opacity:0;transform:translateY(24px)}}
@media (prefers-reduced-motion:reduce){.ty-band,.ty-in{animation:none}}
`;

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
    <div className="min-h-screen flex flex-col bg-white text-[#0E2F36] font-inter-body leading-normal antialiased">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Navbar />

      <main className="flex-1 flex flex-col justify-center min-h-[100svh] pt-24 pb-12 overflow-hidden bg-[#F6FAFA]">
        <div aria-hidden="true" className="select-none whitespace-nowrap">
          <div className="ty-band flex w-max font-jakarta font-extrabold text-[clamp(72px,13vw,180px)] leading-[1.1] tracking-[-0.055em] text-[#D5E9EA]">
            {[0, 1].map((half) => (
              <span key={half} className="flex">
                {[0, 1, 2].map((n) => (
                  <span key={n} className="pr-[.5em]">Thank You.</span>
                ))}
              </span>
            ))}
          </div>
        </div>

        <div className="w-full max-w-[1120px] mx-auto px-5 sm:px-8 mt-8 sm:mt-12 grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
          <div className="ty-in">
            <h1 className="font-jakarta font-semibold text-[34px] sm:text-[52px] leading-[1.12] tracking-[-0.035em] text-balance">
              Thank You. We Have Received Your Enquiry.
            </h1>
            <p className="mt-6 max-w-[50ch] text-[17px] leading-[1.8] text-[#4A5568]">
          {leadInfo?.fullName ? (
            <>
              Thank you, <strong className="font-semibold text-[#0E2F36]">{leadInfo.fullName}</strong>. We have
              received your enquiry for <strong className="font-semibold text-[#0E2F36]">{serviceName}</strong> and
              will contact you during business hours,{" "}
              <strong className="font-semibold text-[#0E2F36]">Monday to Saturday, 9 AM to 6 PM</strong>.
            </>
          ) : (
            "Thank you. We have received your enquiry and will contact you during business hours, Monday to Saturday, 9 AM to 6 PM."
          )}
        </p>
          </div>

          <div className="ty-in" style={{ animationDelay: ".18s" }}>
            <p className="pb-5 font-semibold border-b border-[#CFDEE1]">
              Need help sooner? Message us on WhatsApp or call{" "}
              <span className="whitespace-nowrap">{COMPANY_CREDENTIALS.phone}</span>.
            </p>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick(leadInfo?.service || "Thank You", "/thank-you")}
              className={`${ROW} hover:bg-[#DDF7E8]`}
            >
              <span aria-hidden="true" className={`${ICON} bg-[#E3F2F5] text-[#185561]`}>
                <MessageCircle className="w-5 h-5" />
              </span>
              <span className="font-jakarta font-semibold text-lg sm:text-xl">{COMPANY_CREDENTIALS.secondaryCtaLabel}</span>
              <ArrowUpRight aria-hidden="true" className={ARROW} />
            </a>
            <a
              href={`tel:+${COMPANY_CREDENTIALS.phoneDigits}`}
              onClick={() => trackPhoneClick(leadInfo?.service || "Thank You", "/thank-you")}
              className={`${ROW} hover:bg-white`}
            >
              <span aria-hidden="true" className={`${ICON} bg-[#E3F2F5] text-[#185561]`}>
                <Phone className="w-5 h-5" />
              </span>
              <span className="font-jakarta font-semibold text-lg sm:text-xl">Call Us</span>
              <ArrowUpRight aria-hidden="true" className={ARROW} />
            </a>
            <Link href="/" className={`inline-block mt-6 py-2 text-[15px] underline underline-offset-[6px] text-[#185561] decoration-[#B5CDD1] hover:decoration-[#185561] ${FOCUS}`}>
              Back to Homepage
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}