"use client";
import React, { useState, useMemo, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { FaTiktok } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { COMPANY_CREDENTIALS } from "@/data/companyInfo";

// --- Static Data ---
const SERVICES_DATA_RAW = [
  {
    title: "Audit & Assurance",
    link: "/audit-assurance",
    description:
      "• External Audit\n• Real Estate Audit\n• Internal Audit\n• Inventory Audit\n• Due Diligence Support\n• Forensic Audit",
  },
  {
    title: "Taxation",
    link: "/taxation",
    description:
      "• Corporate Tax\n• Value Added Tax (VAT)\n• Tax Consultation & Compliance",
  },
  {
    title: "Accounting & Bookkeeping",
    link: "/accounting-bookkeeping",
    description:
      "• Accounts Regulation\n• Cloud Accounting Services\n• Audit Preparation & Support\n• Accounting & Financial Reporting\n• Inventory & Asset Verification",
  },
  {
    title: "E-Invoicing",
    link: "/e-invoicing",
    description:
      "• E-Invoicing Readiness Check\n• ASP Selection & Appointment\n• Data & System Preparation\n• Testing & Go-Live Support",
  },
  {
    title: "Business Advisory Services",
    link: "/business-advisory",
    description:
      "• CFO Service\n• Business Valuation\n• Business Consultation\n• Merger & Acquisition\n• Business Process Re-engineering\n• Financial Feasibilities\n• IFRS Advisory Service",
  },
  {
    title: "Business Support Services",
    link: "/business-support",
    description:
      "• Mainland Company Formation\n• Freezone Business Setup\n• Company Secretarial Service\n• Liquidation / De-registration\n• ICV Consultancy\n• PRO Service",
  },
  {
    title: "Anti–Money Laundering (AML)",
    link: "/aml",
    description:
      "• AML Risk Assessment\n• Compliance Program Design\n• Transaction Monitoring\n• KYC & Customer Due Diligence\n• AML Training & Awareness\n• Regulatory Reporting",
  },
];

const NAV_LINKS = ["Home", "About", "Services", "Credentials", "FAQ", "Blog", "Contact"];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const closeTimeoutRef = useRef(null);
  const navRef = useRef(null);

  const openDesktopServices = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setServicesOpen(true);
  };

  const closeDesktopServices = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 160);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setIsOpen(false);
      }
    };
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  const processedServices = useMemo(() => {
    return SERVICES_DATA_RAW.map((service) => ({
      ...service,
      descriptionPoints: service.description
        .split("\n")
        .map((p) => p.replace("•", "").trim())
        .filter(Boolean),
    }));
  }, []);

  const activeService = processedServices[activeServiceIdx] || processedServices[0];

  const toggleMobileServices = () => setServicesOpen((prev) => !prev);
  const closeAllMenus = () => {
    setIsOpen(false);
    setServicesOpen(false);
  };

  return (
    <div ref={navRef}>
      <nav className="font-heading fixed top-0 left-0 w-full z-50 bg-white text-black border-b border-gray-100/80">
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-18">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <Image
                src="/images/LogoD.png"
                alt="Booker Accounting Company Logo"
                width={90}
                height={90}
                className="object-contain"
              />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center ps-0 xl:ps-20 space-x-1">
              {NAV_LINKS.map((link) => {
                const href = link === "Home" ? "/" : `/${link.toLowerCase()}`;

                if (link === "Services") {
                  return (
                    <div
                      key={link}
                      className="relative group"
                      onMouseEnter={openDesktopServices}
                      onMouseLeave={closeDesktopServices}
                    >
                      <button
                        type="button"
                        onClick={() => setServicesOpen((prev) => !prev)}
                        aria-expanded={servicesOpen}
                        className={`px-2 xl:px-4 py-2 flex items-center gap-1 text-md font-semibold transition cursor-pointer ${
                          servicesOpen
                            ? "text-textprimary"
                            : "text-textsecondary hover:text-textprimary"
                        }`}
                      >
                        {link}
                        <svg
                          className={`w-4 h-4 transition-transform duration-300 ${
                            servicesOpen ? "rotate-180" : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      <div
                        className={`absolute bottom-0 left-0 w-full h-0.5 bg-textprimary origin-left transition-transform duration-300 ${
                          servicesOpen
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </div>
                  );
                }

                return (
                  <Link
                    key={link}
                    href={href}
                    className="px-2 xl:px-4 py-2 text-md font-semibold text-textsecondary hover:text-textprimary transition relative group"
                  >
                    {link}
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-textprimary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                  </Link>
                );
              })}
            </div>

            {/* Desktop Socials */}
            <div className="hidden lg:flex justify-center items-center gap-2">
              <Link
                href="https://www.facebook.com/share/1bsoQ3j3Km/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 p-2 flex items-center justify-center rounded-full border border-textsecondary text-textsecondary text-lg hover:bg-blue-600 hover:text-white transition"
              >
                <FaFacebookF />
              </Link>
              <Link
                href="https://www.instagram.com/booker_consulting"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 p-2 flex items-center justify-center rounded-full border border-textsecondary text-textsecondary text-lg hover:bg-pink-600 hover:text-white transition"
              >
                <FaInstagram />
              </Link>
              <Link
                href="https://www.tiktok.com/@booker_accounting_consu1?_r=1&_t=ZS-97o2YdHt30H"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 p-2 flex items-center justify-center rounded-full border border-textsecondary text-textsecondary text-lg hover:bg-gray-800 hover:text-white transition"
              >
                <FaTiktok />
              </Link>
              <Link
                href="https://www.linkedin.com/company/bookeraccounting/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 p-2 flex items-center justify-center rounded-full border border-textsecondary text-textsecondary text-lg hover:bg-blue-700 hover:text-white transition"
              >
                <FaLinkedinIn />
              </Link>
              <Link
                href="mailto:info@bookeraccounting.com"
                className="w-8 h-8 p-2 flex items-center justify-center rounded-full border border-textsecondary text-textsecondary text-lg hover:bg-gray-800 hover:text-white transition"
              >
                <MdEmail />
              </Link>
            </div>

            <div>
              <Link
                href={COMPANY_CREDENTIALS.bookingCtaHref}
                className="bg-textsecondary text-white text-sm hidden rounded-md lg:block px-4 py-3 border-2 border-white hover:border-textsecondary font-small hover:bg-white transition hover:text-textsecondary"
              >
                {COMPANY_CREDENTIALS.bookingCtaLabel}
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition"
              onClick={() => {
                setIsOpen(!isOpen);
                setServicesOpen(false);
              }}
            >
              <svg
                className="w-6 h-6 text-textprimary"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {isOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* --- Mobile Menu --- */}
          <div
            className={`fixed top-14 inset-0 z-50 lg:hidden transition-[opacity] duration-300 ease-in-out bg-white flex flex-col ${
              isOpen
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
            }`}
          >
            <div className="flex-grow overflow-y-auto py-4">
              {NAV_LINKS.map((link) => {
                const href = link === "Home" ? "/" : `/${link.toLowerCase()}`;

                if (link === "Services") {
                  return (
                    <div key={link} className="flex flex-col items-start">
                      <button
                        onClick={toggleMobileServices}
                        className="w-full px-4 py-3 flex items-center ms-4 justify-start gap-1 hover:text-textprimary font-medium transition"
                      >
                        Services
                        <svg
                          className={`w-4 h-4 transition-transform duration-300 ${
                            servicesOpen ? "rotate-180" : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      <div
                        className={`transition-[max-height,opacity] duration-300 overflow-hidden ${
                          servicesOpen
                            ? "max-h-[520px] opacity-100"
                            : "max-h-0 opacity-0"
                        } w-full text-start px-6 ms-4`}
                      >
                        {processedServices.map((s) => (
                          <Link
                            key={s.title}
                            href={s.link}
                            onClick={closeAllMenus}
                            className="block py-2 text-textsecondary hover:text-textprimary text-sm transition"
                          >
                            {s.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link}
                    href={href}
                    onClick={closeAllMenus}
                    className="block px-4 py-3 ms-4 text-start hover:text-textprimary font-medium transition"
                  >
                    {link}
                  </Link>
                );
              })}
            </div>

            <div className="pb-8 border-t border-gray-100">
              <div className="px-6 pt-5">
                <Link
                  href={COMPANY_CREDENTIALS.bookingCtaHref}
                  onClick={closeAllMenus}
                  className="block w-full text-center bg-secondary text-white font-medium py-3 rounded-md border border-secondary hover:bg-transparent hover:text-secondary transition duration-300"
                >
                  {COMPANY_CREDENTIALS.bookingCtaLabel}
                </Link>
              </div>

              <div className="flex justify-center items-center gap-3 pt-5">
                <Link
                  href="https://www.facebook.com/share/1bsoQ3j3Km/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center rounded-full border border-textsecondary text-textsecondary hover:bg-blue-600 hover:text-white transition"
                >
                  <FaFacebookF />
                </Link>
                <Link
                  href="https://www.instagram.com/booker_consulting"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center rounded-full border border-textsecondary text-textsecondary hover:bg-pink-600 hover:text-white transition"
                >
                  <FaInstagram />
                </Link>
                <Link
                  href="https://www.linkedin.com/company/bookeraccounting/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center rounded-full border border-textsecondary text-textsecondary hover:bg-blue-700 hover:text-white transition"
                >
                  <FaLinkedinIn />
                </Link>
                <Link
                  href="https://www.tiktok.com/@booker_accounting_consu1?_r=1&_t=ZS-97o2YdHt30H"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center rounded-full border border-textsecondary text-textsecondary hover:bg-black hover:text-white transition"
                >
                  <FaTiktok />
                </Link>
                <Link
                  href="mailto:info@bookeraccounting.com"
                  className="w-8 h-8 flex items-center justify-center rounded-full border border-textsecondary text-textsecondary hover:bg-blue-600 hover:text-white transition"
                >
                  <MdEmail />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* --- Desktop Split-Panel Mega Menu --- */}
      <div
        onMouseEnter={openDesktopServices}
        onMouseLeave={closeDesktopServices}
        className={`hidden lg:block font-heading fixed top-[72px] left-0 right-0 z-40 transition-all duration-200 ${
          servicesOpen
            ? "opacity-100 visible translate-y-0 pointer-events-auto"
            : "opacity-0 invisible -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 pt-2">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden grid grid-cols-12 min-h-[380px]">
            {/* Left Sidebar: Service Categories */}
            <div className="col-span-5 bg-gray-50/80 border-r border-gray-100 p-4 flex flex-col justify-between">
              <div className="space-y-1">
                <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                  Our Services
                </p>
                {processedServices.map((service, idx) => {
                  const isActive = idx === activeServiceIdx;
                  return (
                    <Link
                      key={service.title}
                      href={service.link}
                      onMouseEnter={() => setActiveServiceIdx(idx)}
                      onFocus={() => setActiveServiceIdx(idx)}
                      onClick={closeAllMenus}
                      className={`group/cat flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 ${
                        isActive
                          ? "bg-white text-textprimary shadow-sm ring-1 ring-gray-200/70"
                          : "text-gray-600 hover:text-textprimary hover:bg-white/60"
                      }`}
                    >
                      <span className="truncate pr-2">{service.title}</span>
                      <svg
                        className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                          isActive
                            ? "text-textsecondary translate-x-0.5 opacity-100"
                            : "opacity-0 -translate-x-1 group-hover/cat:opacity-60 group-hover/cat:translate-x-0"
                        }`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M9 18l6-6-6-6" />
                      </svg>
                    </Link>
                  );
                })}
              </div>

              <div className="px-3 pt-4 mt-4 border-t border-gray-200/70">
                <p className="text-xs text-gray-500 leading-relaxed">
                  No matter your role or goal,{" "}
                  <span className="text-textprimary font-bold">BAC</span> adapts
                  to your needs.
                </p>
              </div>
            </div>

            {/* Right Panel: Active Service Details */}
            <div className="col-span-7 p-8 flex flex-col justify-between bg-white">
              <div>
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-gray-100">
                  <div>
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-textsecondary mb-1">
                      0{activeServiceIdx + 1} / 0{processedServices.length}
                    </span>
                    <h3 className="text-2xl font-bold text-textprimary">
                      {activeService.title}
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-6">
                  {activeService.descriptionPoints.map((point, i) => (
                    <Link
                      key={i}
                      href={activeService.link}
                      onClick={closeAllMenus}
                      className="group/pt flex items-center gap-2.5 p-3 rounded-xl border border-gray-100 bg-gray-50/40 hover:bg-gray-50 hover:border-gray-200 transition"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-textsecondary shrink-0 group-hover/pt:scale-125 transition-transform" />
                      <span className="text-sm font-medium text-gray-700 group-hover/pt:text-textprimary leading-snug">
                        {point}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs text-gray-400">
                  Tailored compliance &amp; advisory in the UAE
                </span>
                <Link
                  href={activeService.link}
                  onClick={closeAllMenus}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-textsecondary hover:text-textprimary transition group/cta"
                >
                  Explore {activeService.title}
                  <svg
                    className="w-4 h-4 transition-transform duration-150 group-hover/cta:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}