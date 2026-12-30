"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, MotionConfig, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  FileText,
  Landmark,
  MessageCircle,
  Plus,
  Server,
  ShieldCheck,
  Star,
  Store,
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

const HERO_POINTS = ["Help choosing the right ASP", "Data and system preparation", "Support until you go live"];

const DEADLINES = [
  { revenue: "AED 50 million or more", appointBy: "30 October 2026", appointISO: "2026-10-30T23:59:59+04:00", goLiveBy: "1 January 2027", goLiveISO: "2027-01-01T00:00:00+04:00" },
  { revenue: "Below AED 50 million", appointBy: "31 March 2027", appointISO: "2027-03-31T23:59:59+04:00", goLiveBy: "1 July 2027", goLiveISO: "2027-07-01T00:00:00+04:00" },
];

const JOURNEY = [
  { icon: FileText, title: "You create the invoice", text: "The invoice starts in your accounting or ERP system." },
  { icon: ShieldCheck, title: "Your ASP checks it", text: "Your provider validates the fields and turns them into structured data." },
  { icon: Server, title: "It travels to the buyer's ASP", text: "The two providers exchange it securely over the Peppol network." },
  { icon: Store, title: "Your buyer receives it", text: "The e-invoice arrives in the buyer's system, ready to process." },
  { icon: Landmark, title: "Tax data reaches the FTA", text: "The providers report the tax data to the Federal Tax Authority." },
];

const STEPS = [
  ["Readiness check", "We review your invoices, accounting system and customer data."],
  ["ASP selection", "We compare suitable accredited providers based on your system, invoice volume and budget."],
  ["ASP appointment", "We guide you through the appointment and onboarding."],
  ["Data and system preparation", "We help correct tax details, customer records and invoice fields."],
  ["Testing", "We coordinate test invoices with your team and the ASP."],
  ["Go-live support", "We stay with you as you begin sending and receiving e-invoices."],
];

const REVIEWS = [
  { name: "Abhilash Mettammal", place: "Abu Dhabi", text: "Among all the firms I've tried, Booker Accounting is the most responsive and reliable. Their attention to detail is excellent and their depth of knowledge is beyond expectations. Definitely a 5-star service!" },
  { name: "Mohammed Taha", place: "Sharjah", text: "It was great working with Booker Accounting Services! The team was professional, efficient, and got the work done without me having to follow up. Really appreciated the smooth experience — highly recommend!" },
];

const FAQS = [
  ["What is an e-invoice?", "It is an invoice created and exchanged as structured data through an accredited service provider. A PDF or a scanned invoice is not an e-invoice."],
  ["Does it apply if my business is not VAT-registered?", "It can. The rules cover businesses operating in the UAE regardless of VAT registration, unless they are specifically excluded. We can check your position."],
  ["Are sales to consumers included?", "Sales to consumers are outside the system for now. Sales to businesses and government are included, with some exclusions."],
  ["Can I keep my current accounting software?", "Often, but it depends on whether your software can connect to your chosen ASP. We check this in the readiness review."],
  ["Are you an accredited service provider?", "No. We help you choose and appoint one, then support you until you go live."],
];

const SOURCES = [
  ["Ministry of Finance: deadline amendments", "https://mof.gov.ae/en/news/ministry-of-finance-announces-targeted-amendments-to-einvoicing-system-decisions/"],
  ["Ministry of Finance: updated penalties", "https://mof.gov.ae/en/news/mof-announces-updated-administrative-penalties-related-to-the-uae-einvoicing-system-to-enhance-clarity-and-support-business-compliance/"],
];

const officeAddress = [
  COMPANY_CREDENTIALS.legalName,
  `${COMPANY_CREDENTIALS.officeAddress.line1}, ${COMPANY_CREDENTIALS.officeAddress.building}`,
  `${COMPANY_CREDENTIALS.officeAddress.area}, UAE`,
];

const socials = [
  ["LinkedIn", "https://www.linkedin.com/company/104352897/"],
  ["Instagram", "https://www.instagram.com/booker_consulting"],
  ["Facebook", "https://www.facebook.com/share/1bsoQ3j3Km/"],
];

/* ───────────────────────── HOOKS ───────────────────────── */

/* Scroll opens each section to full width (--p) and fills the process line (--f).
   Without JavaScript, or with reduced motion, everything shows as complete. */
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

/* Time is read in the browser so the page never goes out of date */
function useNow() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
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
      <a href="#contact-form" className="group inline-flex items-center gap-4 rounded-full bg-white text-[#1c5e6a] font-bold text-sm pl-7 pr-2 py-2 shadow-lg ring-1 ring-[#1c5e6a]/30 transition-transform hover:-translate-y-0.5">
        {COMPANY_CREDENTIALS.bookingCtaLabel}
        <span className="w-11 h-11 rounded-full bg-[#1c5e6a] text-white flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </a>
      <a href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick("E-invoicing", "/e-invoicing")} className="inline-flex items-center gap-2.5 rounded-full bg-[#1F8F4E] hover:bg-[#197741] text-white font-bold text-sm px-8 py-[1.15rem] shadow-lg transition-transform hover:-translate-y-0.5">
        <MessageCircle className="w-4 h-4" />
        {COMPANY_CREDENTIALS.secondaryCtaLabel}
      </a>
    </>
  );
}

function Countdown({ target, now }) {
  const diff = now === null ? null : new Date(target).getTime() - now;

  if (diff !== null && diff <= 0) {
    return <p className="inline-block rounded-full bg-red-100 text-red-800 text-sm font-bold px-4 py-2">E-invoicing now applies</p>;
  }

  const parts = [["Days", 86400000, Infinity], ["Hours", 3600000, 24], ["Mins", 60000, 60], ["Secs", 1000, 60]];

  return (
    <div className="flex gap-4 sm:gap-7" role="timer" aria-label="Time left to go live">
      {parts.map(([label, ms, mod]) => (
        <div key={label}>
          <div className="text-4xl sm:text-5xl font-light tracking-tighter tabular-nums leading-none">
            {diff === null ? "--" : String(Math.floor(diff / ms) % mod).padStart(2, "0")}
          </div>
          <div className="mt-2 text-[10px] uppercase tracking-[0.25em] text-gray-500">{label}</div>
        </div>
      ))}
    </div>
  );
}

function Deadlines() {
  const now = useNow();
  return (
    <section data-sheet className="ei-sheet bg-[#f3f7f6] py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Title className="max-w-2xl mb-14">When does your business need to be ready?</Title>

        <div className="grid lg:grid-cols-2 gap-x-14 gap-y-12">
          {DEADLINES.map((d) => (
            <div key={d.revenue} className="border-t border-[#07191e] pt-7">
              <p className="text-sm text-gray-500">Annual revenue</p>
              <h3 className="mt-1 mb-7 text-2xl sm:text-3xl font-medium tracking-tight text-[#1c5e6a]">{d.revenue}</h3>
              <Countdown target={d.goLiveISO} now={now} />
              <dl className="mt-8">
                {[["Appoint an ASP by", d.appointBy, d.appointISO], ["Go live by", d.goLiveBy, d.goLiveISO]].map(([label, text, iso]) => (
                  <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-[#dce7e5] py-5">
                    <dt className="text-gray-500">{label}</dt>
                    <dd className="text-xl sm:text-2xl font-medium tracking-tight">
                      {text}
                      {now !== null && now >= new Date(iso).getTime() && <span className="ml-2 text-sm text-red-700">(passed)</span>}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-10">
          <p className="text-xl leading-relaxed">
            Missed an appointment deadline?{" "}
            <a href="#contact-form" className="font-semibold text-[#1c5e6a] underline underline-offset-4">Contact us now</a>{" "}
            so we can review where you stand and plan the next steps.
          </p>
          <p className="border-l-4 border-[#1c5e6a] pl-6 text-gray-700 leading-relaxed">
            <strong className="block mb-1 text-[#07191e]">Administrative penalties</strong>
            Failing to implement e-invoicing or appoint an ASP on time can cost <strong>AED 5,000</strong>, plus{" "}
            <strong>AED 5,000</strong> for each month or part of a month it continues, up to{" "}
            <strong>AED 50,000</strong> in any 12 consecutive months.
          </p>
        </div>
      </div>
    </section>
  );
}

function InvoiceJourney() {
  return (
    <ol className="grid lg:grid-cols-5">
      {JOURNEY.map(({ icon: Icon, title, text }, i) => (
        <li key={title} className="relative flex gap-5 pb-10 last:pb-0 lg:flex-col lg:items-center lg:text-center lg:gap-6 lg:pb-0 lg:px-3">
          {i < JOURNEY.length - 1 && (
            <>
              <motion.span aria-hidden="true" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.25 }} className="lg:hidden absolute left-8 top-16 bottom-0 w-px origin-top bg-[#1c5e6a]/40" />
              <motion.span aria-hidden="true" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.25 }} className="hidden lg:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px origin-left bg-[#1c5e6a]/40" />
            </>
          )}
          <motion.span {...reveal} custom={i * 2} className="relative w-16 h-16 shrink-0 rounded-full bg-white border border-[#1c5e6a]/40 text-[#1c5e6a] flex items-center justify-center">
            <Icon className="w-6 h-6" strokeWidth={1.5} />
            <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#1c5e6a] text-white text-xs font-semibold flex items-center justify-center">{i + 1}</span>
          </motion.span>
          <motion.div {...reveal} custom={i * 2}>
            <h3 className="font-semibold leading-snug mb-2">{title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{text}</p>
          </motion.div>
        </li>
      ))}
    </ol>
  );
}

/* ───────────────────────── PAGE ───────────────────────── */

export default function EInvoicingClient() {
  const root = useRef(null);
  useScrollMotion(root);
  const whatsappHref = buildWhatsAppUrl("E-invoicing");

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
                <nav aria-label="Breadcrumb" className="flex gap-2 text-xs sm:text-[13px] text-gray-300 mb-5">
                  <Link href="/" className="hover:text-white">Home</Link>
                  <span aria-hidden="true">›</span>
                  <span className="text-teal-300 font-medium">E-Invoicing Services</span>
                </nav>

                <h1 className="text-balance text-4xl sm:text-[3.35rem] font-medium leading-[1.03] tracking-[-0.035em] pb-6 mb-6 border-b border-white/25">
                  E-Invoicing Services in the UAE
                </h1>

                <p className="text-[17px] sm:text-[19px] text-gray-200 leading-relaxed max-w-2xl mb-3.5">
                  From choosing an accredited service provider to going live, we manage your e-invoicing project with you.
                </p>
                <p className="text-[13px] sm:text-sm text-teal-200 mb-6">
                  Mandatory from 1 January 2027 for revenue of AED 50 million or more, and from 1 July 2027 below that.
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
                <ContactForm defaultService="E-invoicing" pageSource="/e-invoicing" compact />
              </div>
            </div>
          </div>
        </section>

        <Deadlines />

        {/* ── HOW IT WORKS ── */}
        <section data-sheet className="ei-sheet bg-white py-24 md:py-32">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <Title className="text-center max-w-3xl mx-auto mb-16">Follow one e-invoice from you to your buyer</Title>
            <InvoiceJourney />
          </div>
        </section>

        {/* ── SUPPORT STEPS ── */}
        <section data-sheet className="ei-sheet bg-[#f3f7f6] py-24 md:py-32">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <Title>Our support, from first check to go-live</Title>
            </div>
            <ol data-steps className="ei-steps relative lg:col-span-7">
              {STEPS.map(([title, text], i) => (
                <li key={title} className="grid grid-cols-[3.5rem_1fr] gap-x-6 py-8 border-t border-[#c4d6d4] first:border-0 first:pt-0">
                  <b aria-hidden="true" className="row-span-2 w-14 h-14 rounded-full border flex items-center justify-center font-medium transition-colors duration-300">{i + 1}</b>
                  <h3 className="text-xl sm:text-2xl font-medium tracking-tight">{title}</h3>
                  <p className="mt-2 text-gray-600 leading-relaxed max-w-md">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── OUR ROLE ── */}
        <section data-sheet className="ei-sheet bg-[#1c5e6a] text-white py-24 md:py-32">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <Title className="max-w-2xl mb-8">We work with multiple ASP partners</Title>
            <p className="max-w-3xl text-lg sm:text-2xl leading-relaxed">
              Booker Accounting is not an accredited service provider. We work with several ASPs and help you choose, appoint and work with the one that suits your business. The ASP provides the e-invoicing platform. We help you prepare for it and manage the process.
            </p>
            <ol className="mt-16 grid sm:grid-cols-3 gap-6 border-t border-white/40 pt-7 text-xl font-medium">
              <li>Your business</li>
              <li>Booker Accounting</li>
              <li>Your chosen ASP</li>
            </ol>
            <div className="mt-12 flex flex-wrap items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5">
                <ShieldCheck className="w-4 h-4" />
                Trade Licence No. {COMPANY_CREDENTIALS.tradeLicenceNumber} ({COMPANY_CREDENTIALS.issuingAuthority})
              </span>
              <Link href="/credentials" className="rounded-full border border-white px-5 py-2.5 font-semibold hover:bg-white hover:text-[#1c5e6a] transition-colors">View Credentials</Link>
              <Link href="/accounting-bookkeeping" className="rounded-full border border-white px-5 py-2.5 font-semibold hover:bg-white hover:text-[#1c5e6a] transition-colors">Explore Bookkeeping Services</Link>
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
            <a href="https://www.trustpilot.com/review/bookeraccounting.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-7 py-4 rounded-full border border-[#1c5e6a] text-sm font-semibold hover:bg-[#f3f7f6] transition-colors">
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
              {FAQS.map(([question, answer], i) => (
                <details key={question} name="ei-faq" open={i === 0 || undefined} className="group border-b border-[#c4d6d4]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-7 text-lg sm:text-xl font-medium [&::-webkit-details-marker]:hidden">
                    {question}
                    <Plus className="w-5 h-5 shrink-0 text-[#1c5e6a] transition-transform duration-300 group-open:rotate-45" />
                  </summary>
                  <p className="pb-7 max-w-xl text-gray-600 leading-relaxed">{answer}</p>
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
                Find out what your business needs to do next
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-200">
                Speak with our team about your e-invoicing readiness and the steps to go live.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <a href="#contact-form" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-semibold text-gray-900 transition-transform hover:scale-105">
                  Book Free Assessment <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick("E-invoicing", "/e-invoicing")}
                  className="inline-flex items-center gap-2 rounded-full border border-white px-7 py-3 font-semibold text-white transition hover:bg-white hover:text-gray-900"
                >
                  WhatsApp Us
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

          <p className="mx-auto max-w-7xl px-6 pb-12 text-sm text-gray-500">
            Sources for the dates and rules:{" "}
            {SOURCES.map(([name, url], i) => (
              <span key={url}>
                {i > 0 && ", "}
                <a href={url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{name}</a>
              </span>
            ))}
            . Dates and rules are subject to official Ministry of Finance and FTA updates.
          </p>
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