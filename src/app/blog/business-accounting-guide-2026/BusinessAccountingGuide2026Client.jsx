"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  FileText,
  Lightbulb,
  BarChart3,
  Wallet,
  TrendingUp,
  Briefcase,
  Building2,
  FileCheck2,
  Compass,
  Sparkles,
  AlertCircle,
  BookOpen,
  Scale,
  Phone,
  Mail,
  MapPin,
  Globe,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import FloatingService from "@/components/FloatingService";
import { COMPANY_CREDENTIALS } from "@/data/companyInfo";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Section = ({ children, className = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={fadeInUp}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default function BusinessAccountingGuide2026Client() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const quickPoints = [
    {
      num: "1",
      title: "Compliance is now everyday work.",
      body: "VAT, Corporate Tax and soon e-invoicing all depend on accurate, up-to-date records.",
    },
    {
      num: "2",
      title: "Your tax return starts with your books.",
      body: "Corporate Tax is worked out from your accounting profit, so weak bookkeeping means weak returns.",
    },
    {
      num: "3",
      title: "Profit and cash are not the same.",
      body: "Good accounting shows when money will actually arrive, not just what you've invoiced.",
    },
    {
      num: "4",
      title: "Banks and investors ask for proof.",
      body: "Reliable financial statements open doors that rough figures can't.",
    },
    {
      num: "5",
      title: "Your time is worth more elsewhere.",
      body: "A professional takes the routine off your desk and gives you clearer answers.",
    },
  ];

  const uaeRules = [
    {
      area: "VAT",
      meaning: "Correct tax invoices, VAT returns and supporting records",
      keyNumber: "5% standard rate",
    },
    {
      area: "Corporate Tax",
      meaning: "0% on taxable income up to AED 375,000; 9% on income above it",
      keyNumber: "9%",
    },
    {
      area: "Tax return",
      meaning: "File and pay within nine months of the end of your tax period",
      keyNumber: "9 months",
    },
    {
      area: "Records",
      meaning: "Keep documents supporting your Corporate Tax return",
      keyNumber: "At least 7 years",
    },
    {
      area: "Audit",
      meaning: "Audited financial statements needed if revenue exceeds AED 50 million, or for Qualifying Free Zone Persons",
      keyNumber: "AED 50 million",
    },
    {
      area: "E-invoicing",
      meaning: "Businesses with revenue below AED 50 million go live with e-invoicing",
      keyNumber: "1 July 2027",
    },
  ];

  const diyVsPro = [
    {
      area: "Bookkeeping",
      diy: "Done when there's time, often in a rush before deadlines",
      pro: "Recorded regularly, reconciled with the bank every month",
    },
    {
      area: "VAT & Corporate Tax",
      diy: "Rules learned on the go; returns that may not match",
      pro: "Returns prepared from the same clean books, on time",
    },
    {
      area: "Reporting",
      diy: "A rough idea of how the month went",
      pro: "Monthly profit, cost and cash reports",
    },
    {
      area: "Cash flow",
      diy: "Surprises when salaries and rent fall due",
      pro: "Receivables and payables tracked, gaps seen early",
    },
    {
      area: "Planning",
      diy: "Big decisions based on instinct",
      pro: "Budgets, forecasts and feasibility checks",
    },
    {
      area: "Audit",
      diy: "A scramble to find documents",
      pro: "Records organised and audit-ready",
    },
  ];

  const sevenPartnerPillars = [
    {
      num: "1",
      title: "Accurate bookkeeping",
      desc: "Every sale, purchase, expense and bank transaction recorded correctly and on time.",
      icon: BookOpen,
    },
    {
      num: "2",
      title: "VAT & Corporate Tax compliance",
      desc: "Registrations, returns and records handled properly, avoiding late filing and late payment penalties.",
      icon: FileCheck2,
    },
    {
      num: "3",
      title: "Financial reporting",
      desc: "Regular reports that show which services earn the most and which costs are growing too fast.",
      icon: BarChart3,
    },
    {
      num: "4",
      title: "Cash flow management",
      desc: "Tracking who owes you, what you owe and when, so shortfalls don't come as a surprise.",
      icon: Wallet,
    },
    {
      num: "5",
      title: "Planning & advisory",
      desc: "Budgets, forecasts and an outside view before you hire, expand or invest.",
      icon: Compass,
    },
    {
      num: "6",
      title: "Audit & assurance",
      desc: "Independent audits when required by law, banks, investors or free zone authorities.",
      icon: ShieldCheck,
    },
    {
      num: "7",
      title: "Better business decisions",
      desc: "Pricing, hiring, borrowing and growth decided on facts rather than guesswork. This is the point of all the others.",
      icon: TrendingUp,
      highlight: true,
    },
  ];

  const omarOutcomes = [
    "His VAT and Corporate Tax figures now came from the same records, so they matched.",
    "He found that corporate events were far more profitable than private ones, and changed his marketing.",
    "Two clients who regularly paid late were put on deposit terms, easing his cash flow.",
    "The bank received proper financial statements, and his application could move forward.",
  ];

  const warningSigns = [
    "You file VAT or Corporate Tax returns close to the deadline, and aren't fully sure they're right.",
    "Your bank balance often doesn't match what you expected from your sales.",
    "A bank, investor or landlord has asked for financial statements you can't easily produce.",
    "You're planning to expand, hire, raise money or sell part of the business.",
    "You spend hours every month on bookkeeping instead of running the business.",
  ];

  const bacServices = [
    {
      title: "Accounting & Bookkeeping",
      desc: "Bookkeeping, cloud accounting, financial reporting, asset verification and audit preparation.",
      href: "/accounting-bookkeeping",
      icon: BookOpen,
    },
    {
      title: "Taxation",
      desc: "Corporate Tax and VAT registration, returns, compliance and consultation.",
      href: "/taxation",
      icon: Scale,
    },
    {
      title: "Audit & Assurance",
      desc: "External, internal, inventory and real estate audits, due diligence and forensic audit.",
      href: "/audit-assurance",
      icon: ShieldCheck,
    },
    {
      title: "Business Advisory",
      desc: "CFO services, valuation, feasibility studies, IFRS advisory and M&A support.",
      href: "/business-advisory",
      icon: Briefcase,
    },
    {
      title: "Business Support",
      desc: "Mainland and free zone company setup, secretarial, PRO and ICV services, and liquidation.",
      href: "/business-support",
      icon: Building2,
    },
    {
      title: "Anti-Money Laundering",
      desc: "AML risk assessments, compliance programmes, KYC, training and regulatory reporting.",
      href: "/aml",
      icon: FileText,
    },
  ];

  const faqs = [
    {
      q: "Do small businesses in Dubai really need professional accounting services?",
      a: "In most cases, yes. Even small businesses must keep proper records and may need to register for VAT and Corporate Tax. A professional helps you meet these obligations, often for less than the cost of a full-time hire.",
    },
    {
      q: "What is the Corporate Tax rate in the UAE?",
      a: "0% on taxable income up to AED 375,000 and 9% on taxable income above that. Qualifying free zone businesses may get a 0% rate on qualifying income if they meet the conditions.",
    },
    {
      q: "Does my business need an audit?",
      a: "For Corporate Tax, audited financial statements are required when revenue exceeds AED 50 million in a tax period, or for Qualifying Free Zone Persons. Banks, investors and free zones may also ask for them.",
    },
    {
      q: "What's the difference between bookkeeping and accounting?",
      a: "Bookkeeping records daily transactions. Accounting uses those records to prepare financial statements, tax returns and reports that show how the business is performing.",
    },
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden text-white bg-black">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src="/images/accountingpage.webp"
            alt="Dubai Business Accounting Guide 2026 - Booker Accounting & Consulting"
            priority
            fill
            sizes="100vw"
            className="object-cover object-center transform-gpu select-none"
            style={{
              WebkitTransform: "translateZ(0)",
              backfaceVisibility: "hidden",
              transformStyle: "preserve-3d",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/75 to-black/90 pointer-events-none" />
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="text-sm md:text-lg flex flex-wrap text-gray-300 gap-x-2">
              <Link href="/" className="text-white hover:text-textprimary transition-colors">
                Home
              </Link>
              <span>›</span>
              <Link href="/blog" className="text-white hover:text-textprimary transition-colors">
                Blog
              </Link>
              <span>›</span>
              <span className="text-textprimary font-medium">
                Business Guide 2026 · Dubai, UAE
              </span>
            </div>
          </motion.div>

          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4"
          >
            <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-textprimary border border-textprimary/40 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-sm">
              BUSINESS GUIDE 2026 &nbsp;·&nbsp; DUBAI, UAE
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
          >
            You run the business.<br />
            <span className="text-transparent bg-clip-text bg-textprimary">
              Who&apos;s running the numbers?
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="text-lg md:text-2xl text-gray-200 max-w-4xl leading-relaxed"
          >
            Why more Dubai businesses are turning to professional accounting services, what a good accounting partner actually does, and how to tell when it&apos;s time to stop doing it yourself.
          </motion.p>

          {/* Meta line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1 }}
            className="mt-6 text-sm text-gray-400"
          >
            Booker Accounting &amp; Consulting &nbsp;|&nbsp; November 2026 &nbsp;|&nbsp; bookeraccounting.com
          </motion.p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="min-h-screen bg-white">
        {/* Reading Progress Bar */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-textsecondary origin-left z-50"
          style={{ scaleX }}
        />

        <main className="max-w-7xl mx-auto px-6 py-16">
          {/* Quick Stat Highlights */}
          <Section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 text-center">
            <div className="p-6 bg-slate-50 rounded-2xl shadow-sm border border-slate-200 hover:border-textsecondary/40 transition-all">
              <div className="text-3xl lg:text-4xl font-bold text-textsecondary mb-2">5% / 9%</div>
              <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">
                UAE VAT &amp; CORPORATE TAX RATES
              </p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl shadow-sm border border-slate-200 hover:border-textsecondary/40 transition-all">
              <div className="text-3xl lg:text-4xl font-bold text-textsecondary mb-2">9 Months</div>
              <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">
                TAX RETURN FILING WINDOW
              </p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl shadow-sm border border-slate-200 hover:border-textsecondary/40 transition-all">
              <div className="text-3xl lg:text-4xl font-bold text-textsecondary mb-2">7+ Years</div>
              <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">
                MANDATORY RECORD RETENTION
              </p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl shadow-sm border border-slate-200 hover:border-textsecondary/40 transition-all">
              <div className="text-3xl lg:text-4xl font-bold text-textsecondary mb-2">1 July 2027</div>
              <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">
                E-INVOICING FOR SMEs (&lt; AED 50M)
              </p>
            </div>
          </Section>

          {/* Omar Narrative Introduction */}
          <Section className="mb-14">
            <div className="bg-gradient-to-r from-teal-950 via-slate-900 to-gray-950 text-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-800">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-300 text-xs font-semibold mb-6">
                <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                <span>A Common Turning Point in Dubai</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-white">
                Omar&apos;s Events Company: When Friday-Evening Bookkeeping Stops Working
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-4">
                Omar started an events company in Dubai three years ago. Business is good: more clients, bigger events, a team of twelve. He still does the accounts himself on Friday evenings, with help from a part-time bookkeeper and a folder full of receipts.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                Then three things happen in the same quarter. His Corporate Tax return is due and the numbers don&apos;t match his VAT returns. A bank asks for proper financial statements before approving a credit line. And he realises he has no idea which type of event actually makes him money.
              </p>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <p className="text-base md:text-lg text-teal-200 leading-relaxed font-medium">
                  Omar&apos;s business didn&apos;t outgrow its market. It outgrew its accounting. That is one of the most common turning points for growing businesses in Dubai.
                </p>
              </div>
            </div>
          </Section>

          {/* The Quick Version */}
          <Section className="mb-20">
            <div className="border-l-4 border-textsecondary pl-4 mb-8">
              <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">Executive Summary</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                The Quick Version (If You Only Read One Section)
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {quickPoints.map((point) => (
                <div
                  key={point.num}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-textsecondary/40 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-900 font-bold flex items-center justify-center text-lg mb-4">
                      {point.num}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {point.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {point.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* What Professional Accounting Really Means */}
          <Section className="mb-20">
            <div className="border-l-4 border-textsecondary pl-4 mb-6">
              <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">Beyond Year-End Filing</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                What Professional Accounting Really Means
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="space-y-4 text-base md:text-lg text-gray-700 leading-relaxed">
                <p>
                  Accounting is often seen as the VAT return and the year-end filing. Those matter, but they are the results of a system, not the system itself.
                </p>
                <div className="p-6 bg-teal-50/70 border border-teal-200 rounded-2xl text-teal-950 font-medium">
                  <strong>Professional accounting means financial visibility:</strong> every transaction recorded, every tax obligation met on time, and clear reports that show how the business is really performing. It turns a pile of invoices into answers you can act on.
                </div>
              </div>

              <div className="bg-slate-900 text-white p-8 rounded-3xl border border-slate-800 space-y-5">
                <h3 className="text-xl font-bold text-teal-400">
                  From Paperwork to Decision Power
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Instead of guessing whether your business can afford a new hire or why cash feels tight after a busy quarter, a structured accounting system links daily invoices, bank feeds, tax filings, and cash forecasts into one reliable source of truth.
                </p>
              </div>
            </div>
          </Section>

          {/* The UAE Rules Every Business Now Works Under */}
          <Section className="mb-20">
            <div className="border-l-4 border-textsecondary pl-4 mb-6">
              <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">Regulatory Landscape</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                The UAE Rules Every Business Now Works Under
              </h2>
            </div>

            <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-8">
              In a few years, UAE businesses have gone from VAT alone to Corporate Tax, with e-invoicing next. Each one relies on the same thing: accurate records.
            </p>

            {/* Rules Table */}
            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm bg-white mb-4">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white text-xs uppercase tracking-wider">
                    <th className="py-4 px-6 font-semibold">Area</th>
                    <th className="py-4 px-6 font-semibold">What It Means For You</th>
                    <th className="py-4 px-6 font-semibold">Key Number</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {uaeRules.map((row, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 font-bold text-gray-900 whitespace-nowrap">
                        {row.area}
                      </td>
                      <td className="py-4 px-6 text-gray-700">
                        {row.meaning}
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap">
                        <span className="inline-block px-3 py-1 rounded-full bg-teal-50 text-teal-800 font-bold text-xs border border-teal-200">
                          {row.keyNumber}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-gray-500 mb-10">
              Sources: UAE Ministry of Finance and Federal Tax Authority announcements, as of November 2026.
            </p>

            {/* BOOKER TIP CALLOUT */}
            <div className="bg-gradient-to-r from-teal-900 to-slate-900 p-6 md:p-8 rounded-2xl border-2 border-teal-500/50 shadow-sm text-white">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-teal-500 text-gray-950 font-black flex items-center justify-center shrink-0">
                  <Lightbulb className="w-6 h-6 text-gray-950" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-teal-300 block mb-1">
                    B O O K E R &nbsp; T I P
                  </span>
                  <p className="text-base md:text-lg font-medium text-white leading-relaxed">
                    A company whose financial year ends on 31 December 2025 has until 30 September 2026 to file its Corporate Tax return and pay. Start the year-end close early: the return is only as good as the accounts behind it.
                  </p>
                </div>
              </div>
            </div>
          </Section>

          {/* Doing it Yourself vs Working with a Professional */}
          <Section className="mb-20">
            <div className="border-l-4 border-textsecondary pl-4 mb-6">
              <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">Side-by-Side Comparison</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                Doing It Yourself vs. Working With a Professional
              </h2>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white text-xs uppercase tracking-wider">
                    <th className="py-4 px-6 font-semibold">Area</th>
                    <th className="py-4 px-6 font-semibold text-rose-300">Doing It Yourself</th>
                    <th className="py-4 px-6 font-semibold text-teal-300">With a Professional</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {diyVsPro.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 font-bold text-gray-900 whitespace-nowrap">
                        {item.area}
                      </td>
                      <td className="py-4 px-6 text-gray-600 bg-rose-50/30">
                        {item.diy}
                      </td>
                      <td className="py-4 px-6 text-gray-800 font-medium bg-teal-50/30">
                        {item.pro}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          {/* Seven Things a Good Accounting Partner Does */}
          <Section className="mb-20">
            <div className="border-l-4 border-textsecondary pl-4 mb-6">
              <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">Full-Scope Support</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                Seven Things a Good Accounting Partner Does for You
              </h2>
            </div>

            <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-8">
              Professional accounting services cover far more than data entry. Here is what you should expect:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sevenPartnerPillars.map((pillar) => {
                const IconComp = pillar.icon;
                return (
                  <div
                    key={pillar.num}
                    className={`p-6 rounded-2xl border transition-all flex flex-col justify-between ${
                      pillar.highlight
                        ? "md:col-span-2 lg:col-span-3 bg-gradient-to-r from-teal-950 via-slate-900 to-gray-950 text-white border-teal-700/50 shadow-md"
                        : "bg-white border-gray-200 shadow-sm hover:border-teal-500 hover:shadow-md"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                          pillar.highlight ? "bg-teal-500/20 text-teal-400" : "bg-teal-50 text-teal-800"
                        }`}>
                          <IconComp className="w-6 h-6" />
                        </div>
                        <span className={`text-sm font-black px-3 py-1 rounded-full ${
                          pillar.highlight ? "bg-teal-500 text-gray-950" : "bg-slate-100 text-slate-600"
                        }`}>
                          0{pillar.num}
                        </span>
                      </div>
                      <h3 className={`text-lg font-bold mb-2 ${pillar.highlight ? "text-white text-xl" : "text-gray-900"}`}>
                        {pillar.num}. {pillar.title}
                      </h3>
                      <p className={`text-sm leading-relaxed ${pillar.highlight ? "text-gray-300 text-base" : "text-gray-600"}`}>
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Section>

          {/* Back to Omar: What Changed */}
          <Section className="mb-20">
            <div className="bg-teal-50/70 border border-teal-200 rounded-3xl p-8 md:p-12">
              <span className="text-xs uppercase font-bold text-teal-800 tracking-wider">Case Resolution</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
                Back to Omar: What Changed
              </h2>
              <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-8">
                Once Omar&apos;s books were cleaned up and kept monthly, the answers came quickly:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {omarOutcomes.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white p-5 rounded-2xl border border-teal-100 shadow-sm flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-6 h-6 text-teal-600 shrink-0 mt-0.5" />
                    <p className="text-sm md:text-base text-gray-800 font-medium leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-5 rounded-2xl bg-slate-900 text-white text-center font-medium text-base md:text-lg">
                Omar&apos;s sales didn&apos;t change. What changed was how clearly he could see his business.
              </div>
            </div>
          </Section>

          {/* Signs It's Time to Bring in a Professional */}
          <Section className="mb-20">
            <div className="border-l-4 border-rose-600 pl-4 mb-6">
              <span className="text-xs uppercase font-bold text-rose-600 tracking-wider">Self-Assessment</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                Signs It&apos;s Time to Bring in a Professional
              </h2>
            </div>

            <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-8">
              There&apos;s no fixed size at which a business needs an accountant. These are the usual signs:
            </p>

            <div className="space-y-4">
              {warningSigns.map((sign, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-rose-50/60 border border-rose-200 flex items-start gap-4"
                >
                  <div className="w-8 h-8 rounded-full bg-rose-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                    !
                  </div>
                  <p className="text-base font-medium text-gray-900 leading-relaxed pt-0.5">
                    {sign}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          {/* How Booker Accounting & Consulting Can Help */}
          <Section className="mb-20">
            <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 border border-slate-800 shadow-sm">
              <div className="max-w-3xl mb-10">
                <span className="text-xs uppercase font-bold text-teal-400 tracking-wider">Our Practice</span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-4">
                  How Booker Accounting &amp; Consulting Can Help
                </h2>
                <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                  Booker Accounting &amp; Consulting (BAC) is a Dubai-based accounting and business consultancy in Business Bay, working with privately owned companies and entrepreneurs across the UAE.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                {bacServices.map((srv, idx) => {
                  const IconComp = srv.icon;
                  return (
                    <Link
                      key={idx}
                      href={srv.href}
                      className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-teal-400/50 transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center mb-4">
                          <IconComp className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-teal-300 transition-colors">
                          {srv.title}
                        </h3>
                        <p className="text-sm text-gray-300 leading-relaxed">
                          {srv.desc}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-400 group-hover:translate-x-1 transition-transform">
                        Explore service <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </Link>
                  );
                })}
              </div>

              <div className="p-6 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-center">
                <p className="text-base md:text-lg font-medium text-teal-200">
                  One team can set up your company, register it for tax, keep your books, file your returns, prepare you for audit and advise you as you grow.
                </p>
              </div>
            </div>
          </Section>

          {/* FAQs */}
          <Section className="mb-20">
            <div className="border-l-4 border-textsecondary pl-4 mb-8">
              <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">Questions &amp; Answers</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-gray-200 overflow-hidden bg-white shadow-sm"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 text-left font-bold text-gray-900 flex justify-between items-center hover:bg-gray-50 transition-colors"
                  >
                    <span className="text-base md:text-lg">{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${openFaq === index ? "rotate-180 text-textsecondary" : ""}`}
                    />
                  </button>
                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="px-6 pb-6 text-sm md:text-base text-gray-600 leading-relaxed border-t border-gray-100"
                      >
                        {faq.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </Section>

          {/* Closing Banner & CTA */}
          <Section className="mb-12">
            <div className="bg-gradient-to-br from-teal-950 via-slate-900 to-gray-950 text-white rounded-3xl p-8 md:p-14 text-center border border-gray-800 shadow-xl">
              <h3 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
                Focus on growing your business.<br />
                <span className="text-transparent bg-clip-text bg-textprimary">
                  Let us handle the numbers.
                </span>
              </h3>
              <p className="text-gray-300 text-base md:text-xl max-w-3xl mx-auto mb-8 leading-relaxed">
                At Booker Accounting &amp; Consulting, we keep your books accurate and up to date, handle your VAT and Corporate Tax, send you clear reports and support you with audit and advisory, so you always know where your business stands.
              </p>

              <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-8">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-textprimary text-gray-950 font-bold hover:bg-white transition-all inline-flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>Talk to our team</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={COMPANY_CREDENTIALS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold transition-all inline-flex items-center justify-center gap-2"
                >
                  <span>WhatsApp Assessment</span>
                </Link>
              </div>

              <div className="pt-6 border-t border-white/10 flex flex-col items-center gap-2 text-xs sm:text-sm text-gray-400">
                <div className="flex flex-wrap justify-center items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-teal-400" />
                    {COMPANY_CREDENTIALS.phone}
                  </span>
                  <span className="hidden sm:inline text-gray-600">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-teal-400" />
                    {COMPANY_CREDENTIALS.email}
                  </span>
                  <span className="hidden sm:inline text-gray-600">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-teal-400" />
                    www.bookeraccounting.com
                  </span>
                </div>
                <p className="inline-flex items-center gap-1.5 text-gray-400 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                  <span>
                    {COMPANY_CREDENTIALS.officeAddress.line1}, {COMPANY_CREDENTIALS.officeAddress.building}, {COMPANY_CREDENTIALS.officeAddress.area}
                  </span>
                </p>
              </div>
            </div>
          </Section>

          {/* Legal Disclaimer */}
          <div className="text-xs text-gray-400 border-t border-gray-200 pt-6 leading-relaxed">
            <p>
              This guide is general information as of November 2026, based on announcements by the UAE Ministry of Finance and Federal Tax Authority. Rules may change. The story of Omar is an illustrative example, not a real client. It is not tax or legal advice; please speak to a qualified adviser about your specific situation. © 2026 Booker Accounting &amp; Consulting.
            </p>
          </div>
        </main>
      </div>

      <FloatingActions />
      <FloatingService />
      <ContactSection />
      <Footer />
    </>
  );
}
