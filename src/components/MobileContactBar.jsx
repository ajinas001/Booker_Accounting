"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { COMPANY_CREDENTIALS, buildWhatsAppUrl } from "@/data/companyInfo";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/tracking";

function getServiceFromPath(pathname = "/") {
  if (pathname.startsWith("/e-invoicing")) return "E-invoicing";
  if (pathname.startsWith("/accounting-bookkeeping")) return "Bookkeeping";
  if (pathname.startsWith("/tax")) return "Corporate Tax & VAT";
  if (pathname.startsWith("/audit-assurance")) return "Audit & Assurance";
  if (pathname.startsWith("/aml")) return "AML Compliance";
  if (pathname.startsWith("/business-advisory")) return "Business Advisory";
  if (pathname.startsWith("/business-support")) return "Business Support";
  return "Accounting & Tax Services";
}

/**
 * Fixed mobile bottom bar shown immediately on page load with:
 * Book Free Assessment, WhatsApp, and Call.
 */
export default function MobileContactBar() {
  const pathname = usePathname();

  if (pathname === "/thank-you") {
    return null;
  }

  const serviceName = getServiceFromPath(pathname);
  const hasInlineForm =
    pathname === "/contact" ||
    pathname === "/e-invoicing" ||
    pathname === "/accounting-bookkeeping" ||
    pathname === "/tax-services";
  const assessmentHref = hasInlineForm
    ? pathname === "/tax-services"
      ? "#tax-consultation-form"
      : "#contact-form"
    : COMPANY_CREDENTIALS.bookingCtaHref;
  const whatsappHref = buildWhatsAppUrl(serviceName);

  return (
    <div
      role="region"
      aria-label="Quick contact bar"
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] px-2.5 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
    >
      <div className="grid grid-cols-12 gap-1.5 max-w-lg mx-auto">
        <Link
          href={assessmentHref}
          className="col-span-6 inline-flex items-center justify-center gap-1.5 rounded-xl bg-textsecondary text-white font-bold text-xs px-2.5 py-2.5 hover:bg-teal-900 transition-colors text-center"
        >
          <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{COMPANY_CREDENTIALS.bookingCtaLabel}</span>
        </Link>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick(serviceName, pathname)}
          className="col-span-3 inline-flex items-center justify-center gap-1 rounded-xl bg-[#1F8F4E] text-white font-bold text-xs px-2 py-2.5 hover:bg-[#197741] transition-colors"
        >
          <MessageCircle className="w-3.5 h-3.5 shrink-0" />
          <span>WhatsApp</span>
        </a>

        <a
          href={`tel:+${COMPANY_CREDENTIALS.phoneDigits}`}
          onClick={() => trackPhoneClick(serviceName, pathname)}
          className="col-span-3 inline-flex items-center justify-center gap-1 rounded-xl border border-gray-300 bg-white text-gray-900 font-bold text-xs px-2 py-2.5 hover:bg-gray-50 transition-colors"
        >
          <Phone className="w-3.5 h-3.5 shrink-0 text-textsecondary" />
          <span>Call</span>
        </a>
      </div>
    </div>
  );
}
