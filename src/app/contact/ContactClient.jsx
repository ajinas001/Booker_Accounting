"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  MessageCircle,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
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

export default function ContactPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />

      {/* --- HERO --- */}
      <section className="relative overflow-hidden text-white bg-black">
        <div className="absolute inset-0">
          <Image
            src="/images/contactus.webp"
            alt="Contact Booker Accounting & Consulting"
            fill
            priority
            className="object-cover object-center transform-gpu"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/50 to-black/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-28 md:py-32 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-sm md:text-lg flex justify-center md:justify-start flex-wrap text-gray-300 gap-x-2 mb-4"
          >
            <Link href="/" className="hover:text-textprimary transition-colors">
              Home
            </Link>
            <span>›</span>
            <span className="text-textprimary font-medium">Contact Us</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6"
          >
            <span className="text-transparent bg-clip-text bg-textprimary">
              Contact Us
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-lg md:text-2xl text-gray-300 max-w-3xl"
          >
            Connect with our Dubai team to ensure financial precision, compliance,
            and complete peace of mind.
          </motion.p>
        </div>
      </section>

      {/* --- CONTACT FORM DIRECTLY BELOW BANNER --- */}
      <section id="contact-form" className="scroll-mt-24 pt-12 pb-8 px-4 sm:px-6 md:px-20 bg-gray-50/70">
        <div className="max-w-4xl mx-auto">
          <ContactForm defaultService="Bookkeeping" pageSource="/contact" />
        </div>
      </section>

      {/* --- CONTACT INFO --- */}
      <motion.section
        className="py-16 px-6 md:px-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
      >
        <div className="max-w-7xl mx-auto space-y-4">
          {/* Office Location */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col md:flex-row justify-between pt-8 pb-8 border-b border-gray-200"
          >
            <div className="flex items-center gap-3 text-3xl font-normal text-gray-800 md:w-1/3 mb-4 md:mb-0">
              <MapPin className="w-8 h-8 text-gray-500" />
              <p>Office</p>
            </div>
            <div className="flex flex-col text-lg md:w-1/3 space-y-1">
              {officeAddress.map((line, i) => (
                <p key={i} className="text-gray-700 font-medium">
                  {line}
                </p>
              ))}
              <Link
                href={COMPANY_CREDENTIALS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-gray-900 font-semibold mt-6 group w-fit hover:text-textsecondary transition-colors"
              >
                <span>View on Google Maps</span>
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Business Hours */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col md:flex-row justify-between pt-8 pb-8 border-b border-gray-200"
          >
            <div className="flex items-center gap-3 text-3xl font-normal text-gray-800 md:w-1/3 mb-4 md:mb-0">
              <Clock className="w-8 h-8 text-gray-500" />
              <p>Business Hours</p>
            </div>
            <div className="text-lg text-gray-700 md:w-1/3">
              <p className="font-semibold">Monday – Saturday</p>
              <p>9:00 AM – 6:00 PM</p>
            </div>
          </motion.div>

          {/* Contact Details */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col md:flex-row justify-between pt-8 pb-8 border-b border-gray-200"
          >
            <p className="text-3xl font-normal text-gray-800 md:w-1/3 mb-4 md:mb-0">
              Get in Touch
            </p>
            <div className="flex flex-col gap-4 text-lg md:w-1/3">
              <a
                href={`tel:+${COMPANY_CREDENTIALS.phoneDigits}`}
                onClick={() => trackPhoneClick("Contact Page", "/contact")}
                className="flex items-center gap-3 hover:text-textsecondary transition-colors"
              >
                <Phone className="w-5 h-5" /> {COMPANY_CREDENTIALS.phone}
              </a>
              <a
                href={`mailto:${COMPANY_CREDENTIALS.email}`}
                className="flex items-center gap-3 hover:text-textsecondary transition-colors"
              >
                <Mail className="w-5 h-5" /> {COMPANY_CREDENTIALS.email}
              </a>
              <a
                href={buildWhatsAppUrl("Accounting & Tax Services")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("Contact Page", "/contact")}
                className="inline-flex items-center gap-2 w-fit rounded-xl bg-[#1F8F4E] hover:bg-[#197741] text-white font-semibold text-sm px-5 py-2.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> {COMPANY_CREDENTIALS.secondaryCtaLabel}
              </a>
            </div>
          </motion.div>

          {/* Social Media */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col md:flex-row justify-between pt-8 pb-4"
          >
            <p className="text-3xl font-normal text-gray-800 md:w-1/3 mb-4 md:mb-0">
              Social Media
            </p>
            <div className="flex gap-6 md:w-1/3 items-center">
              <Link
                href="https://www.facebook.com/share/1bsoQ3j3Km/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-blue-600 transition-colors"
              >
                <Facebook className="w-8 h-8" />
              </Link>
              <Link
                href="https://www.instagram.com/booker_consulting"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-pink-600 transition-colors"
              >
                <Instagram className="w-8 h-8" />
              </Link>
              <Link
                href="https://www.linkedin.com/company/bookeraccounting/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-blue-700 transition-colors"
              >
                <Linkedin className="w-8 h-8" />
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.section>

      <ScrollToTop />
      <Footer />
    </div>
  );
}
