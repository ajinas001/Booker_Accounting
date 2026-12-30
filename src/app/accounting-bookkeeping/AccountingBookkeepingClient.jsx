"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, MotionConfig, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  MessageCircle,
  Plus,
  ShieldCheck,
  Star,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import ContactForm from "@/components/ContactForm";
import { COMPANY_CREDENTIALS, COMPANY_STATS, buildWhatsAppUrl } from "@/data/companyInfo";
import { trackWhatsAppClick } from "@/lib/tracking";

/* ───────────────────────── DATA ───────────────────────── */

const EASE = [0.22, 1, 0.36, 1];

// Keep this in line with your Google Business Profile
const GOOGLE_RATING = "5.0";

const reveal = {
  variants: {
    hidden: { opacity: 0, y: 24 },
    visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.55, delay: i * 0.08, ease: EASE } }),
  },
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, margin: "-60px" },
};

const HERO_POINTS = [
  "Regular bookkeeping",
  "Clear financial reports",
  "Zoho, QuickBooks and Xero",
];

const PROBLEMS = [
  {
    label: "Backlog",
    title: "Your records are months behind",
    detail: "Unreconciled bank accounts and missing receipts hide your real financial position until tax deadlines arrive.",
  },
  {
    label: "VAT Accuracy",
    title: "You are unsure whether your VAT figures are correct",
    detail: "Misclassified invoices and unclaimed input VAT lead to errors, stress, and preventable FTA exposure.",
  },
  {
    label: "Visibility",
    title: "You cannot see your profit or cash position clearly",
    detail: "Strong sales mean little if receivables, supplier bills, and margins are not tracked month by month.",
  },
  {
    label: "Cost & Capacity",
    title: "You need reliable books without hiring a full-time accountant",
    detail: "Get structured monthly accounting from a dedicated team without recruitment delays or full-time payroll overhead.",
  },
];

const COVERAGE_ITEMS = [
  ["Daily Transactions", "Recording sales, purchases and expenses accurately against supporting invoices and receipts."],
  ["Bank & Cards", "Bank and credit card reconciliation every month so your ledger matches your statements."],
  ["Payables & Receivables", "Tracking customer and supplier balances so overdue payments and bills are spotted early."],
  ["Catch-Up Work", "Catching up on overdue records cleanly across prior quarters or financial years."],
  ["Management Reports", "Profit and loss, balance sheet and cash flow reports prepared on an agreed schedule."],
  ["Tax Readiness", "Preparing clean, consistent records for VAT and Corporate Tax filings."],
  ["Cloud Systems", "Cloud accounting setup and organisation across Zoho Books, QuickBooks and Xero."],
];

const STEPS = [
  ["Free assessment", "We learn about your business, transaction volume, software, and the current state of your records."],
  ["Clear proposal", "You receive the exact scope and monthly or catch-up price in writing before any work starts."],
  ["Setup", "We organise your chart of accounts, clean up opening balances, and configure your cloud accounting software."],
  ["Ongoing bookkeeping", "We keep your records current, reconcile accounts, and send agreed financial reports on schedule."],
];

const REVIEWS = [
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

const FAQS = [
  [
    "How much does bookkeeping cost?",
    "The price depends on your transaction volume, the services you need and the condition of your records. We confirm it in writing before work starts.",
  ],
  [
    "Can you fix books that are behind?",
    "Yes. We review the missing periods first, then agree a catch-up plan.",
  ],
  [
    "Which software do you use?",
    "We work with Zoho Books, QuickBooks and Xero.",
  ],
  [
    "Do you serve businesses outside Dubai?",
    "Yes. Our office is in Business Bay, Dubai, and we support businesses across the UAE.",
  ],
  [
    "Can you also help with e-invoicing?",
    "Yes. We help you prepare, choose an accredited service provider and go live.",
    "/e-invoicing",
    "Explore our E-Invoicing Services",
  ],
];

const officeAddress = [
  COMPANY_CREDENTIALS.legalName,
  "Office 1801, 18th Floor, The Prism Tower",
  "Business Bay, Dubai, UAE",
];

const socials = [
  ["LinkedIn", "https://www.linkedin.com/company/bookeraccounting/"],
  ["Instagram", "https://www.instagram.com/booker_consulting"],
  ["Facebook", "https://www.facebook.com/share/1bsoQ3j3Km/"],
];

/* ───────────────────────── HOOKS ───────────────────────── */

function useScrollMotion(root) {
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const clamp = (n) => Math.min(1, Math.max(0, n));
    const paint = () => {
      raf = 0;
      const vh = window.innerHeight;
      el.querySelectorAll("[data-sheet]").forEach((s) => {
        s.style.setProperty("--p", clamp((vh - s.getBoundingClientRect().top) / (vh * 0.55)).toFixed(3));
      });
      const list = el.querySelector("[data-steps]");
      if (list) {
        const r = list.getBoundingClientRect();
        const f = clamp((vh * 0.65 - r.top) / r.height);
        list.style.setProperty("--f", f.toFixed(3));
        list.querySelectorAll("li").forEach((li) => li.classList.toggle("off", li.offsetTop > f * r.height));
      }
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [root]);
}

/* ───────────────────────── PIECES ───────────────────────── */

function Reveal({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function Title({ children, className = "" }) {
  return (
    <motion.h2 {...reveal} className={`text-balance text-3xl sm:text-5xl font-medium tracking-[-0.035em] leading-[1.05] ${className}`}>
      {children}
    </motion.h2>
  );
}

function CtaButtons({ whatsappHref }) {
  return (
    <>
      <a
        href="#contact-form"
        className="group inline-flex items-center gap-4 rounded-full bg-white text-[#1c5e6a] font-bold text-sm pl-7 pr-2 py-2 shadow-lg ring-1 ring-[#1c5e6a]/30 transition-transform hover:-translate-y-0.5"
      >
        {COMPANY_CREDENTIALS.bookingCtaLabel}
        <span className="w-11 h-11 rounded-full bg-[#1c5e6a] text-white flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </a>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick("Bookkeeping", "/accounting-bookkeeping")}
        className="inline-flex items-center gap-2.5 rounded-full bg-[#1F8F4E] hover:bg-[#197741] text-white font-bold text-sm px-8 py-[1.15rem] shadow-lg transition-transform hover:-translate-y-0.5"
      >
        <MessageCircle className="w-4 h-4" />
        {COMPANY_CREDENTIALS.secondaryCtaLabel}
      </a>
    </>
  );
}

/* ───────────────────────── PAGE ───────────────────────── */

export default function AccountingBookkeepingClient() {
  const root = useRef(null);
  useScrollMotion(root);
  const whatsappHref = buildWhatsAppUrl("Bookkeeping");

  const office = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: office, offset: ["start end", "start 0.25"] });
  const clip = useTransform(scrollYProgress, [0, 1], ["inset(8% 8% 8% 8% round 40px)", "inset(0% 0% 0% 0% round 0px)"]);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root} className="min-h-screen overflow-x-clip bg-white text-[#07191e] font-sans">
        <style>{CSS}</style>
        <Navbar />

        {/* ── HERO ── */}
        <section className="px-3 sm:px-6 lg:px-16 pt-14 lg:pt-20 pb-7">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#07191e] via-[#13323b] to-[#0d4f4a] text-white">
            <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-11 py-7 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-9 items-center">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="lg:col-span-7"
              >
                <nav
                  aria-label="Breadcrumb"
                  className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-[13px] text-gray-300 mb-5 pr-4 max-w-full"
                >
                  <Link href="/" className="hover:text-white shrink-0">
                    Home
                  </Link>
                  <span aria-hidden="true" className="shrink-0">›</span>
                  <span className="text-teal-300 font-medium break-words">
                    Accounting &amp; Bookkeeping
                  </span>
                </nav>

                <h1 className="text-balance text-4xl sm:text-[3.35rem] font-medium leading-[1.03] tracking-[-0.035em] pb-6 mb-6 border-b border-white/25">
                  Bookkeeping Services in the UAE
                </h1>

                <p className="text-[17px] sm:text-[19px] text-gray-200 leading-relaxed max-w-2xl mb-3.5">
                  Keep your books accurate and up to date, with clear reports and records ready for VAT and Corporate Tax.
                </p>
                <p className="text-[13px] sm:text-sm text-teal-200 mb-6">
                  Monthly bookkeeping, bank reconciliations, and audit-ready financial statements across Dubai &amp; the UAE.
                </p>

                <ul className="space-y-3 mb-7">
                  {HERO_POINTS.map((point) => (
                    <li key={point} className="flex items-center gap-3 font-semibold text-sm sm:text-[15px]">
                      <span className="w-6.5 h-6.5 rounded-full bg-[#1c5e6a] flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" strokeWidth={3} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3.5">
                  <CtaButtons whatsappHref={whatsappHref} />
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[13px] sm:text-sm text-gray-300">
                  <span className="flex items-center gap-1.5">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <strong className="text-white">{GOOGLE_RATING}</strong> Google rating
                  </span>
                  <span>{COMPANY_STATS.clientsServed} clients</span>
                  <span>{COMPANY_STATS.yearsExperience} years of experience</span>
                  <span>Zoho Authorized Partner</span>
                </div>
              </motion.div>

              <div id="contact-form" className="lg:col-span-5 w-full max-w-[480px] mx-auto lg:mr-0 scroll-mt-26 text-gray-900">
                <ContactForm defaultService="Bookkeeping" pageSource="/accounting-bookkeeping" compact />
              </div>
            </div>
          </div>
        </section>

        {/* ── PROBLEMS WE SOLVE ── */}
        <section data-sheet className="ei-sheet bg-[#f3f7f6] py-24 md:py-32">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <Title className="max-w-2xl mb-14">Is your bookkeeping holding you back?</Title>

            <div className="grid md:grid-cols-2 gap-x-14 gap-y-12">
              {PROBLEMS.map((item, i) => (
                <motion.div key={item.title} {...reveal} custom={i} className="border-t border-[#07191e] pt-7">
                  <p className="text-sm text-gray-500">{item.label}</p>
                  <h3 className="mt-1 mb-3 text-2xl sm:text-3xl font-medium tracking-tight text-[#1c5e6a]">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{item.detail}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 grid md:grid-cols-2 gap-10">
              <p className="text-xl leading-relaxed">
                Need to bring overdue books up to date?{" "}
                <a href="#contact-form" className="font-semibold text-[#1c5e6a] underline underline-offset-4">
                  Book your free assessment
                </a>{" "}
                and get a written catch-up and monthly plan.
              </p>
              <p className="border-l-4 border-[#1c5e6a] pl-6 text-gray-700 leading-relaxed">
                <strong className="block mb-1 text-[#07191e]">Transparent pricing before work starts</strong>
                Every engagement starts with a review of your transaction volume and records, followed by a clear written scope and fee.
              </p>
            </div>
          </div>
        </section>

        {/* ── WHAT IS INCLUDED ── */}
        <section data-sheet className="ei-sheet bg-white py-24 md:py-32">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <Title className="max-w-3xl mb-14">What our bookkeeping service covers</Title>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
              {COVERAGE_ITEMS.map(([title, desc], i) => (
                <motion.div key={title} {...reveal} custom={i} className="border-t border-[#07191e] pt-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1c5e6a]">
                    {String(i + 1).padStart(2, "0")} · {title}
                  </span>
                  <p className="mt-3 text-lg font-medium tracking-tight text-[#07191e] leading-snug">
                    {desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section data-sheet className="ei-sheet bg-[#f3f7f6] py-24 md:py-32">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <Title>Start in four steps</Title>
            </div>
            <ol data-steps className="ei-steps relative lg:col-span-7">
              {STEPS.map(([title, text], i) => (
                <li key={title} className="grid grid-cols-[3.5rem_1fr] gap-x-6 py-8 border-t border-[#c4d6d4] first:border-0 first:pt-0">
                  <b aria-hidden="true" className="row-span-2 w-14 h-14 rounded-full border flex items-center justify-center font-medium transition-colors duration-300">
                    {i + 1}
                  </b>
                  <h3 className="text-xl sm:text-2xl font-medium tracking-tight">{title}</h3>
                  <p className="mt-2 text-gray-600 leading-relaxed max-w-md">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── CREDENTIALS & SOFTWARE ── */}
        <section data-sheet className="ei-sheet bg-[#1c5e6a] text-white py-24 md:py-32">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <Title className="max-w-2xl mb-8">Why businesses choose Booker Accounting</Title>
            <p className="max-w-3xl text-lg sm:text-2xl leading-relaxed">
              Our accounting specialists combine qualified team credentials across ACCA, CPA, and ICAI with Zoho Authorized Partner expertise—supporting Zoho Books, QuickBooks, and Xero from our Business Bay office.
            </p>
            <ol className="mt-16 grid sm:grid-cols-3 gap-6 border-t border-white/40 pt-7 text-xl font-medium items-center">
              <li className="flex items-center gap-4">
                <span className="inline-flex items-center justify-center rounded-xl bg-white px-3 py-1.5 shrink-0">
                  <Image
                    src="/images/zoho.png"
                    alt="Zoho Authorized Partner"
                    width={64}
                    height={28}
                    className="h-7 w-auto object-contain"
                  />
                </span>
                <span>Zoho Authorized Partner</span>
              </li>
              <li>ACCA, CPA &amp; ICAI Qualified</li>
              <li>Written Scope &amp; Fee First</li>
            </ol>
            <div className="mt-12 flex flex-wrap items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 shadow-sm">
                <Image
                  src="/images/zoho.png"
                  alt="Zoho Authorized Partner"
                  width={96}
                  height={32}
                  className="h-6 w-auto object-contain"
                />
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5">
                <ShieldCheck className="w-4 h-4" />
                Trade Licence No. {COMPANY_CREDENTIALS.tradeLicenceNumber} ({COMPANY_CREDENTIALS.issuingAuthority})
              </span>
              <Link href="/credentials" className="rounded-full border border-white px-5 py-2.5 font-semibold hover:bg-white hover:text-[#1c5e6a] transition-colors">
                View Credentials
              </Link>
              <Link href="/e-invoicing" className="rounded-full border border-white px-5 py-2.5 font-semibold hover:bg-white hover:text-[#1c5e6a] transition-colors">
                Explore E-Invoicing Services
              </Link>
            </div>
          </div>
        </section>

        {/* ── REVIEWS ── */}
        <section data-sheet className="ei-sheet bg-white py-24 md:py-32">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <Title className="mb-14">What businesses say about working with us</Title>
            <div className="grid md:grid-cols-2 gap-12 mb-12">
              {REVIEWS.map((review, i) => (
                <motion.figure key={review.name} {...reveal} custom={i} className="border-t border-[#07191e] pt-7 flex flex-col justify-between">
                  <div>
                    <div className="flex gap-1 mb-5" role="img" aria-label="Rated 5 out of 5">
                      {[0, 1, 2, 3, 4].map((n) => (
                        <Star key={n} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <blockquote className="text-xl leading-relaxed">&ldquo;{review.text}&rdquo;</blockquote>
                  </div>
                  <figcaption className="mt-6 text-sm text-gray-500">
                    <strong className="text-[#07191e]">{review.name}</strong> · {review.place}, UAE
                  </figcaption>
                </motion.figure>
              ))}
            </div>
            <a
              href="https://www.trustpilot.com/review/bookeraccounting.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-7 py-4 rounded-full border border-[#1c5e6a] text-sm font-semibold hover:bg-[#f3f7f6] transition-colors"
            >
              <Image src="/images/trustpilot.png" alt="" width={22} height={22} className="object-contain" />
              Read our reviews on Trustpilot
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section data-sheet className="ei-sheet bg-[#f3f7f6] py-24 md:py-32">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <Title>Questions businesses ask</Title>
            </div>
            <div className="lg:col-span-7 border-t border-[#07191e]">
              {FAQS.map(([question, answer, linkHref, linkText], i) => (
                <details key={question} name="bk-faq" open={i === 0 || undefined} className="group border-b border-[#c4d6d4]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-7 text-lg sm:text-xl font-medium [&::-webkit-details-marker]:hidden">
                    {question}
                    <Plus className="w-5 h-5 shrink-0 text-[#1c5e6a] transition-transform duration-300 group-open:rotate-45" />
                  </summary>
                  <p className="pb-7 max-w-xl text-gray-600 leading-relaxed">
                    {answer}{" "}
                    {linkHref && (
                      <Link href={linkHref} className="font-semibold text-[#1c5e6a] underline underline-offset-4">
                        {linkText} →
                      </Link>
                    )}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── FINAL CTA ── */}
        <section ref={office} className="relative bg-white">
          <motion.div style={reduce ? {} : { clipPath: clip }} className="relative h-[75vh] min-h-[540px] bg-black">
            <Image src="/images/handshake.webp" alt="" fill sizes="100vw" className="object-cover opacity-50" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
              <h2 className="max-w-5xl text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-7xl">
                Get your books in order
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-200">
                Book a free assessment with our Dubai accounting team during business hours (Monday to Saturday, 9 AM to 6 PM).
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <a
                  href="#contact-form"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-semibold text-gray-900 transition-transform hover:scale-105"
                >
                  {COMPANY_CREDENTIALS.bookingCtaLabel} <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick("Bookkeeping", "/accounting-bookkeeping")}
                  className="inline-flex items-center gap-2 rounded-full border border-white px-7 py-3 font-semibold text-white transition hover:bg-white hover:text-gray-900"
                >
                  {COMPANY_CREDENTIALS.secondaryCtaLabel}
                </a>
              </div>
            </div>
          </motion.div>

          <div className="mx-auto grid max-w-7xl gap-12 px-6 pt-20 pb-12 md:grid-cols-3">
            <Reveal>
              <h3 className="mb-4 text-2xl">Office</h3>
              <address className="not-italic leading-relaxed text-gray-600">
                {officeAddress.map((line, i) => (
                  <span key={i} className="block">{line}</span>
                ))}
              </address>
            </Reveal>
            <Reveal delay={0.15}>
              <h3 className="mb-4 text-2xl">Business Hours</h3>
              <p className="font-semibold">Monday – Saturday</p>
              <p className="text-gray-600">9:00 AM – 6:00 PM</p>
            </Reveal>
            <Reveal delay={0.3}>
              <h3 className="mb-4 text-2xl">Social Media</h3>
              {socials.map(([label, href]) => (
                <Link key={label} href={href} target="_blank" rel="noopener noreferrer" className="block w-fit py-1 text-gray-600 transition hover:translate-x-2 hover:text-textsecondary">
                  {label}
                </Link>
              ))}
            </Reveal>
          </div>
        </section>

        <ScrollToTop />
        <Footer />
      </div>
    </MotionConfig>
  );
}

const CSS = `
.ei-sheet{position:relative;clip-path:inset(0 calc((1 - var(--p,1)) * 3vw) round calc((1 - var(--p,1)) * 28px))}
.ei-sheet::before{content:"";position:absolute;top:0;left:0;width:100%;height:3px;background:#008f95;transform-origin:left;transform:scaleX(var(--p,1));opacity:calc(1 - var(--p,1))}
.ei-steps li b{background:#1c5e6a;border-color:#1c5e6a;color:#fff}
.ei-steps li.off b{background:transparent;border-color:#07191e;color:#07191e}
`;
