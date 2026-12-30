"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Star,
  AlertCircle,
  ShieldCheck,
  ExternalLink,
  Award,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import ContactForm from "@/components/ContactForm";
import {
  COMPANY_CREDENTIALS,
  COMPANY_STATS,
  buildWhatsAppUrl,
} from "@/data/companyInfo";
import { trackWhatsAppClick } from "@/lib/tracking";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

function SectionLabel({ children }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-textsecondary mb-3">
      {children}
    </p>
  );
}

const problems = [
  "Your records are months behind",
  "You are unsure whether your VAT figures are correct",
  "You cannot see your profit or cash position clearly",
  "You need reliable books without hiring a full-time accountant",
];

const coverageItems = [
  "Recording sales, purchases and expenses",
  "Bank and credit card reconciliation",
  "Tracking customer and supplier balances",
  "Catching up on overdue records",
  "Profit and loss, balance sheet and cash flow reports",
  "Preparing records for VAT and Corporate Tax",
  "Cloud accounting setup",
];

const processSteps = [
  {
    num: "1",
    title: "Free assessment.",
    desc: "We learn about your business and records.",
  },
  {
    num: "2",
    title: "Clear proposal.",
    desc: "You receive the scope and price in writing.",
  },
  {
    num: "3",
    title: "Setup.",
    desc: "We organise your accounts and accounting software.",
  },
  {
    num: "4",
    title: "Ongoing bookkeeping.",
    desc: "We keep your records current and send agreed reports.",
  },
];

const reviews = [
  {
    name: "Abhilash Mettammal",
    place: "Abu Dhabi",
    text: "Among all the firms I've tried, Booker Accounting is the most responsive and reliable. Their attention to detail is excellent and their depth of knowledge is beyond expectations. Definitely a 5-star service!",
  },
  {
    name: "Mohammed Taha",
    place: "Sharjah",
    text: "It was great working with Booker Accounting Services! The team was professional, efficient, and got the work done without me having to follow up. Really appreciated the smooth experience — highly recommend!",
  },
];

const faqs = [
  {
    q: "How much does bookkeeping cost?",
    a: "The price depends on your transaction volume, the services you need and the condition of your records. We confirm it in writing before work starts.",
  },
  {
    q: "Can you fix books that are behind?",
    a: "Yes. We review the missing periods first, then agree a catch-up plan.",
  },
  {
    q: "Which software do you use?",
    a: "We work with Zoho Books, QuickBooks and Xero.",
  },
  {
    q: "Do you serve businesses outside Dubai?",
    a: "Yes. Our office is in Business Bay, Dubai, and we support businesses across the UAE.",
  },
  {
    q: "Can you also help with e-invoicing?",
    a: "Yes. We help you prepare, choose an accredited service provider and go live.",
    linkHref: "/e-invoicing",
    linkText: "Explore our E-Invoicing Services",
  },
];

export default function AccountingBookkeepingClient() {
  const [openFaq, setOpenFaq] = useState(0);
  const whatsappHref = buildWhatsAppUrl("Bookkeeping");

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans overflow-x-hidden">
      <Navbar />

      {/* ── SECTION 1: FIRST SCREEN (Clean light/scrimmed hero, Form Right) ─ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0d1a20] via-[#13323b] to-[#1c5e6a] text-white pt-28 pb-16 lg:pt-32 lg:pb-20">
        {/* Clean subtle architectural background image with dark scrim so no face/foreground interferes with copy */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <Image
            src="/images/accounting.webp"
            alt="Bookkeeping Services in the UAE"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#0d1a20]/60" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mobile-safe Breadcrumb (wraps cleanly inside viewport padding) */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-gray-300 mb-6 w-full max-w-full pr-4"
          >
            <Link href="/" className="hover:text-white transition-colors shrink-0">
              Home
            </Link>
            <span className="shrink-0">›</span>
            <span className="text-teal-300 font-medium break-words">
              Accounting &amp; Bookkeeping
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-6 pt-2"
            >
              <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-teal-300 bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full">
                VAT &amp; Corporate Tax Ready
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight text-white">
                Bookkeeping Services in the UAE
              </h1>

              <p className="text-base sm:text-xl text-gray-200 leading-relaxed max-w-xl">
                Keep your books accurate and up to date, with clear reports and records ready for VAT and Corporate Tax.
              </p>

              {/* Points */}
              <ul className="space-y-2.5 text-sm sm:text-base text-teal-100">
                {[
                  "Regular bookkeeping",
                  "Clear financial reports",
                  "Zoho, QuickBooks and Xero",
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-teal-300 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              {/* Buttons */}
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#contact-form"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#0d1a20] hover:bg-teal-50 font-bold text-sm px-6 py-3.5 transition-all duration-200 hover:-translate-y-0.5 shadow-md"
                >
                  <span>{COMPANY_CREDENTIALS.bookingCtaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick("Bookkeeping", "/accounting-bookkeeping")
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1F8F4E] hover:bg-[#197741] text-white font-bold text-sm px-6 py-3.5 transition-all duration-200 hover:-translate-y-0.5 shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{COMPANY_CREDENTIALS.secondaryCtaLabel}</span>
                </a>
              </div>

              {/* Trust Line */}
              <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-gray-200 font-medium">
                <span>{COMPANY_STATS.clientsServed} clients</span>
                <span className="text-teal-400">·</span>
                <span>{COMPANY_STATS.yearsExperience} years of experience</span>
                <span className="text-teal-400">·</span>
                <span>Zoho Authorized Partner</span>
              </div>
            </motion.div>

            {/* Right Form */}
            <motion.div
              id="contact-form"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 scroll-mt-24 text-gray-900"
            >
              <ContactForm
                defaultService="Bookkeeping"
                pageSource="/accounting-bookkeeping"
                compact
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: PROBLEMS WE SOLVE ──────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-10"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-rose-600 block mb-2">
              Common Challenges
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900">
              Is your bookkeeping holding you back?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {problems.map((prob, idx) => (
              <motion.div
                key={prob}
                variants={fadeUp}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="p-5 sm:p-6 rounded-3xl border border-rose-200 bg-rose-50/50 flex items-start gap-3.5 hover:-translate-y-0.5 transition-all duration-300"
              >
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <p className="text-base font-semibold text-gray-900 leading-snug">
                  {prob}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 3: WHAT IS INCLUDED ───────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-purpletint/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-10"
          >
            <SectionLabel>Scope of Service</SectionLabel>
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900">
              What our bookkeeping service covers
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {coverageItems.map((item, idx) => (
              <motion.div
                key={item}
                variants={fadeUp}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white p-5 rounded-3xl border border-gray-200/80 flex items-center gap-3 shadow-sm hover:border-textsecondary/40 hover:-translate-y-0.5 transition-all duration-300"
              >
                <CheckCircle2 className="w-5 h-5 text-textsecondary shrink-0" />
                <span className="text-sm sm:text-base font-medium text-gray-800">
                  {item}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: HOW IT WORKS ───────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-10"
          >
            <SectionLabel>Simple Process</SectionLabel>
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900">
              Start in four steps
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, idx) => (
              <motion.div
                key={step.num}
                variants={fadeUp}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="p-6 rounded-3xl border border-gray-200/80 bg-purpletint/40 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-textsecondary text-white font-bold flex items-center justify-center text-base mb-4">
                  {step.num}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: TRUST (Reviews, Zoho, Qualifications, Licence) ─────── */}
      <section className="py-16 md:py-24 bg-purpletint/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <SectionLabel>Verified Credentials &amp; Reviews</SectionLabel>
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900">
              Why businesses choose Booker Accounting
            </h2>
          </motion.div>

          {/* Credentials & Zoho Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <motion.div
              variants={fadeUp}
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white p-6 rounded-3xl border border-gray-200/80 flex items-center gap-4 shadow-sm hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-16 h-12 relative shrink-0">
                <Image
                  src="/images/zoho.png"
                  alt="Zoho Authorized Partner"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm">
                  Zoho Authorized Partner
                </p>
                <p className="text-xs text-gray-600 mt-0.5">
                  Also experienced with QuickBooks and Xero
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white p-6 rounded-3xl border border-gray-200/80 flex items-center gap-4 shadow-sm hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-teal-50 text-textsecondary flex items-center justify-center shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm">
                  Qualified Accounting Team
                </p>
                <p className="text-xs text-gray-600 mt-0.5">
                  Team qualifications across ACCA, CPA, and ICAI
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white p-6 rounded-3xl border border-gray-200/80 flex items-center gap-4 shadow-sm hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-teal-50 text-textsecondary flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm">
                  Trade Licence No. {COMPANY_CREDENTIALS.tradeLicenceNumber}
                </p>
                <Link
                  href="/credentials"
                  className="text-xs text-textsecondary font-semibold underline hover:text-teal-900 mt-0.5 inline-block"
                >
                  View Credentials &amp; Registrations →
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Genuine Reviews */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {reviews.map((rev, idx) => (
              <motion.div
                key={rev.name}
                variants={fadeUp}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200/80 shadow-sm hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-yellow-500 fill-yellow-500"
                      />
                    ))}
                  </div>
                  <p className="text-sm sm:text-base text-gray-700 italic leading-relaxed mb-6">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                </div>
                <div className="border-t border-gray-100 pt-4">
                  <p className="font-bold text-gray-900 text-sm">{rev.name}</p>
                  <p className="text-xs text-textsecondary font-medium">
                    Verified Client · {rev.place}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center">
            <a
              href="https://www.trustpilot.com/review/bookeraccounting.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full border border-gray-300 bg-white text-gray-900 text-sm font-semibold hover:border-textsecondary transition-colors"
            >
              <Image
                src="/images/trustpilot.png"
                alt="Trustpilot"
                width={22}
                height={22}
                className="object-contain"
              />
              <span>Read our reviews on Trustpilot</span>
              <ExternalLink className="w-4 h-4 text-gray-400" />
            </a>
          </div>
        </div>
      </section>

      {/* ── SECTION 6: FAQS ───────────────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-10"
          >
            <SectionLabel>FAQs</SectionLabel>
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-gray-200 bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left font-bold text-gray-900 flex justify-between items-center hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <span className="text-base sm:text-lg pr-4">{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-500 shrink-0 transition-transform ${
                        isOpen ? "rotate-180 text-textsecondary" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="px-6 pb-5 pt-2 text-sm sm:text-base text-gray-600 leading-relaxed border-t border-gray-100">
                          {faq.a}{" "}
                          {faq.linkHref && (
                            <Link
                              href={faq.linkHref}
                              className="text-textsecondary font-semibold underline hover:text-teal-900"
                            >
                              {faq.linkText} →
                            </Link>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 7: FINAL CTA ──────────────────────────────────────────── */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-3xl bg-gradient-to-br from-[#0d1a20] to-[#1c5e6a] text-white p-8 sm:p-12 text-center shadow-lg"
          >
            <h2 className="text-2xl sm:text-4xl font-extrabold mb-4">
              Get your books in order
            </h2>
            <p className="text-sm sm:text-lg text-gray-200 max-w-2xl mx-auto mb-8">
              Book a free assessment with our Dubai accounting team during business hours (Monday to Saturday, 9 AM to 6 PM).
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="#contact-form"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#0d1a20] hover:bg-teal-50 font-bold text-sm px-7 py-3.5 transition-colors"
              >
                <span>{COMPANY_CREDENTIALS.bookingCtaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppClick("Bookkeeping", "/accounting-bookkeeping")
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1F8F4E] hover:bg-[#197741] text-white font-bold text-sm px-7 py-3.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{COMPANY_CREDENTIALS.secondaryCtaLabel}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <ScrollToTop />
      <Footer />
    </div>
  );
}
