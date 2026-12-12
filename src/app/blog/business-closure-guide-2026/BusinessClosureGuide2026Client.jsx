"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  FileText,
  Lightbulb,
  Building2,
  FileCheck2,
  Sparkles,
  Phone,
  Mail,
  Globe,
  Clock,
  Scale,
  Users,
  Landmark,
  FileX,
  ClipboardCheck,
  XCircle,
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

export default function BusinessClosureGuide2026Client() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const quickPoints = [
    {
      num: "1",
      title: "Expiry is not cancellation.",
      body: "A licence that runs out doesn't close your company or end its obligations.",
    },
    {
      num: "2",
      title: "There's no single price.",
      body: "Government fees are only the start. Employees, leases, liquidation and tax all add to the total.",
    },
    {
      num: "3",
      title: "Tax deregistration is separate.",
      body: "Cancelling your licence does not deregister you from VAT or Corporate Tax.",
    },
    {
      num: "4",
      title: "Mainland LLCs need time.",
      body: "The liquidation notice gives creditors 45 days to claim, so closure can't happen overnight.",
    },
    {
      num: "5",
      title: "Start before the licence expires.",
      body: "It helps you avoid extra renewal costs and late fees.",
    },
  ];

  const relatedClosures = [
    "MOHRE (work permits and the establishment file)",
    "GDRFA / ICP (residence visas and the immigration establishment card)",
    "The FTA (VAT and Corporate Tax)",
    "Your bank, landlord and utility providers",
  ];

  const closureReasons = [
    {
      title: "Permanent closure",
      desc: "The business has stopped or isn't viable anymore.",
    },
    {
      title: "Restructuring",
      desc: "Moving operations into another legal entity, with the right approvals.",
    },
    {
      title: "Relocation",
      desc: "Moving to another emirate or country.",
    },
    {
      title: "Partner decisions",
      desc: "Shareholders agree to dissolve, or can't continue together.",
    },
    {
      title: "Project completed",
      desc: "The company was set up for one contract that has ended.",
    },
    {
      title: "Leaving the UAE",
      desc: "Like Sara, the owners are moving on.",
    },
    {
      title: "Visa-only licence",
      desc: "The licence was mainly for residency and is no longer needed.",
    },
  ];

  const nonCancellationRisks = [
    "Renewal costs and late fees may keep applying. Amounts differ between authorities, so check the current fee schedule.",
    "Government restrictions: unpaid fees, violations or missing filings can block other government services for the company or its owners.",
    "Employee and visa obligations stay with the company: work permits, residence visas, final wages and end-of-service benefits.",
    "VAT and Corporate Tax registrations stay open until you deregister. Returns can still be due.",
    "Lease, bank and supplier liabilities continue until they're settled or terminated.",
  ];

  const forgottenCosts = [
    {
      cost: "Visas and work permits",
      driver: "Each employee's status and permit type. MOHRE cancellation and residence visa cancellation are separate steps.",
    },
    {
      cost: "Employee settlements",
      driver: "Final salary, leave balance, notice pay and end-of-service benefits, calculated per employee under UAE labour law and their contract.",
    },
    {
      cost: "Establishment cards",
      driver: "The MOHRE and immigration establishment files may both need cancelling.",
    },
    {
      cost: "Office and EJARI",
      driver: "The EJARI fee is small. Early-termination clauses, unpaid rent, reinstatement work and utilities are usually the real cost.",
    },
    {
      cost: "Liquidator and publication",
      driver: "Needed for commercial companies on the liquidation route. Depends on how clean your records are.",
    },
    {
      cost: "Tax compliance",
      driver: "FTA deregistration is free, but final returns, reconciliations and settling any tax or penalties are not.",
    },
  ];

  const budgetExamples = [
    {
      scenario: "Sole establishment, no staff, current licence",
      drivers: "Licence cancellation, lease closure if any, tax deregistration and final filings",
      budgeting: "Start with the authority fee, then add only what applies.",
    },
    {
      scenario: "Mainland LLC, 2 employees, current licence",
      drivers: "Dissolution, liquidator, publication, staff settlements, visa cancellations, lease and tax",
      budgeting: "Get a written itemised quote from your liquidator or PRO.",
    },
    {
      scenario: "Mainland LLC, 4 employees, expired licence",
      drivers: "Everything above, plus late fees and any unpaid tax or lease liabilities",
      budgeting: "Ask the authority for a statement of account first.",
    },
  ];

  const freeZones = [
    {
      name: "DMCC",
      confirm: "Liquidation or deregistration route, publication, visa and establishment card closure, outstanding charges",
    },
    {
      name: "IFZA",
      confirm: "Current closure package, shareholder resolutions, visa clearances, any reports required",
    },
    {
      name: "JAFZA",
      confirm: "Liquidation route, liquidator requirements, immigration clearances, facility charges",
    },
    {
      name: "Meydan",
      confirm: "Entity-specific process, visa and establishment file, outstanding licence or facility charges",
    },
  ];

  const closureSteps = [
    {
      step: "1",
      title: "Review your legal and financial position.",
      desc: "Debts, bank facilities, supplier balances, employees, lease, fines and any court matters. Get statements of account.",
    },
    {
      step: "2",
      title: "Approve the closure and appoint a liquidator where required.",
      desc: "For a commercial company, a notarised shareholder resolution confirming liquidation and naming the liquidator, plus the liquidator's acceptance letter.",
    },
    {
      step: "3",
      title: "Settle your team and cancel permits and visas.",
      desc: "Final pay, leave and end-of-service first, then MOHRE cancellations, then residence visas. Don't forget the owner's visa.",
    },
    {
      step: "4",
      title: "Handle VAT and Corporate Tax.",
      desc: "File outstanding returns, submit deregistration applications on EmaraTax, settle any liabilities and keep every FTA confirmation.",
    },
    {
      step: "5",
      title: "Close the lease and EJARI.",
      desc: "Settle rent, utilities, deposits and handover with the landlord, and keep written confirmation.",
    },
    {
      step: "6",
      title: "Get NOCs and clearances.",
      desc: "Depending on your activity: Dubai Municipality, RTA, Civil Defence, DHA, KHDA or another regulator.",
    },
    {
      step: "7",
      title: "Submit the cancellation application",
      desc: "Through the Invest in Dubai portal (Mainland) or your Free Zone's channel, with the documents for your legal form.",
    },
    {
      step: "8",
      title: "Publish the liquidation notice, if required.",
      desc: "For Mainland commercial companies: two local Arabic newspapers, one day, then 45 days for creditors to claim, followed by the liquidator's final report.",
    },
    {
      step: "9",
      title: "Receive the cancellation certificate and close remaining accounts.",
      desc: "Close the bank account last, once everything has cleared.",
    },
  ];

  const documentChecklist = [
    "Trade licence (original or an accepted copy)",
    "Passports and IDs of shareholders, partners and signatories",
    "Notarised shareholder resolution and liquidator appointment, where required",
    "Liquidator acceptance letter and registration documents",
    "Lease termination and EJARI cancellation evidence",
    "NOCs from relevant government departments",
    "MOHRE, immigration and establishment card cancellation confirmations",
    "VAT and Corporate Tax deregistration applications or certificates",
    "Final financial statements or liquidation report",
    "Proof of the liquidation notice and post-notice declaration, where required",
    "Bank clearance, if the authority asks for it",
  ];

  const faqs = [
    {
      q: "How much does it cost to cancel a trade licence in Dubai?",
      a: "For a Mainland company, Invest in Dubai lists AED 1,020 for licence cancellation and AED 2,520 for company dissolution. Liquidator fees, visas, staff settlements, lease costs, tax compliance and penalties come on top. Free Zones set their own fees.",
    },
    {
      q: "How long does it take?",
      a: "It depends on your legal form and authority. For a Mainland commercial company, the liquidation notice alone gives creditors 45 days, so plan for more than that.",
    },
    {
      q: "Can I cancel an expired licence?",
      a: "Usually yes, but you may need to pay outstanding renewal fees and late penalties first. Ask your authority for a statement of account.",
    },
    {
      q: "Does cancelling my licence deregister me from VAT and Corporate Tax?",
      a: "No. Both are separate applications on EmaraTax, with their own deadlines, final returns and settlement.",
    },
    {
      q: "Can I close a company with employees or debts?",
      a: "Yes, but employee entitlements, creditor claims and tax liabilities must be dealt with through the proper process. Get legal and accounting advice if anything is disputed.",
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
            src="/images/business-supportpage.webp"
            alt="Dubai Business Closure & Trade Licence Cancellation Guide 2026 - Booker Accounting & Consulting"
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
                Business Closure Guide 2026 · Dubai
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
              BUSINESS CLOSURE GUIDE 2026 &nbsp;·&nbsp; DUBAI
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
          >
            Closing your business?<br />
            <span className="text-transparent bg-clip-text bg-textprimary">
              Don&apos;t just let the licence expire.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="text-lg md:text-2xl text-gray-200 max-w-4xl leading-relaxed"
          >
            Trade licence cancellation in Dubai: what it costs, the steps, the documents, and the tax obligations that don&apos;t disappear when the shutters come down.
          </motion.p>

          {/* Meta line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1 }}
            className="mt-6 text-sm text-gray-400"
          >
            Booker Accounting &amp; Consulting &nbsp;|&nbsp; December 2026 &nbsp;|&nbsp; bookeraccounting.com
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
              <div className="text-3xl lg:text-4xl font-bold text-textsecondary mb-2">AED 1,020</div>
              <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">
                MAINLAND LICENCE CANCELLATION FEE
              </p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl shadow-sm border border-slate-200 hover:border-textsecondary/40 transition-all">
              <div className="text-3xl lg:text-4xl font-bold text-textsecondary mb-2">AED 2,520</div>
              <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">
                COMPANY DISSOLUTION FEE
              </p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl shadow-sm border border-slate-200 hover:border-textsecondary/40 transition-all">
              <div className="text-3xl lg:text-4xl font-bold text-textsecondary mb-2">45 Days</div>
              <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">
                CREDITOR NOTICE PERIOD (LLC)
              </p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl shadow-sm border border-slate-200 hover:border-textsecondary/40 transition-all">
              <div className="text-3xl lg:text-4xl font-bold text-textsecondary mb-2">20 Days / 3 Mos</div>
              <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">
                VAT &amp; CT DEREGISTRATION WINDOWS
              </p>
            </div>
          </Section>

          {/* Sara Narrative Introduction */}
          <Section className="mb-14">
            <div className="bg-gradient-to-r from-teal-950 via-slate-900 to-gray-950 text-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-800">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-300 text-xs font-semibold mb-6">
                <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                <span>Why Letting It Expire Backfires</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-white">
                Sara&apos;s Story: &ldquo;Stop Trading, Hand Back the Keys, Done.&rdquo;
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-4">
                Sara ran a small marketing agency in Dubai for four years: a Mainland LLC, two employees and a shared office. When she decided to move back home, her plan was simple. Stop trading, hand back the keys, let the licence run out. Done.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                Six months later she found out it wasn&apos;t done at all. The licence was still on the records, late fees were building up, her employees&apos; visas still had to be dealt with, and the company was still registered for VAT and Corporate Tax, with returns still due.
              </p>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <p className="text-base md:text-lg text-teal-200 leading-relaxed font-medium">
                  Sara&apos;s story is very common. Closing a business in Dubai isn&apos;t a single step. It&apos;s a formal process, and the earlier you plan it, the cheaper and calmer it is.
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

          {/* What Does Trade Licence Cancellation Actually Mean */}
          <Section className="mb-20">
            <div className="border-l-4 border-textsecondary pl-4 mb-6">
              <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">Understanding Closure</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                What Does Trade Licence Cancellation Actually Mean?
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start mb-10">
              <div className="space-y-4 text-base md:text-lg text-gray-700 leading-relaxed">
                <p>
                  Trade licence cancellation is the formal process of closing a business and deregistering its licence with the licensing authority. For a Dubai Mainland business, that&apos;s generally the Dubai Department of Economy and Tourism (DET). A Free Zone company follows the rules of its own authority, such as DMCC, IFZA, JAFZA or Meydan.
                </p>
                <p className="font-semibold text-gray-900 pt-2">
                  It usually also means closing related registrations and accounts, for example with:
                </p>
                <ul className="space-y-2.5 text-sm md:text-base text-gray-700">
                  {relatedClosures.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Comparison: Expiry vs Proper Cancellation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-6 rounded-2xl bg-rose-50/70 border border-rose-200">
                  <div className="flex items-center gap-2 text-rose-700 font-bold text-base mb-4">
                    <XCircle className="w-5 h-5 shrink-0" />
                    <span>Letting the licence expire</span>
                  </div>
                  <ul className="space-y-3 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-rose-500 font-bold">•</span>
                      <span>Company still exists on record</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-rose-500 font-bold">•</span>
                      <span>Renewal charges and late fees can continue</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-rose-500 font-bold">•</span>
                      <span>Visa, lease and tax obligations stay open</span>
                    </li>
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-teal-50/70 border border-teal-200">
                  <div className="flex items-center gap-2 text-teal-800 font-bold text-base mb-4">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>Cancelling the licence properly</span>
                  </div>
                  <ul className="space-y-3 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-teal-600 font-bold">•</span>
                      <span>Company formally closed</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-teal-600 font-bold">•</span>
                      <span>Employees, lease and tax settled</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-teal-600 font-bold">•</span>
                      <span>Clean records and a cancellation certificate</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </Section>

          {/* When Do Businesses Usually Cancel Their Licence */}
          <Section className="mb-20">
            <div className="border-l-4 border-textsecondary pl-4 mb-6">
              <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">Common Scenarios</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                When Do Businesses Usually Cancel Their Licence?
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {closureReasons.map((reason, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    ✓
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">{reason.title}</h3>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">{reason.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* What Happens If You Don't Cancel */}
          <Section className="mb-20">
            <div className="border-l-4 border-rose-600 pl-4 mb-6">
              <span className="text-xs uppercase font-bold text-rose-600 tracking-wider">Risk Exposure</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                What Happens If You Don&apos;t Cancel?
              </h2>
            </div>

            <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-8">
              The exact consequences depend on your authority, legal form and what&apos;s still outstanding, but these are the usual ones:
            </p>

            <div className="space-y-4">
              {nonCancellationRisks.map((risk, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-rose-50/60 border border-rose-200 flex items-start gap-4"
                >
                  <div className="w-8 h-8 rounded-full bg-rose-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                    !
                  </div>
                  <p className="text-base font-medium text-gray-900 leading-relaxed pt-0.5">
                    {risk}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          {/* How Much Does It Cost to Cancel a Trade Licence in Dubai */}
          <Section className="mb-20">
            <div className="border-l-4 border-textsecondary pl-4 mb-6">
              <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">Budgeting &amp; Fees</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                How Much Does It Cost to Cancel a Trade Licence in Dubai?
              </h2>
            </div>

            <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-8">
              There&apos;s no fixed package price. The total depends on your legal form, authority, number of employees, lease, tax registrations and any penalties. For a Dubai Mainland company, the official Invest in Dubai cancellation service lists:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
              <div className="p-8 rounded-2xl bg-slate-900 text-white border border-slate-800 text-center">
                <div className="text-3xl md:text-4xl font-bold text-teal-400 mb-2">AED 1,020</div>
                <p className="text-sm font-medium text-gray-300">Licence cancellation fee</p>
              </div>
              <div className="p-8 rounded-2xl bg-slate-900 text-white border border-slate-800 text-center">
                <div className="text-3xl md:text-4xl font-bold text-teal-400 mb-2">AED 2,520</div>
                <p className="text-sm font-medium text-gray-300">Company dissolution fee</p>
              </div>
              <div className="p-8 rounded-2xl bg-slate-50 text-gray-900 border border-slate-200 text-center">
                <div className="text-2xl md:text-3xl font-bold text-textsecondary mb-2">Quoted separately</div>
                <p className="text-sm font-medium text-gray-600">Liquidator, publication, attestation and typing</p>
              </div>
            </div>

            <p className="text-xs text-gray-500 mb-12">
              Government fees as listed on the Invest in Dubai service page at the time of writing. Confirm they apply to your entity before budgeting.
            </p>

            {/* Costs People Forget to Budget For */}
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              The Costs People Forget to Budget For
            </h3>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm bg-white mb-12">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white text-xs uppercase tracking-wider">
                    <th className="py-4 px-6 font-semibold">Cost</th>
                    <th className="py-4 px-6 font-semibold">What Drives It</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {forgottenCosts.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 font-bold text-gray-900 whitespace-nowrap">
                        {item.cost}
                      </td>
                      <td className="py-4 px-6 text-gray-700 leading-relaxed">
                        {item.driver}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Three Quick Examples */}
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Three Quick Examples
            </h3>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm bg-white mb-8">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white text-xs uppercase tracking-wider">
                    <th className="py-4 px-6 font-semibold">Scenario</th>
                    <th className="py-4 px-6 font-semibold">Main Cost Drivers</th>
                    <th className="py-4 px-6 font-semibold">How to Budget</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {budgetExamples.map((ex, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 font-bold text-gray-900">
                        {ex.scenario}
                      </td>
                      <td className="py-4 px-6 text-gray-700">
                        {ex.drivers}
                      </td>
                      <td className="py-4 px-6 text-teal-800 font-medium bg-teal-50/40">
                        {ex.budgeting}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Warning Box: Careful with Average Cost Figures */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 md:p-8 flex items-start gap-4">
              <AlertTriangle className="w-7 h-7 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-amber-800 block mb-1">
                  B E &nbsp; C A R E F U L &nbsp; W I T H &nbsp; &ldquo; A V E R A G E &nbsp; C O S T &rdquo; &nbsp; F I G U R E S
                </span>
                <p className="text-sm md:text-base text-amber-950 leading-relaxed">
                  A dormant company with no liabilities and a company with unpaid fines, staff, a long lease and missing tax returns are two very different closures. Always get a case-specific quote.
                </p>
              </div>
            </div>
          </Section>

          {/* Free Zone Companies */}
          <Section className="mb-20">
            <div className="border-l-4 border-textsecondary pl-4 mb-6">
              <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">Free Zone Authorities</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                Free Zone Companies: Check With Your Authority
              </h2>
            </div>

            <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-8">
              Each Free Zone sets its own process and fees. Before budgeting, confirm with yours:
            </p>

            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm bg-white mb-4">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white text-xs uppercase tracking-wider">
                    <th className="py-4 px-6 font-semibold">Free Zone</th>
                    <th className="py-4 px-6 font-semibold">What to Confirm</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {freeZones.map((fz, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 font-bold text-gray-900 whitespace-nowrap">
                        <span className="inline-block px-3 py-1 rounded-md bg-teal-50 text-teal-900 font-bold border border-teal-200">
                          {fz.name}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-gray-700 leading-relaxed">
                        {fz.confirm}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-500">
              Ask for the latest written fee breakdown directly from the authority, not a generic online estimate.
            </p>
          </Section>

          {/* The Tax Side: What the FTA Still Expects */}
          <Section className="mb-20">
            <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 border border-slate-800 shadow-sm space-y-8">
              <div>
                <span className="text-xs uppercase font-bold text-teal-400 tracking-wider">Federal Tax Authority (FTA)</span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-4">
                  The Tax Side: What the FTA Still Expects From You
                </h2>
                <p className="text-base md:text-lg text-gray-300 leading-relaxed max-w-3xl">
                  This is the part most owners miss. Licence cancellation and tax deregistration are two separate processes. Closing with DET or your Free Zone does not close your file with the FTA.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* VAT Deregistration */}
                <div className="p-6 md:p-8 rounded-2xl bg-white/5 border border-white/10">
                  <h3 className="text-xl font-bold text-teal-300 mb-4">
                    VAT Deregistration
                  </h3>
                  <ul className="space-y-3 text-sm text-gray-300 leading-relaxed">
                    <li className="flex items-start gap-2.5">
                      <span className="text-teal-400 font-bold">•</span>
                      <span>If you&apos;re VAT registered and stop making taxable supplies, you may have to deregister. The FTA&apos;s service page currently says within <strong>20 business days</strong> of the obligation arising.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-teal-400 font-bold">•</span>
                      <span>The application through EmaraTax is free.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-teal-400 font-bold">•</span>
                      <span>Your final VAT return and payment are due no later than <strong>28 days</strong> after the deregistration effective date.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-teal-400 font-bold">•</span>
                      <span>Review assets you keep, transfer or sell when you deregister. Output VAT may apply to them.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-teal-400 font-bold">•</span>
                      <span>Deregistering doesn&apos;t stop the FTA reviewing earlier periods, so keep your records.</span>
                    </li>
                  </ul>
                </div>

                {/* Corporate Tax Deregistration */}
                <div className="p-6 md:p-8 rounded-2xl bg-white/5 border border-white/10">
                  <h3 className="text-xl font-bold text-teal-300 mb-4">
                    Corporate Tax Deregistration
                  </h3>
                  <ul className="space-y-3 text-sm text-gray-300 leading-relaxed">
                    <li className="flex items-start gap-2.5">
                      <span className="text-teal-400 font-bold">•</span>
                      <span>A company should generally apply to deregister within <strong>three months</strong> of ceasing business, dissolution or liquidation.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-teal-400 font-bold">•</span>
                      <span>The application through EmaraTax is free. The FTA may ask for the licence cancellation document and financial statements up to the cancellation date.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-teal-400 font-bold">•</span>
                      <span>Outstanding returns, tax and penalties must be settled first.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-teal-400 font-bold">•</span>
                      <span>Late Corporate Tax returns can attract <strong>AED 500 per month</strong> for the first 12 months, then <strong>AED 1,000 per month</strong>. A separate penalty can apply for late deregistration.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* BOOKER TIP CALLOUT */}
              <div className="bg-gradient-to-r from-teal-900/90 to-slate-900 p-6 md:p-8 rounded-2xl border-2 border-teal-500/50 shadow-inner">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-500 text-gray-950 font-black flex items-center justify-center shrink-0">
                    <Lightbulb className="w-6 h-6 text-gray-950" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-teal-300 block mb-1">
                      B O O K E R &nbsp; T I P
                    </span>
                    <p className="text-base md:text-lg font-medium text-white leading-relaxed">
                      Don&apos;t assume a closing company owes nothing. The rate is 0% up to AED 375,000 of taxable income and 9% above that, so your final computation should reflect your real numbers, not a guess.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Section>

          {/* Step by Step: Closing a Dubai Mainland Company */}
          <Section className="mb-20">
            <div className="border-l-4 border-textsecondary pl-4 mb-6">
              <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">9-Step Roadmap</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                Step by Step: Closing a Dubai Mainland Company
              </h2>
            </div>

            <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-8">
              The order depends on your legal form and authority. Free Zone companies should follow their own authority&apos;s checklist.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {closureSteps.map((item) => (
                <div
                  key={item.step}
                  className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm hover:border-teal-500 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-teal-900 text-white font-bold flex items-center justify-center text-base mb-4">
                      {item.step}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* Your Document Preparation List */}
          <Section className="mb-20">
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 md:p-12">
              <div className="flex items-center gap-3 mb-4">
                <ClipboardCheck className="w-7 h-7 text-textsecondary shrink-0" />
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                  Your Document Preparation List
                </h2>
              </div>
              <p className="text-base text-gray-700 mb-8">
                The exact list depends on your legal form and authority, but have these ready:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {documentChecklist.map((doc, idx) => (
                  <div
                    key={idx}
                    className="bg-white p-4 rounded-xl border border-gray-200 flex items-start gap-3"
                  >
                    <span className="w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      ✓
                    </span>
                    <span className="text-sm md:text-base text-gray-800 font-medium leading-snug">
                      {doc}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          {/* Back to Sara */}
          <Section className="mb-20">
            <div className="bg-teal-50/70 border border-teal-200 rounded-3xl p-8 md:p-12">
              <span className="text-xs uppercase font-bold text-teal-800 tracking-wider">Key Takeaway</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
                Back to Sara
              </h2>
              <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-6">
                Sara&apos;s closure took longer and cost more than it needed to, mostly because of the months the licence sat expired and the tax filings that piled up in the meantime. Had she started two months before expiry, she could have settled her team, filed her final returns and run the liquidation notice period while the licence was still current.
              </p>
              <div className="p-5 rounded-2xl bg-slate-900 text-white text-center font-semibold text-base md:text-lg">
                The lesson: the best time to plan a closure is before the licence expires, not after.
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
                Closing a chapter?<br />
                <span className="text-transparent bg-clip-text bg-textprimary">
                  Let&apos;s close it properly.
                </span>
              </h3>
              <p className="text-gray-300 text-base md:text-xl max-w-3xl mx-auto mb-8 leading-relaxed">
                At Booker Accounting &amp; Consulting, we handle the numbers side of your business closure: reviewing your records, preparing final financial statements, filing your final VAT and Corporate Tax returns, deregistering you with the FTA and coordinating with your liquidator. So when you close the door, it stays closed.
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

              <div className="pt-6 border-t border-white/10 flex flex-wrap justify-center items-center gap-4 text-xs sm:text-sm text-gray-400">
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-teal-400" />
                  www.bookeraccounting.com
                </span>
                <span className="hidden sm:inline text-gray-600">|</span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-teal-400" />
                  {COMPANY_CREDENTIALS.email}
                </span>
                <span className="hidden sm:inline text-gray-600">|</span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-teal-400" />
                  {COMPANY_CREDENTIALS.phone}
                </span>
              </div>
            </div>
          </Section>

          {/* Legal Disclaimer */}
          <div className="text-xs text-gray-400 border-t border-gray-200 pt-6 leading-relaxed">
            <p>
              This guide is general information as of December 2026. Fees, deadlines and procedures are set by DET, the Free Zone authorities and the FTA and can change, so confirm current requirements before acting. The story of Sara is an illustrative example, not a real client. It is not legal or tax advice; please speak to a qualified adviser about your specific situation. © 2026 Booker Accounting &amp; Consulting.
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
