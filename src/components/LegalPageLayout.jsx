import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { COMPANY_CREDENTIALS } from "@/data/companyInfo";

/**
 * Shared layout wrapper for legal policy pages (Privacy, Terms, Cookie Notice).
 */
export default function LegalPageLayout({ title, lastUpdated, intro, sections }) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800">
      <Navbar />

      <header className="bg-gradient-to-br from-gray-900 to-teal-900 text-white pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          <nav aria-label="Breadcrumb" className="text-sm text-gray-300 mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-textprimary font-medium">{title}</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">{title}</h1>
          <p className="mt-3 text-sm text-gray-300">
            Last updated: {lastUpdated} &bull; {COMPANY_CREDENTIALS.legalName}
          </p>
          {intro && (
            <p className="mt-5 text-base text-gray-200 max-w-3xl leading-relaxed">
              {intro}
            </p>
          )}
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-14 space-y-10">
        {sections.map((section) => (
          <section key={section.heading} className="space-y-3 border-b border-gray-100 pb-8 last:border-b-0">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900">
              {section.heading}
            </h2>
            {section.paragraphs?.map((p, idx) => (
              <p key={idx} className="text-sm md:text-base text-gray-600 leading-relaxed">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="list-disc pl-5 space-y-1.5 text-sm md:text-base text-gray-600">
                {section.bullets.map((b, idx) => (
                  <li key={idx}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <div className="rounded-2xl bg-gray-50 border border-gray-200 p-6 text-sm text-gray-600">
          <p className="font-semibold text-gray-900 mb-1">Questions or Data Requests</p>
          <p>
            Contact {COMPANY_CREDENTIALS.legalName} at{" "}
            <a href={`mailto:${COMPANY_CREDENTIALS.email}`} className="text-textsecondary font-medium underline">
              {COMPANY_CREDENTIALS.email}
            </a>{" "}
            or {COMPANY_CREDENTIALS.officeAddress.full}.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
