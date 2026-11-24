"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
  Clock,
  ArrowRight,
  Info,
  ShieldCheck,
  AlertCircle,
  Receipt,
  FileText,
  Lightbulb,
  Globe,
  Wallet,
  TrendingDown,
  TrendingUp,
  DollarSign,
  Calendar,
  Layers,
  Building2,
  Check,
  HelpCircle,
  CreditCard,
  Package,
  PiggyBank,
  Sparkles,
  Flame,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import FloatingService from "@/components/FloatingService";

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

export default function CashFlowGuide2026Client() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const quickPoints = [
    {
      num: "1",
      title: "Profit is not cash.",
      body: "You can be profitable on paper and still not be able to pay this month's bills.",
    },
    {
      num: "2",
      title: "Timing is everything.",
      body: "The gap between invoicing a client and getting paid is where most cash problems start.",
    },
    {
      num: "3",
      title: "Small leaks add up.",
      body: "Forgotten subscriptions and quiet supplier price rises drain cash every month.",
    },
    {
      num: "4",
      title: "Compliance needs real records.",
      body: "VAT and Corporate Tax need accurate, up-to-date books, not ones rebuilt at filing time.",
    },
    {
      num: "5",
      title: "One simple habit fixes most of it:",
      body: "Record every transaction when it happens, and look at your numbers every week.",
    },
  ];

  const cashLeaks = [
    {
      title: "Slow-paying clients",
      desc: "Invoices sent but not chased. Some clients take 60 or 90 days, and you keep working for them anyway.",
      icon: Clock,
      impact: "Ties up working capital",
    },
    {
      title: "Small costs you stopped seeing",
      desc: "Software subscriptions, bank charges and memberships that renew every month without anyone checking.",
      icon: CreditCard,
      impact: "Silent monthly bleed",
    },
    {
      title: "Quiet price rises",
      desc: "A supplier adds 5% here and 8% there. Your prices stay the same, so your margin shrinks without you noticing.",
      icon: TrendingDown,
      impact: "Erodes gross margins",
    },
    {
      title: "Too much stock",
      desc: "Money tied up in materials or products sitting on shelves instead of sitting in the bank account.",
      icon: Package,
      impact: "Locked liquidity",
    },
    {
      title: "Mixing personal and business money",
      desc: "Personal spending through the business account hides the real financial picture of company health.",
      icon: PiggyBank,
      impact: "Distorts true profit",
    },
    {
      title: "Unclaimed VAT",
      desc: "Input VAT you could legally recover from the FTA, but miss because receipts are lost or not recorded.",
      icon: Receipt,
      impact: "Lost cash returns",
    },
  ];

  const karimTimeline = [
    {
      month: "March",
      action: "Buys materials and pays his team to start a AED 120,000 project",
      cashFlow: "− AED 70,000",
      status: "Out of pocket",
      isNegative: true,
    },
    {
      month: "April",
      action: "Finishes the project and sends the invoice. On paper, he's made a profit.",
      cashFlow: "Cash: still − AED 70,000",
      status: "Paper profit only",
      isNegative: true,
    },
    {
      month: "April",
      action: "Office rent and team salaries are due for the month",
      cashFlow: "Cash gets tighter",
      status: "Cash crunch point",
      isNegative: true,
    },
    {
      month: "June",
      action: "The client finally settles the invoice, 60 days after completion",
      cashFlow: "+ AED 120,000",
      status: "Cash finally arrives",
      isNegative: false,
    },
  ];

  const decisionQuestions = [
    {
      q: "Can I cover the higher rent if new projects take three months to pay?",
      why: "Ensures growth doesn't trigger unexpected insolvency during slow collection cycles.",
    },
    {
      q: "What is my real margin per project after materials, labour and overheads?",
      why: "Reveals whether winning more bids actually builds profit or just multiplies losses.",
    },
    {
      q: "How many slow months can I survive before cash runs out?",
      why: "Defines your true financial runway and emergency reserve requirements.",
    },
  ];

  const poorAccountingCosts = [
    {
      title: "The supplier you overpaid for a year",
      desc: "No one checked the invoice line items against agreed price quotes or delivery notes.",
    },
    {
      title: "The slow-paying client you kept giving credit to",
      desc: "Nobody spotted the payment delay pattern until overdue debt threatened payroll.",
    },
    {
      title: "The service that looked profitable",
      desc: "It seemed like a winner on the surface, until all direct labor and overhead costs were properly counted.",
    },
  ];

  const starterHabits = [
    {
      num: "01",
      title: "Record every transaction when it happens.",
      body: "Not weekly, not “when you get round to it.” This habit alone will reveal more problems and cash leaks than anything else.",
    },
    {
      num: "02",
      title: "Keep all invoices and receipts in one place.",
      body: "Even a dedicated shared cloud folder works at the start. The discipline of capturing everything matters far more than the software tool.",
    },
    {
      num: "03",
      title: "Spend one hour a week on your numbers.",
      body: "Nothing complicated: what came in, what went out, who owes you, and what you owe this upcoming week.",
    },
  ];

  const faqs = [
    {
      q: "Why does my business have good sales but no cash?",
      a: "Usually because of timing: you pay suppliers, staff and office rent before your clients pay you. Small hidden costs, unchased invoices, and money tied up in unsold stock make the gap even worse.",
    },
    {
      q: "What's the difference between profit and cash flow?",
      a: "Profit is what you earn on paper after deducting expenses from revenue. Cash flow is the actual money moving in and out of your bank account, and crucially, when that money moves.",
    },
    {
      q: "Do small businesses in the UAE need proper accounting records?",
      a: "Yes. UAE VAT and Corporate Tax both strictly require accurate, up-to-date accounting records. The Federal Tax Authority (FTA) can issue substantial administrative penalties for poor, incomplete, or missing records.",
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
            src="/images/financial.webp"
            alt="UAE Cash Flow Guide 2026 - Booker Accounting & Consulting"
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
          {/* Breadcrumb + Language Toggle */}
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
                Cash Flow Guide 2026 · UAE
              </span>
            </div>

            {/* Arabic Language Toggle */}
            <Link
              href="/blog/cash-flow-guide-2026-ar"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-arabic text-gray-200 hover:text-white transition-all backdrop-blur-sm"
              title="اقرأ باللغة العربية"
            >
              <Globe className="w-3.5 h-3.5 text-textprimary" />
              <span>النسخة العربية (Arabic)</span>
            </Link>
          </motion.div>

          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4"
          >
            <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-textprimary border border-textprimary/40 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-sm">
              CASH FLOW GUIDE 2026 &nbsp;·&nbsp; UAE
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
          >
            Good sales, empty bank account?<br />
            <span className="text-transparent bg-clip-text bg-textprimary">
              Here&apos;s why.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="text-lg md:text-2xl text-gray-200 max-w-4xl leading-relaxed"
          >
            Why so many small businesses in the UAE run out of cash even when sales look strong, and the simple accounting habits that fix it.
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
              <div className="text-3xl lg:text-4xl font-bold text-textsecondary mb-2">Profit ≠ Cash</div>
              <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">
                PAPER GAINS VS LIQUID REALITY
              </p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl shadow-sm border border-slate-200 hover:border-textsecondary/40 transition-all">
              <div className="text-3xl lg:text-4xl font-bold text-textsecondary mb-2">60+ Days</div>
              <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">
                AVERAGE UAE PAYMENT DELAY
              </p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl shadow-sm border border-slate-200 hover:border-textsecondary/40 transition-all">
              <div className="text-3xl lg:text-4xl font-bold text-textsecondary mb-2">6 Hidden Leaks</div>
              <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">
                DRAINING MONTHLY WORKING CAPITAL
              </p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl shadow-sm border border-slate-200 hover:border-textsecondary/40 transition-all">
              <div className="text-3xl lg:text-4xl font-bold text-textsecondary mb-2">3 Habits</div>
              <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">
                THAT PROTECT YOUR CASH FLOW
              </p>
            </div>
          </Section>

          {/* Karim Narrative Introduction */}
          <Section className="mb-14">
            <div className="bg-gradient-to-r from-teal-950 via-slate-900 to-gray-950 text-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-800">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-300 text-xs font-semibold mb-6">
                <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                <span>Real-World Scenario</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-white">
                The Story of Karim: Busy, Winning Projects, But Stressed About Payroll
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-4">
                Karim runs a small interior fit-out company in Dubai. His team is busy, the projects keep coming, and his sales this year are the best they&apos;ve ever been.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                Yet every month, the same stress returns: salaries are due, a supplier wants paying, and the bank balance is far lower than his sales suggest it should be.
              </p>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <p className="text-base md:text-lg text-teal-200 leading-relaxed">
                  Karim isn&apos;t doing anything unusual. This is one of the most common problems for small businesses in the UAE, and it&apos;s rarely about not selling enough. It&apos;s about not seeing where the money is, where it went, and when it will actually arrive.
                </p>
                <p className="text-sm text-gray-400 mt-3">
                  That&apos;s what good accounting really does. It&apos;s not just the VAT return or the year-end filing. It&apos;s what tells you whether your business is truly healthy, or just busy.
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

          {/* What Accounting Really Is */}
          <Section className="mb-20">
            <div className="border-l-4 border-textsecondary pl-4 mb-6">
              <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">Beyond Year-End Compliance</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                What Accounting Really Is (It&apos;s More Than Filing)
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="space-y-4 text-base md:text-lg text-gray-700 leading-relaxed">
                <p>
                  Ask most small business owners about accounting, and they&apos;ll mention their bookkeeper, their VAT returns, or their auditor at year-end. Those all matter, but they&apos;re the results of a system, not the system itself.
                </p>
                <div className="p-6 bg-teal-50/70 border border-teal-200 rounded-2xl text-teal-950 font-medium">
                  <strong>Accounting is financial visibility:</strong> knowing what comes in, what goes out, when and why. Without it, decisions are based on a feeling about how the month went, and that feeling is usually too optimistic.
                </div>
                <p>
                  Karim felt profitable because he was winning projects. What he wasn&apos;t tracking was how long clients took to pay him, the small costs he&apos;d stopped noticing, and the fact that his main materials supplier had raised prices eight months earlier.
                </p>
                <p className="text-gray-900 font-semibold">
                  None of that shows up in your head. It only shows up in the records.
                </p>
              </div>

              <div className="bg-slate-900 text-white p-8 rounded-3xl border border-slate-800 space-y-6">
                <h3 className="text-xl font-bold text-teal-400">
                  The Visibility Gap in Business Decisions
                </h3>
                <div className="space-y-4 text-sm text-gray-300">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0 mt-0.5">✕</div>
                    <div>
                      <strong className="text-white block">Operating on Feelings:</strong>
                      &ldquo;Sales were high this month, so we must be flush with cash to hire or upgrade.&rdquo;
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0 mt-0.5">✓</div>
                    <div>
                      <strong className="text-white block">Operating on Real Records:</strong>
                      &ldquo;We have AED 120K invoiced, but receivables won&apos;t arrive for 60 days while AED 70K in payroll and rent is due in 10 days.&rdquo;
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Section>

          {/* Profit vs Cash Flow: The Karim Project Timeline */}
          <Section className="mb-20">
            <div className="border-l-4 border-textsecondary pl-4 mb-6">
              <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">The Problem Nobody Talks About</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                Profit vs Cash Flow: What It Looked Like on a Single Project
              </h2>
            </div>

            <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-8">
              A business can show a profit and still run out of money. Here&apos;s what that looked like for Karim on a single AED 120,000 project:
            </p>

            {/* Timeline Table */}
            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm bg-white mb-8">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white text-xs uppercase tracking-wider">
                    <th className="py-4 px-6 font-semibold">Month</th>
                    <th className="py-4 px-6 font-semibold">Business Event</th>
                    <th className="py-4 px-6 font-semibold">Cash Impact</th>
                    <th className="py-4 px-6 font-semibold">Accounting Reality</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {karimTimeline.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 font-bold text-gray-900 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-100 text-gray-800 font-mono text-xs">
                          <Calendar className="w-3.5 h-3.5 text-gray-500" />
                          {item.month}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-gray-800 font-medium">
                        {item.action}
                      </td>
                      <td className={`py-4 px-6 font-mono font-bold whitespace-nowrap ${item.isNegative ? "text-rose-600" : "text-emerald-600"}`}>
                        {item.cashFlow}
                      </td>
                      <td className="py-4 px-6">
                        <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${item.isNegative ? "bg-rose-50 text-rose-700" : "bg-emerald-50 text-emerald-700"}`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-6 text-amber-950">
              <p className="text-base font-semibold mb-2">
                The project was profitable from day one. The cash only arrived three months after he started paying for it.
              </p>
              <p className="text-sm leading-relaxed text-amber-900/90">
                Your landlord doesn&apos;t accept &ldquo;the client will pay soon.&rdquo; Good accounting tracks the timing of money, not just the amount: <em>What do I owe this week? What am I owed? Is there enough in the account to cover the gap?</em>
              </p>
            </div>
          </Section>

          {/* Where the Cash Quietly Leaks Out */}
          <Section className="mb-20">
            <div className="border-l-4 border-textsecondary pl-4 mb-6">
              <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">The 6 Drains</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                Where the Cash Quietly Leaks Out
              </h2>
            </div>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-8">
              Cash flow rarely dies from a single catastrophic blow. It dies from half a dozen unnoticed leaks running in parallel:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cashLeaks.map((leak, idx) => {
                const IconComp = leak.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm hover:border-teal-500 hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center mb-4">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">
                        {leak.title}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed mb-4">
                        {leak.desc}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                      <span className="text-gray-400 font-medium">Risk:</span>
                      <span className="text-rose-600 font-semibold">{leak.impact}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </Section>

          {/* How Numbers Change Decisions */}
          <Section className="mb-20">
            <div className="border-l-4 border-textsecondary pl-4 mb-6">
              <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">Strategic Clarity</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                How the Numbers Change Your Decisions
              </h2>
            </div>

            <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-6">
              Every business decision has a financial impact: hiring, ordering stock, moving to a bigger office. All of them look different once you have real numbers in front of you.
            </p>
            <p className="text-base text-gray-700 leading-relaxed mb-8">
              Karim was thinking about taking on a bigger warehouse. The business felt like it was growing. But a feeling isn&apos;t a plan. With proper records, the right questions become easy to answer:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {decisionQuestions.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold text-sm mb-4">
                      ✓
                    </div>
                    <h3 className="text-base font-bold text-gray-900 mb-2 leading-snug">
                      {item.q}
                    </h3>
                  </div>
                  <p className="text-xs text-gray-500 mt-4 pt-3 border-t border-slate-200">
                    {item.why}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm text-gray-500 italic text-center">
              These aren&apos;t difficult questions. They just need accurate data to answer honestly.
            </p>
          </Section>

          {/* UAE Good Records Aren't Optional & BOOKER TIP */}
          <Section className="mb-20">
            <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-800 space-y-8">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-semibold mb-4">
                  <ShieldCheck className="w-4 h-4 text-teal-400" />
                  <span>UAE Regulatory Reality</span>
                </div>
                <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
                  In the UAE, Good Records Aren&apos;t Optional
                </h2>
                <p className="text-base md:text-lg text-gray-300 leading-relaxed max-w-3xl">
                  Doing business in the UAE adds an extra layer. VAT has applied since 2018, and Corporate Tax applies to financial years starting on or after 1 June 2023. Both need accurate, up-to-date financial records, not ones pieced together the week before a deadline.
                </p>
                <p className="text-sm md:text-base text-gray-400 leading-relaxed max-w-3xl mt-4">
                  The FTA can issue penalties for late filing, errors in returns and poor record keeping. For a small business already short on cash, an unexpected fine can hurt. Many owners only discover they needed better accounting when a deadline arrives.
                </p>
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
                      Clean books don&apos;t just keep you compliant. They also help you claim back the input VAT you&apos;ve paid, which puts real cash back into your bank account.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Section>

          {/* What Poor Accounting Really Costs You */}
          <Section className="mb-20">
            <div className="border-l-4 border-rose-600 pl-4 mb-6">
              <span className="text-xs uppercase font-bold text-rose-600 tracking-wider">The Real Bill</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                What Poor Accounting Really Costs You
              </h2>
            </div>

            <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-8">
              Accounting is often seen as an expense: the software, the accountant&apos;s fee, the time spent organising receipts. But that&apos;s not where the real cost is. The real cost is the decisions made without accurate numbers:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {poorAccountingCosts.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-rose-50/60 border border-rose-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-8 h-8 rounded-full bg-rose-600 text-white flex items-center justify-center font-bold text-sm mb-4">
                      !
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 rounded-2xl bg-slate-100 text-gray-800 text-center font-medium">
              Karim&apos;s problem was never his sales. It was not knowing which parts of his business were making money, and which were quietly draining it.
            </div>
          </Section>

          {/* Where to Start: 3 Habits */}
          <Section className="mb-20">
            <div className="border-l-4 border-textsecondary pl-4 mb-6">
              <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">Action Plan</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                Where to Start, Even If You&apos;ve Been Doing It Informally
              </h2>
            </div>

            <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-8">
              You don&apos;t need a complicated enterprise system on day one. Start with three simple disciplines:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {starterHabits.map((habit) => (
                <div
                  key={habit.num}
                  className="p-8 rounded-3xl bg-white border border-gray-200 shadow-sm hover:border-teal-500 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="text-3xl font-black text-textsecondary mb-4">
                      {habit.num}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {habit.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {habit.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-8 text-center text-sm text-gray-600 max-w-2xl mx-auto">
              Once these are in place, monthly profit and loss reports, cash flow forecasts and VAT and Corporate Tax returns all become much easier, because the data underneath is clean.
            </p>
          </Section>

          {/* When to Bring in a Professional */}
          <Section className="mb-20">
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 md:p-12">
              <div className="max-w-3xl">
                <span className="text-xs uppercase font-bold text-textsecondary tracking-wider">Strategic Delegation</span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6">
                  When to Bring in a Professional
                </h2>
                <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-4">
                  There comes a point where doing your own accounting stops making sense. Not because it&apos;s too hard, but because your time is worth more running the business. For most UAE small businesses, that point comes earlier than expected.
                </p>
                <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-6">
                  A good accountant does more than file returns. They notice what you&apos;ve stopped noticing: shrinking margins, creeping overheads, VAT you haven&apos;t claimed. They keep you compliant with the FTA and give you numbers you can actually trust.
                </p>
                <div className="p-4 rounded-xl bg-white border border-gray-200 inline-block text-sm font-semibold text-teal-800">
                  And the fee is usually far less than the cost of getting it wrong.
                </div>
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
                Busy is good.<br />
                <span className="text-transparent bg-clip-text bg-textprimary">
                  Profitable and cash-healthy is better.
                </span>
              </h3>
              <p className="text-gray-300 text-base md:text-xl max-w-3xl mx-auto mb-8 leading-relaxed">
                At Booker Accounting &amp; Consulting, we keep your books clean and up to date, track your cash flow, send you clear monthly reports and handle your VAT and Corporate Tax, so you always know where your money is.
              </p>
              <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-textprimary text-gray-950 font-bold hover:bg-white transition-all inline-flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>Talk to our team</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="https://wa.me/971567678156?text=Hello%20Booker%20Accounting%2C%20I%20would%20like%20assistance%20with%20our%20business%20cash%20flow%20and%20accounting."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold transition-all inline-flex items-center justify-center gap-2"
                >
                  <span>WhatsApp Assessment</span>
                </Link>
              </div>
            </div>
          </Section>

          {/* Legal Disclaimer */}
          <div className="text-xs text-gray-400 border-t border-gray-200 pt-6 leading-relaxed">
            <p>
              This guide is general information as of November 2026. The story of Karim is an illustrative example, not a real client. It is not tax or financial advice; please speak to a qualified adviser about your specific situation. © 2026 Booker Accounting &amp; Consulting.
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

