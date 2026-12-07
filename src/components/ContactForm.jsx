"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, ArrowRight } from "lucide-react";
import { COMPANY_CREDENTIALS } from "@/data/companyInfo";

const SERVICE_OPTIONS = [
  "Accounting & Bookkeeping",
  "Corporate Tax & VAT Consultation",
  "AML Compliance",
  "Business Setup & Support",
  "Business Advisory",
  "Audit Readiness & Support",
  "General Inquiry",
];

const INPUT_CLASS =
  "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-textsecondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-textsecondary/20 transition";

/**
 * Contact & Free Assessment form wired to /api/contact.
 */
export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    companyName: "",
    service: SERVICE_OPTIONS[0],
    message: "",
  });
  const [status, setStatus] = useState({
    submitting: false,
    submitted: false,
    error: null,
  });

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
      setStatus({ submitting: false, submitted: false, error: "Please enter your full name." });
      return;
    }
    if (!formData.phone.trim()) {
      setStatus({ submitting: false, submitted: false, error: "Please enter a valid phone number." });
      return;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      setStatus({ submitting: false, submitted: false, error: "Please enter a valid email address." });
      return;
    }

    setStatus({ submitting: true, submitted: false, error: null });

    try {
      let formattedPhone = formData.phone.trim();
      if (!formattedPhone.startsWith("+")) {
        const cleaned = formattedPhone.replace(/^0+/, "");
        formattedPhone = cleaned.startsWith("971") ? `+${cleaned}` : `+971 ${cleaned}`;
      }

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          phone: formattedPhone,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to send your request. Please try again.");
      }

      setStatus({ submitting: false, submitted: true, error: null });
      setFormData({
        fullName: "",
        phone: "",
        email: "",
        companyName: "",
        service: SERVICE_OPTIONS[0],
        message: "",
      });
    } catch (err) {
      setStatus({
        submitting: false,
        submitted: false,
        error: err.message || `Could not submit form. Please contact us on ${COMPANY_CREDENTIALS.phone}.`,
      });
    }
  };

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-8 md:p-10 shadow-sm">
      <div className="mb-8">
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-textsecondary mb-2">
          Free Consultation
        </span>
        <h2 className="text-3xl font-bold text-gray-900">
          {COMPANY_CREDENTIALS.bookingCtaLabel}
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Share your business details and our Dubai team will respond during business hours (Monday – Saturday, 9:00 AM – 6:00 PM GST).
        </p>
      </div>

      {status.submitted && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Thank you — your assessment request has been received.</p>
            <p className="text-emerald-800 mt-0.5">
              A consultant from {COMPANY_CREDENTIALS.tradeName} will reach out shortly.
            </p>
          </div>
        </div>
      )}

      {status.error && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{status.error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="contact-fullName" className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Full Name *
            </label>
            <input
              id="contact-fullName"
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
            <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Phone Number (UAE) *
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="+971 50 123 4567"
              value={formData.phone}
              onChange={handleChange}
              disabled={status.submitting}
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Email Address *
            </label>
            <input
              id="contact-email"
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

          <div>
            <label htmlFor="contact-companyName" className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Company Name
            </label>
            <input
              id="contact-companyName"
              name="companyName"
              type="text"
              autoComplete="organization"
              placeholder="Company name (optional)"
              value={formData.companyName}
              onChange={handleChange}
              disabled={status.submitting}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-service" className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
            Service Needed *
          </label>
          <select
            id="contact-service"
            name="service"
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

        <div>
          <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
            How Can We Help?
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            placeholder="Briefly describe your business or tax/accounting requirements..."
            value={formData.message}
            onChange={handleChange}
            disabled={status.submitting}
            className={`${INPUT_CLASS} resize-y`}
          />
        </div>

        <button
          type="submit"
          disabled={status.submitting}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-textsecondary px-8 py-3.5 text-sm font-semibold text-white hover:bg-teal-900 transition-colors cursor-pointer disabled:opacity-60"
        >
          {status.submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending Request...</span>
            </>
          ) : (
            <>
              <span>{COMPANY_CREDENTIALS.bookingCtaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
