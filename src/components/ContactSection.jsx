"use client";

import { motion, MotionConfig, useScroll, useTransform, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import ContactForm from "@/components/ContactForm";
import { COMPANY_CREDENTIALS, buildWhatsAppUrl } from "@/data/companyInfo";
import { trackWhatsAppClick } from "@/lib/tracking";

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

export default function ContactSection() {
  const sectionRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <MotionConfig reducedMotion="user">
      <section ref={sectionRef} className="overflow-hidden bg-white px-4 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="grid items-end gap-8 lg:grid-cols-12"
          >
            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-secondary md:text-6xl lg:col-span-7">
              Let’s explore the possibilities together.
            </h2>
            <div className="border-l-2 border-gray-900 pl-6 lg:col-span-5">
              <p className="max-w-md text-lg text-neutral-600">
                Want to discuss how we can create value for your business?
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#home-contact-form" className="rounded-full border-2 border-gray-900 px-7 py-3 font-semibold text-gray-900 transition hover:bg-gray-900 hover:text-white">
                  {COMPANY_CREDENTIALS.bookingCtaLabel}
                </a>
                <a
                  href={buildWhatsAppUrl("Accounting & Tax Services")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick("Accounting & Tax Services", "/")}
                  className="rounded-full bg-textsecondary px-7 py-3.5 font-semibold text-white transition hover:bg-[#197741]"
                >
                  {COMPANY_CREDENTIALS.secondaryCtaLabel}
                </a>
              </div>
            </div>
          </motion.div>

          <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-0">
            <motion.div
              id="home-contact-form"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="relative z-10 min-w-0 scroll-mt-28 self-center rounded-[2rem] border border-gray-100 bg-white px-6 py-9 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.35)] sm:px-12 sm:py-12 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:my-14"
            >
              <div className={formStyles}>
                <ContactForm defaultService="Bookkeeping" pageSource="/" />
              </div>
            </motion.div>

            <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] lg:col-span-8 lg:col-start-1 lg:row-start-1">
              <motion.div className="absolute -inset-y-[8%] inset-x-0" style={reduce ? {} : { y: imageY }}>
                <Image src="/images/contact.webp" alt="Contact banner" fill sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}