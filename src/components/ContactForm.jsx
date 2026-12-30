"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  AlertCircle,
  Loader2,
  ArrowRight,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { COMPANY_CREDENTIALS, buildWhatsAppUrl } from "@/data/companyInfo";
import {
  captureGclidFromUrl,
  getStoredGclid,
  LAST_LEAD_STORAGE_KEY,
  trackWhatsAppClick,
} from "@/lib/tracking";

const SERVICE_OPTIONS = ["Bookkeeping", "E-invoicing", "Both", "Other"];

const COUNTRY_CODES = [
  { code: "+971", label: "UAE (+971)" },
  { code: "+966", label: "KSA (+966)" },
  { code: "+974", label: "Qatar (+974)" },
  { code: "+973", label: "Bahrain (+973)" },
  { code: "+968", label: "Oman (+968)" },
  { code: "+965", label: "Kuwait (+965)" },
  { code: "+44", label: "UK (+44)" },
  { code: "+1", label: "US/CA (+1)" },
  { code: "+91", label: "India (+91)" },
  { code: "other", label: "Other code" },
];

const INPUT_CLASS =
  "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-textsecondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-textsecondary/20 transition";

/**
 * Reusable Free Assessment & Enquiry Form wired to /api/contact.
 * Redirects to /thank-you on success and preserves inputs + offers WhatsApp on failure.
 */
export default function ContactForm({
  defaultService = "Bookkeeping",
  pageSource = "/contact",
  heading = COMPANY_CREDENTIALS.bookingCtaLabel,
  subtext = "Share your business details and our Dubai team will respond during business hours (Monday to Saturday, 9 AM to 6 PM).",
  compact = false,
}) {
  const router = useRouter();
  const initialService = SERVICE_OPTIONS.includes(defaultService)
    ? defaultService
    : "Bookkeeping";

  const [countryCode, setCountryCode] = useState("+971");
  const [customCountryCode, setCustomCountryCode] = useState("+");
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    companyName: "",
    service: initialService,
    message: "",
    website_url: "", // honeypot field
  });
  const renderedAtRef = useRef(0);
  const [gclid, setGclid] = useState("");
  const [status, setStatus] = useState({
    submitting: false,
    error: null,
  });

  useEffect(() => {
    renderedAtRef.current = Date.now();
    const captured = captureGclidFromUrl() || getStoredGclid();
    if (captured) setGclid(captured);
  }, []);

  useEffect(() => {
    if (SERVICE_OPTIONS.includes(defaultService)) {
      setFormData((prev) => ({ ...prev, service: defaultService }));
    }
  }, [defaultService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.error) {
      setStatus((prev) => ({ ...prev, error: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      setStatus({ submitting: false, error: "Please enter your full name." });
      return;
    }
    if (!formData.phone.trim()) {
      setStatus({ submitting: false, error: "Please enter your mobile number." });
      return;
    }
    const emailTrimmed = formData.email.trim();
    if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      setStatus({ submitting: false, error: "Please enter a valid work email address." });
      return;
    }
    if (!formData.companyName.trim()) {
      setStatus({ submitting: false, error: "Please enter your company name." });
      return;
    }
    if (!formData.service) {
      setStatus({ submitting: false, error: "Please select the service you need." });
      return;
    }

    const activeCode =
      countryCode === "other" ? customCountryCode.trim() : countryCode;
    const rawPhone = formData.phone.trim();
    const formattedPhone = rawPhone.startsWith("+")
      ? rawPhone
      : `${activeCode.startsWith("+") ? activeCode : `+${activeCode}`} ${rawPhone.replace(/^0+/, "")}`;

    setStatus({ submitting: true, error: null });

    try {
      const currentGclid = gclid || getStoredGclid() || "";
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          phone: formattedPhone,
          email: emailTrimmed,
          companyName: formData.companyName.trim(),
          service: formData.service,
          message: formData.message.trim(),
          pageSource,
          gclid: currentGclid,
          _hp: formData.website_url,
          _ts: renderedAtRef.current,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(
          data.error || "Unable to send your enquiry right now. Please try again or reach us on WhatsApp."
        );
      }

      const leadId =
        data.leadId || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

      try {
        window.sessionStorage.setItem(
          LAST_LEAD_STORAGE_KEY,
          JSON.stringify({
            leadId,
            fullName: formData.fullName.trim(),
            companyName: formData.companyName.trim(),
            service: formData.service,
            pageSource,
            gclid: currentGclid,
            submittedAt: new Date().toISOString(),
          })
        );
      } catch {
        // ignore storage restrictions
      }

      router.push("/thank-you");
    } catch (err) {
      // Preserve everything the visitor typed and offer WhatsApp fallback
      setStatus({
        submitting: false,
        error:
          err.message ||
          "We could not submit your enquiry right now. Your details are still here—please try again or message us on WhatsApp.",
      });
    }
  };

  const whatsappFallbackHref = buildWhatsAppUrl(formData.service);

  return (
    <div
      className={`rounded-3xl border border-gray-200 bg-white shadow-sm ${
        compact ? "p-6 sm:p-8" : "p-7 sm:p-10"
      }`}
    >
      <div className={compact ? "mb-5" : "mb-7"}>
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-textsecondary mb-1.5">
          Free Assessment
        </span>
        <h2 className={`${compact ? "text-2xl sm:text-3xl" : "text-3xl"} font-bold text-gray-900`}>
          {heading}
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm text-gray-600 leading-relaxed">
          {subtext}
        </p>
      </div>

      {status.error && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 space-y-3"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <span>{status.error}</span>
          </div>
          <div>
            <a
              href={whatsappFallbackHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick(formData.service, pageSource)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1F8F4E] hover:bg-[#197741] text-white font-semibold text-xs px-4 py-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{COMPANY_CREDENTIALS.secondaryCtaLabel}</span>
            </a>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Honeypot anti-spam field (hidden from human visitors) */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`hp-${pageSource}`}>Website</label>
          <input
            id={`hp-${pageSource}`}
            name="website_url"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={formData.website_url}
            onChange={handleChange}
          />
        </div>

        <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"} gap-4`}>
          <div>
            <label
              htmlFor={`fullName-${pageSource}`}
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
            >
              Full name *
            </label>
            <input
              id={`fullName-${pageSource}`}
              name="fullName"
              type="text"
              required
              autoComplete="name"
              placeholder="Your full name"
              value={formData.fullName}
              onChange={handleChange}
              disabled={status.submitting}
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label
              htmlFor={`email-${pageSource}`}
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
            >
              Work email *
            </label>
            <input
              id={`email-${pageSource}`}
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.ae"
              value={formData.email}
              onChange={handleChange}
              disabled={status.submitting}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor={`phone-${pageSource}`}
            className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
          >
            Mobile number *
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <select
              aria-label="Country code"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              disabled={status.submitting}
              className="sm:w-40 rounded-xl border border-gray-200 bg-gray-50 px-3 py-3 text-sm text-gray-900 focus:border-textsecondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-textsecondary/20 transition"
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>

            {countryCode === "other" && (
              <input
                type="text"
                aria-label="Custom country code"
                placeholder="+XX"
                value={customCountryCode}
                onChange={(e) => setCustomCountryCode(e.target.value)}
                disabled={status.submitting}
                className="sm:w-24 rounded-xl border border-gray-200 bg-gray-50 px-3 py-3 text-sm text-gray-900 focus:border-textsecondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-textsecondary/20 transition"
              />
            )}

            <input
              id={`phone-${pageSource}`}
              name="phone"
              type="tel"
              required
              autoComplete="tel-national"
              placeholder="50 123 4567"
              value={formData.phone}
              onChange={handleChange}
              disabled={status.submitting}
              className={`${INPUT_CLASS} flex-1`}
            />
          </div>
        </div>

        <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"} gap-4`}>
          <div>
            <label
              htmlFor={`companyName-${pageSource}`}
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
            >
              Company name *
            </label>
            <input
              id={`companyName-${pageSource}`}
              name="companyName"
              type="text"
              required
              autoComplete="organization"
              placeholder="Your company name"
              value={formData.companyName}
              onChange={handleChange}
              disabled={status.submitting}
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label
              htmlFor={`service-${pageSource}`}
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
            >
              Service needed *
            </label>
            <select
              id={`service-${pageSource}`}
              name="service"
              required
              value={formData.service}
              onChange={handleChange}
              disabled={status.submitting}
              className={INPUT_CLASS}
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor={`message-${pageSource}`}
            className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
          >
            Message
          </label>
          <textarea
            id={`message-${pageSource}`}
            name="message"
            rows={compact ? 3 : 4}
            placeholder="Briefly share your business needs or timeline (optional)..."
            value={formData.message}
            onChange={handleChange}
            disabled={status.submitting}
            className={`${INPUT_CLASS} resize-y`}
          />
        </div>

        <div className="pt-1">
          <button
            type="submit"
            disabled={status.submitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-textsecondary px-8 py-4 text-sm sm:text-base font-bold text-white hover:bg-teal-900 transition-colors cursor-pointer disabled:opacity-60 shadow-sm"
          >
            {status.submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Sending Enquiry...</span>
              </>
            ) : (
              <>
                <span>{COMPANY_CREDENTIALS.bookingCtaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          <p className="mt-3 text-xs text-gray-500 flex items-start gap-1.5 leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
            <span>
              By submitting, you agree that we may contact you about your enquiry. See our{" "}
              <Link href="/privacy-policy" className="text-textsecondary font-semibold underline hover:text-teal-900">
                Privacy Policy
              </Link>
              .
            </span>
          </p>
        </div>
      </form>
    </div>
  );
}
