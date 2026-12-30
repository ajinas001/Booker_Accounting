"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, MotionConfig, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import ContactForm from "@/components/ContactForm";
import { COMPANY_CREDENTIALS, buildWhatsAppUrl } from "@/data/companyInfo";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/tracking";

const officeAddress = [
  COMPANY_CREDENTIALS.tradeName,
  COMPANY_CREDENTIALS.officeAddress.line1,
  COMPANY_CREDENTIALS.officeAddress.building,
  COMPANY_CREDENTIALS.officeAddress.area,
  COMPANY_CREDENTIALS.officeAddress.country,
];

const socials = [
  ["Facebook", "https://www.facebook.com/share/1bsoQ3j3Km/"],
  ["Instagram", "https://www.instagram.com/booker_consulting"],
  ["LinkedIn", "https://www.linkedin.com/company/bookeraccounting/"],
];

// Relaxed restyle of ContactForm without changing its logic
// (written out in full so Tailwind can detect each class)
const formStyles = [
  // remove the form's own card, so there is only one
  "[&>*]:!m-0 [&>*]:!max-w-none [&>*]:!border-0 [&>*]:!bg-transparent [&>*]:!p-0 [&>*]:!shadow-none",
  // relaxed spacing and clear headings
  "[&_form]:!gap-x-4 [&_form]:!gap-y-0 [&_form]:!space-y-5",
  "[&_h2]:!mb-3 [&_h2]:!text-2xl [&_h3]:!mb-3 [&_h3]:!text-2xl",
  "[&_label]:!mb-1 [&_label]:!text-sm [&_label]:!text-gray-500",
  // roomy underline fields
  "[&_input:not([type=checkbox]):not([type=radio])]:!rounded-none [&_select]:!rounded-none [&_textarea]:!rounded-none",
  "[&_input:not([type=checkbox]):not([type=radio])]:!border-0 [&_select]:!border-0 [&_textarea]:!border-0",
  "[&_input:not([type=checkbox]):not([type=radio])]:!border-b [&_select]:!border-b [&_textarea]:!border-b",
  "[&_input:not([type=checkbox]):not([type=radio])]:!border-gray-300 [&_select]:!border-gray-300 [&_textarea]:!border-gray-300",
  "[&_input:not([type=checkbox]):not([type=radio])]:!bg-transparent [&_select]:!bg-transparent [&_textarea]:!bg-transparent",
  "[&_input:not([type=checkbox]):not([type=radio])]:!py-3 [&_select]:!py-3 [&_textarea]:!py-3",
  "[&_input:not([type=checkbox]):not([type=radio])]:!text-base [&_select]:!text-base [&_textarea]:!text-base",
  "[&_textarea]:!h-24 [&_textarea]:!min-h-0",
  "[&_input:focus]:!border-gray-900 [&_select:focus]:!border-gray-900 [&_textarea:focus]:!border-gray-900",
  "[&_input:focus]:!outline-none [&_select:focus]:!outline-none [&_textarea:focus]:!outline-none",
  // button
  "[&_button[type=submit]]:!mt-4 [&_button[type=submit]]:!w-full [&_button[type=submit]]:!rounded-full",
  "[&_button[type=submit]]:!bg-gray-900 [&_button[type=submit]]:!py-4 [&_button[type=submit]]:!text-base",
  "[&_button[type=submit]]:!font-semibold [&_button[type=submit]]:!text-white",
  "[&_button[type=submit]:hover]:!bg-black [&_button[type=submit]:focus-visible]:!ring-4",
].join(" ");

// Fades and lifts a block as it scrolls into view
function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

// A thin rule that draws itself from left to right
function Line() {
  return (
    <motion.span
      aria-hidden="true"
      className="block h-px origin-left bg-gray-300"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.1, ease: "easeInOut" }}
    />
  );
}

export default function ContactPage() {
  const reduce = useReducedMotion();
  const office = useRef(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  // Hero photo zooms gently on scroll
  const { scrollY } = useScroll();
  const heroScale = useTransform(scrollY, [0, 700], [1, 1.1]);

  // Office photo opens from an inset frame to full width
  const { scrollYProgress: officeProgress } = useScroll({ target: office, offset: ["start end", "center center"] });
  const clip = useTransform(officeProgress, [0, 1], ["inset(12% 18% round 32px)", "inset(0% 0% round 0px)"]);

  const channels = [
    {
      label: "Call us",
      value: COMPANY_CREDENTIALS.phone,
      props: {
        href: `tel:+${COMPANY_CREDENTIALS.phoneDigits}`,
        onClick: () => trackPhoneClick("Contact Page", "/contact"),
      },
    },
    {
      label: "WhatsApp",
      value: COMPANY_CREDENTIALS.secondaryCtaLabel,
      props: {
        href: buildWhatsAppUrl("Accounting & Tax Services"),
        target: "_blank",
        rel: "noopener noreferrer",
        onClick: () => trackWhatsAppClick("Contact Page", "/contact"),
      },
    },
    {
      label: "Email us",
      value: COMPANY_CREDENTIALS.email,
      props: { href: `mailto:${COMPANY_CREDENTIALS.email}` },
    },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-white text-gray-900">
        {/* <motion.div aria-hidden="true" style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-textprimary" /> */}
        <Navbar />

        {/* --- HERO WITH FORM --- */}
        <header className="bg-white px-4 pb-10 pt-32 sm:px-8 lg:pt-40">
          <div className="mx-auto max-w-7xl">
            <nav aria-label="Breadcrumb" className="mb-8 flex gap-2 text-sm text-gray-500">
              <Link href="/" className="hover:text-textsecondary">Home</Link>
              <span aria-hidden="true">›</span>
              <span className="text-gray-900">Contact Us</span>
            </nav>

            <div className="grid items-end gap-8 lg:grid-cols-12">
              <h1 className="text-5xl font-medium leading-[1.05] tracking-tight sm:text-7xl lg:col-span-8 lg:text-8xl">
                {["Let’s have a", "conversation."].map((line, i) => (
                  <span key={line} className="block overflow-hidden pb-2">
                    <motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: i * 0.15, ease: "easeOut" }}>
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }} className="border-l-2 border-gray-900 pl-6 text-lg leading-relaxed text-gray-600 lg:col-span-4 lg:mb-4">
                Connect with our Dubai team to ensure financial precision, compliance,
                and complete peace of mind.
              </motion.p>
            </div>

            <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-0">
              <motion.div
                id="contact-form"
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }}
                className="relative z-10 min-w-0 scroll-mt-28 self-center rounded-[2rem] border border-gray-100 bg-white px-6 py-9 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.35)] sm:px-12 sm:py-12 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:my-14"
              >
                <div className={formStyles}>
                  <ContactForm defaultService="Bookkeeping" pageSource="/contact" />
                </div>
              </motion.div>

              <motion.div
                initial={{ clipPath: "inset(0% 100% 0% 0% round 32px)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0% round 32px)" }}
                transition={{ duration: 1.2, delay: 0.3, ease: "easeInOut" }}
                className="relative min-h-[360px] overflow-hidden rounded-[2rem] bg-black text-white lg:col-span-8 lg:col-start-1 lg:row-start-1"
              >
                <motion.div className="absolute inset-0" style={reduce ? {} : { scale: heroScale }}>
                  <Image src="/images/contactus.webp" alt="Contact Booker Accounting & Consulting" fill priority sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 sm:p-10">
                  <p className="text-sm text-gray-300">Business Hours</p>
                  <p className="mt-1 text-xl font-medium sm:text-2xl">Monday – Saturday</p>
                  <p className="text-gray-200">9:00 AM – 6:00 PM</p>
                </div>
              </motion.div>
            </div>
          </div>
        </header>

        {/* --- CONTACT ROWS --- */}
        <div className="bg-white">
          <ul className="mx-auto max-w-7xl px-6 py-16 md:py-24">
            {channels.map(({ label, value, props }, i) => (
              <li key={label}>
                <Line />
                <Reveal delay={i * 0.1}>
                  <a {...props} className="group relative flex items-center gap-4 overflow-hidden py-8 md:px-6 md:py-10">
                    <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-black transition-transform duration-500 group-hover:scale-y-100 group-focus-visible:scale-y-100" />
                    <span className="relative w-20 shrink-0 text-gray-500 md:w-52 md:text-lg">{label}</span>
                    <span className="relative min-w-0 flex-1 break-words text-lg font-semibold transition duration-500 group-hover:translate-x-3 group-hover:text-white group-focus-visible:text-white md:text-4xl">
                      {value}
                    </span>
                    <ArrowUpRight className="relative h-7 w-7 shrink-0 transition duration-500 group-hover:rotate-45 group-hover:text-textprimary group-focus-visible:text-textprimary" />
                  </a>
                </Reveal>
              </li>
            ))}
            <li><Line /></li>
          </ul>
        </div>

        {/* --- OFFICE --- */}
        <section ref={office} className="relative bg-white">
          <motion.div style={reduce ? {} : { clipPath: clip }} className="relative h-[70vh] min-h-[420px] bg-black">
            <Image src="/images/contactus.webp" alt="" fill sizes="100vw" className="object-cover opacity-50" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
              <h2 className="text-5xl font-bold tracking-tight md:text-8xl">Visit our office</h2>
              <Link
                href={COMPANY_CREDENTIALS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-semibold text-gray-900 transition-transform hover:scale-105"
              >
                View on Google Maps <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-3">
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