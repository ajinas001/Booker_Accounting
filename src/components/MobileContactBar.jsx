"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, MotionConfig, useScroll } from "framer-motion";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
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

const iconButton =
  "flex w-14 shrink-0 flex-col items-center justify-center gap-0.5 rounded-2xl border border-white/20 bg-white/10 text-[9px] font-medium text-white transition active:scale-95";

/**
 * Slim mobile bar with Book Free Assessment, WhatsApp, and Call.
 * The top hairline shows scroll progress.
 */
export default function MobileContactBar() {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();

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
    <MotionConfig reducedMotion="user">
      <motion.div
        role="region"
        aria-label="Quick contact bar"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        className="fixed inset-x-4 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto max-w-sm overflow-hidden rounded-[1.25rem] border border-white/30 bg-gray-900/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_12px_40px_rgba(0,0,0,0.3)] backdrop-blur-2xl backdrop-saturate-150 lg:hidden"
      >
        {/* <motion.span
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className="absolute inset-x-6 top-0 h-0.5 origin-left rounded-full bg-white/80"
        /> */}

        <div className="mx-auto flex items-stretch gap-1.5 p-1.5">
          <Link
            href={assessmentHref}
            className="group flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-2xl bg-white/90 px-3 text-gray-900 shadow-sm transition active:scale-95"
          >
            <span className="text-center text-xs font-semibold leading-tight">
              {COMPANY_CREDENTIALS.bookingCtaLabel}
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-active:translate-x-1" />
          </Link>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick(serviceName, pathname)}
            className={iconButton}
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
            <span>WhatsApp</span>
          </a>

          <a
            href={`tel:+${COMPANY_CREDENTIALS.phoneDigits}`}
            onClick={() => trackPhoneClick(serviceName, pathname)}
            className={iconButton}
          >
            <Phone className="h-4 w-4" strokeWidth={1.75} />
            <span>Call us</span>
          </a>
        </div>
      </motion.div>
    </MotionConfig>
  );
}