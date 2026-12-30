"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Star,
  CalendarClock,
  Layers,
  ShieldCheck,
  ExternalLink,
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

const deadlines = [
  {
    revenue: "Below AED 50 million",
    appointBy: "31 March 2027",
    goLiveBy: "1 July 2027",
    highlight: false,
  },
  {
    revenue: "AED 50 million or more",
    appointBy: "30 October 2026 (passed)",
    goLiveBy: "1 January 2027",
    highlight: true,
  },
];

const steps = [
  {
    num: "1",
    title: "Readiness check",
    desc: "We review your invoices, accounting system and customer data.",
  },
  {
    num: "2",
    title: "ASP selection",
    desc: "We compare suitable accredited providers based on your system, invoice volume and budget.",
  },
  {
    num: "3",
    title: "ASP appointment",
    desc: "We guide you through the appointment and onboarding.",
  },
  {
    num: "4",
    title: "Data and system preparation",
    desc: "We help correct tax details, customer records and invoice fields.",
  },
  {
    num: "5",
    title: "Testing",
    desc: "We coordinate test invoices with your team and the ASP.",
  },
  {
    num: "6",
    title: "Go-live support",
    desc: "We stay with you as you begin sending and receiving e-invoices.",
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
    q: "What is an e-invoice?",
    a: "It is an invoice created and exchanged as structured data through an accredited service provider. A PDF or a scanned invoice is not an e-invoice.",
  },
  {
    q: "Does it apply if my business is not VAT-registered?",
    a: "It can. The rules cover businesses operating in the UAE regardless of VAT registration, unless they are specifically excluded. We can check your position.",
  },
  {
    q: "Are sales to consumers included?",
    a: "Sales to consumers are outside the system for now. Sales to businesses and government are included, with some exclusions.",
  },
  {
    q: "Can I keep my current accounting software?",
    a: "Often, but it depends on whether your software can connect to your chosen ASP. We check this in the readiness review.",
  },
  {
    q: "Are you an accredited service provider?",
    a: "No. We help you choose and appoint one, then support you until you go live.",
  },
];

export default function EInvoicingClient() {
  const [openFaq, setOpenFaq] = useState(0);
  const whatsappHref = buildWhatsAppUrl("E-invoicing");

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      <Navbar />

      {/* ── SECTION 1: FIRST SCREEN (Text Left, Form Right) ───────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0d1a20] via-[#13323b] to-[#1c5e6a] text-white pt-28 pb-16 lg:pt-32 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-gray-300 mb-6"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>›</span>
            <span className="text-teal-300 font-medium">E-Invoicing Services</span>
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
                UAE E-Invoicing Readiness
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight text-white">
                E-Invoicing Services in the UAE
              </h1>

              <p className="text-base sm:text-xl text-gray-200 leading-relaxed max-w-xl">
                From choosing an accredited service provider to going live, we manage your e-invoicing project with you.
              </p>

              {/* Key Points */}
              <ul className="space-y-2.5 text-sm sm:text-base text-teal-100">
                {[
                  "Help choosing the right ASP",
                  "Data and system preparation",
                  "Support until you go live",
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
                  onClick={() => trackWhatsAppClick("E-invoicing", "/e-invoicing")}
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
                defaultService="E-invoicing"
                pageSource="/e-invoicing"
                compact
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: DEADLINES ──────────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-8"
          >
            <SectionLabel>
              <span className="inline-flex items-center gap-2">
                <CalendarClock className="w-4 h-4" />
                UAE Implementation Timeline
              </span>
            </SectionLabel>
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900">
              When does your business need to be ready?
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="overflow-x-auto rounded-3xl border border-gray-200 shadow-sm bg-white mb-6"
          >
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0d1a20] text-white text-xs sm:text-sm uppercase tracking-wider">
                  <th className="py-4 px-5 font-semibold">Annual revenue</th>
                  <th className="py-4 px-5 font-semibold">Appoint an ASP by</th>
                  <th className="py-4 px-5 font-semibold">Go live by</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-sm sm:text-base">
                {deadlines.map((row) => (
                  <tr
                    key={row.revenue}
                    className={row.highlight ? "bg-amber-50/50" : "bg-white"}
                  >
                    <td className="py-4 px-5 font-bold text-gray-900">
                      {row.revenue}
                    </td>
                    <td className="py-4 px-5 font-medium text-gray-800">
                      {row.appointBy}
                    </td>
                    <td className="py-4 px-5 font-bold text-textsecondary">
                      {row.goLiveBy}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          <motion.p
            variants={fadeUp}
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-base text-gray-800 font-medium mb-6"
          >
            Missed the first deadline?{" "}
            <a
              href="#contact-form"
              className="text-textsecondary underline font-bold hover:text-teal-900"
            >
              Contact us now
            </a>{" "}
            so we can review where you stand and plan the next steps.
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={3}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-3xl border border-amber-200 bg-amber-50/80 p-5 sm:p-6 flex items-start gap-3.5 text-amber-950"
          >
            <AlertTriangle className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-sm sm:text-base leading-relaxed">
              <strong className="block mb-1">Administrative Penalties</strong>
              Failing to implement e-invoicing or appoint an ASP on time can cost{" "}
              <strong>AED 5,000</strong>, plus <strong>AED 5,000</strong> for each month or part of a month it continues, up to{" "}
              <strong>AED 50,000</strong> in any 12 months.
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 3: WHAT WE DO ─────────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-purpletint/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-2xl mb-12"
          >
            <SectionLabel>Project Support</SectionLabel>
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900">
              Our support, from first check to go-live
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((step, idx) => (
              <motion.div
                key={step.num}
                variants={fadeUp}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white rounded-3xl border border-gray-200/80 p-7 shadow-sm hover:border-textsecondary/40 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-textsecondary font-extrabold flex items-center justify-center text-base mb-4">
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

      {/* ── SECTION 4: OUR ROLE ───────────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-3xl bg-[#0d1a20] text-white p-8 sm:p-12 border border-gray-800 shadow-lg"
          >
            <div className="flex items-center gap-2 text-teal-300 text-xs font-bold uppercase tracking-widest mb-3">
              <Layers className="w-4 h-4" />
              <span>Our Role</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              We work with multiple ASP partners
            </h2>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-3xl mb-6">
              Booker Accounting is not an accredited service provider. We work with several ASPs and help you choose, appoint and work with the one that suits your business. The ASP provides the e-invoicing platform. We help you prepare for it and manage the process.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-gray-300">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-teal-400" />
                Trade Licence No. {COMPANY_CREDENTIALS.tradeLicenceNumber} ({COMPANY_CREDENTIALS.issuingAuthority})
              </span>
              <Link
                href="/credentials"
                className="text-teal-300 underline hover:text-white font-semibold"
              >
                View Credentials
              </Link>
              <span className="text-gray-600">·</span>
              <Link
                href="/accounting-bookkeeping"
                className="text-teal-300 underline hover:text-white font-semibold"
              >
                Explore Bookkeeping Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 5: REVIEWS ────────────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-purpletint/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <SectionLabel>Client Feedback</SectionLabel>
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900">
              What Businesses Say About Working With Us
            </h2>
          </motion.div>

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
                          {faq.a}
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

      {/* ── SECTION 7: FINAL CTA & SOURCES ────────────────────────────────── */}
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
              Find out what your business needs to do next
            </h2>
            <p className="text-sm sm:text-lg text-gray-200 max-w-2xl mx-auto mb-8">
              Speak with our team during business hours (Monday to Saturday, 9 AM to 6 PM) to review your software, customer data, and timeline.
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
                onClick={() => trackWhatsAppClick("E-invoicing", "/e-invoicing")}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1F8F4E] hover:bg-[#197741] text-white font-bold text-sm px-7 py-3.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{COMPANY_CREDENTIALS.secondaryCtaLabel}</span>
              </a>
            </div>
          </motion.div>

          <p className="mt-6 text-xs text-gray-500 text-center leading-relaxed">
            Sources for the dates and rules:{" "}
            <a
              href="https://www.rsm.global/uae/insights/uae-e-invoicing-framework-update-2026"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-gray-800"
            >
              RSM UAE summary
            </a>
            ,{" "}
            <a
              href="https://mof.gov.ae/en/e-invoicing/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-gray-800"
            >
              Ministry of Finance announcement
            </a>
            . Dates and rules are subject to official Ministry of Finance and FTA updates.
          </p>
        </div>
      </section>

      <ScrollToTop />
      <Footer />
    </div>
  );
}
