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

const COMPACT_INPUT_CLASS =
  "w-full border-b border-gray-200 bg-transparent px-1 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#1c5e6a] focus:outline-none transition";

const INPUT_CLASS =
  "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-textsecondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-textsecondary/20 transition";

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
    const activeCode =
      countryCode === "other" ? customCountryCode.trim() : countryCode;
    const activeCodeDigits = activeCode.replace(/[^0-9]/g, "");
    const rawPhone = formData.phone.trim();
    const digitsOnly = rawPhone.replace(/[^0-9]/g, "");
    const localDigits = rawPhone.startsWith("+")
      ? activeCodeDigits && digitsOnly.startsWith(activeCodeDigits)
        ? digitsOnly.slice(activeCodeDigits.length)
        : digitsOnly
      : digitsOnly.replace(/^0+/, "");

    if (!rawPhone || localDigits.length < 7) {
      setStatus({
        submitting: false,
        error: "Please enter a valid mobile number (at least 7 digits).",
      });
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
      setStatus({
        submitting: false,
        error:
          err.message ||
          "We could not submit your enquiry right now. Your details are still here—please try again or message us on WhatsApp.",
      });
    }
  };

  const whatsappFallbackHref = buildWhatsAppUrl(formData.service);
  const fieldClass = compact ? COMPACT_INPUT_CLASS : INPUT_CLASS;

  return (
    <div
      className={`rounded-3xl border border-gray-200 bg-white shadow-xl ${
        compact ? "p-6 sm:p-7" : "p-7 sm:p-10"
      }`}
    >
      <div className={compact ? "mb-4 text-center" : "mb-7"}>
        <h2
          className={`${
            compact ? "text-xl sm:text-2xl text-[#1c5e6a]" : "text-3xl text-gray-900"
          } font-bold leading-tight`}
        >
          {heading}
        </h2>
      </div>

      {status.error && (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs sm:text-sm text-red-800 space-y-2"
        >
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <span>{status.error}</span>
          </div>
          <div>
            <a
              href={whatsappFallbackHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick(formData.service, pageSource)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1F8F4E] hover:bg-[#197741] text-white font-semibold text-xs px-3 py-1.5 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{COMPANY_CREDENTIALS.secondaryCtaLabel}</span>
            </a>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className={compact ? "space-y-2.5" : "space-y-4"} noValidate>
        {/* Honeypot anti-spam field */}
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

        <div className={compact ? "space-y-2.5" : "grid grid-cols-1 md:grid-cols-2 gap-4"}>
          <div>
            {!compact && (
              <label
                htmlFor={`fullName-${pageSource}`}
                className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
              >
                Full name *
              </label>
            )}
            <input
              id={`fullName-${pageSource}`}
              name="fullName"
              type="text"
              required
              autoComplete="name"
              placeholder={compact ? "Full Name" : "Your full name"}
              value={formData.fullName}
              onChange={handleChange}
              disabled={status.submitting}
              className={fieldClass}
            />
          </div>

          {!compact && (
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
                className={fieldClass}
              />
            </div>
          )}
        </div>

        <div>
          {!compact && (
            <label
              htmlFor={`phone-${pageSource}`}
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
            >
              Mobile number *
            </label>
          )}
          <div
            className={`flex ${
              compact
                ? "items-center gap-2 border-b border-gray-200 focus-within:border-[#1c5e6a]"
                : "flex-col sm:flex-row gap-2"
            }`}
          >
            <select
              aria-label="Country code"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              disabled={status.submitting}
              className={
                compact
                  ? "w-24 bg-transparent py-2 text-sm text-gray-700 focus:outline-none"
                  : "sm:w-40 rounded-xl border border-gray-200 bg-gray-50 px-3 py-3 text-sm text-gray-900 focus:border-textsecondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-textsecondary/20 transition"
              }
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c.code} value={c.code}>
                  {compact ? c.code : c.label}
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
                className={
                  compact
                    ? "w-14 bg-transparent py-2 text-sm text-gray-900 focus:outline-none"
                    : "sm:w-24 rounded-xl border border-gray-200 bg-gray-50 px-3 py-3 text-sm text-gray-900 focus:border-textsecondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-textsecondary/20 transition"
                }
              />
            )}

            <input
              id={`phone-${pageSource}`}
              name="phone"
              type="tel"
              required
              autoComplete="tel-national"
              placeholder={compact ? "Phone Number" : "50 123 4567"}
              value={formData.phone}
              onChange={handleChange}
              disabled={status.submitting}
              className={
                compact
                  ? "flex-1 bg-transparent py-2 px-1 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
                  : `${INPUT_CLASS} flex-1`
              }
            />
          </div>
        </div>

        {compact && (
          <div>
            <input
              id={`email-${pageSource}`}
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              disabled={status.submitting}
              className={fieldClass}
            />
          </div>
        )}

        <div className={compact ? "space-y-2.5" : "grid grid-cols-1 md:grid-cols-2 gap-4"}>
          <div>
            {!compact && (
              <label
                htmlFor={`companyName-${pageSource}`}
                className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
              >
                Company name *
              </label>
            )}
            <input
              id={`companyName-${pageSource}`}
              name="companyName"
              type="text"
              required
              autoComplete="organization"
              placeholder={compact ? "Company Name" : "Your company name"}
              value={formData.companyName}
              onChange={handleChange}
              disabled={status.submitting}
              className={fieldClass}
            />
          </div>

          <div>
            {!compact && (
              <label
                htmlFor={`service-${pageSource}`}
                className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
              >
                Service needed *
              </label>
            )}
            <select
              id={`service-${pageSource}`}
              name="service"
              required
              value={formData.service}
              onChange={handleChange}
              disabled={status.submitting}
              className={fieldClass}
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
          {!compact && (
            <label
              htmlFor={`message-${pageSource}`}
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
            >
              Message
            </label>
          )}
          <textarea
            id={`message-${pageSource}`}
            name="message"
            rows={compact ? 1 : 4}
            placeholder={
              compact
                ? "Message (optional)"
                : "Briefly share your business needs or timeline (optional)..."
            }
            value={formData.message}
            onChange={handleChange}
            disabled={status.submitting}
            className={`${fieldClass} ${compact ? "resize-none" : "resize-y"}`}
          />
        </div>

        <div className={compact ? "pt-3" : "pt-1"}>
          <button
            type="submit"
            disabled={status.submitting}
            className={`w-full inline-flex items-center justify-center gap-2 font-bold text-white transition-colors cursor-pointer disabled:opacity-60 shadow-sm ${
              compact
                ? "rounded-full bg-[#1c5e6a] hover:bg-[#154852] px-6 py-3 text-sm"
                : "rounded-xl bg-textsecondary hover:bg-teal-900 px-8 py-4 text-sm sm:text-base"
            }`}
          >
            {status.submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Sending Enquiry...</span>
              </>
            ) : (
              <>
                <span>{COMPANY_CREDENTIALS.bookingCtaLabel}</span>
                {!compact && <ArrowRight className="w-4 h-4" />}
              </>
            )}
          </button>

          <p
            className={`mt-3 text-[11px] text-gray-500 flex items-center gap-1.5 leading-snug ${
              compact ? "justify-center text-center" : ""
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-teal-700 shrink-0" />
            <span>
              By submitting, you agree to our{" "}
              <Link
                href="/privacy-policy"
                className="text-[#1c5e6a] font-semibold underline hover:text-teal-900"
              >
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