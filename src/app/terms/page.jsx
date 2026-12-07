import LegalPageLayout from "@/components/LegalPageLayout";
import { COMPANY_CREDENTIALS } from "@/data/companyInfo";

export const metadata = {
  title: "Terms of Use | Booker Accounting & Consulting",
  description:
    "Website terms of use and professional disclaimers for Booker Accounting & Consulting L.L.C in Dubai, UAE.",
  alternates: {
    canonical: "https://www.bookeraccounting.com/terms",
  },
};

const SECTIONS = [
  {
    heading: "1. Acceptance of Terms",
    paragraphs: [
      `By accessing or using bookeraccounting.com, you agree to these Terms of Use published by ${COMPANY_CREDENTIALS.legalName} (Dubai DET Trade Licence No. ${COMPANY_CREDENTIALS.tradeLicenceNumber}).`,
    ],
  },
  {
    heading: "2. Informational Purpose Only",
    paragraphs: [
      "Articles, guides, calculators, and service descriptions on this website provide general business, accounting, and UAE tax information. They do not constitute formal legal, tax, or audit advice, nor do they create a client-advisor engagement until a formal written engagement letter is signed.",
    ],
  },
  {
    heading: "3. Scope of Licensed Services",
    paragraphs: [
      `${COMPANY_CREDENTIALS.legalName} is licensed in Dubai for ${COMPANY_CREDENTIALS.licensedActivities.join(", ")}.`,
      COMPANY_CREDENTIALS.ftaTaxAgentNote,
      COMPANY_CREDENTIALS.auditRegistrationNote,
    ],
  },
  {
    heading: "4. Intellectual Property",
    paragraphs: [
      "All website content, branding, graphics, and original guides belong to Booker Accounting & Consulting L.L.C unless otherwise attributed. You may read and share links for personal or internal business reference, but may not republish or commercially redistribute content without written permission.",
    ],
  },
  {
    heading: "5. Governing Law",
    paragraphs: [
      "These Terms of Use are governed by the applicable laws of the United Arab Emirates, and any disputes shall be subject to the competent courts of Dubai, UAE.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms of Use"
      lastUpdated="December 2026"
      intro="Please review the terms governing your use of the Booker Accounting & Consulting website and published guides."
      sections={SECTIONS}
    />
  );
}
