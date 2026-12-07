import LegalPageLayout from "@/components/LegalPageLayout";
import { COMPANY_CREDENTIALS } from "@/data/companyInfo";

export const metadata = {
  title: "Privacy Policy | Booker Accounting & Consulting",
  description:
    "How Booker Accounting & Consulting L.L.C collects, uses, and protects personal data in line with UAE data protection standards.",
  alternates: {
    canonical: "https://www.bookeraccounting.com/privacy-policy",
  },
};

const SECTIONS = [
  {
    heading: "1. Who We Are",
    paragraphs: [
      `${COMPANY_CREDENTIALS.legalName} (Trade Licence No. ${COMPANY_CREDENTIALS.tradeLicenceNumber}, issued by ${COMPANY_CREDENTIALS.issuingAuthority}), located at ${COMPANY_CREDENTIALS.officeAddress.full}, is responsible for personal data collected through bookeraccounting.com.`,
    ],
  },
  {
    heading: "2. Information We Collect",
    paragraphs: [
      "When you submit a consultation, assessment, or contact form, or contact us via phone, email, or WhatsApp, we may collect:",
    ],
    bullets: [
      "Contact details: full name, business email address, and phone/WhatsApp number",
      "Company details: company name, jurisdiction, and requested service category",
      "Technical usage data: page visits, device/browser metadata, and referral parameters via analytics and advertising tags",
    ],
  },
  {
    heading: "3. How We Use Your Data",
    paragraphs: ["We process your information strictly for legitimate business and client-service purposes:"],
    bullets: [
      "Responding to your consultation, accounting, tax, or advisory inquiries",
      "Preparing proposals, onboarding documentation, and KYC/compliance checks",
      "Measuring website performance and advertising campaign effectiveness",
      "Complying with applicable UAE laws and regulatory record-keeping duties",
    ],
  },
  {
    heading: "4. Data Sharing & Retention",
    paragraphs: [
      "We do not sell or rent your personal data to third parties. Inquiry submissions are delivered securely to our internal advisory team using email infrastructure (Resend) and retained only as long as necessary to respond to your request, deliver contracted services, or satisfy UAE statutory retention obligations.",
    ],
  },
  {
    heading: "5. Your Rights Under UAE PDPL",
    paragraphs: [
      "Subject to UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data (PDPL), you may request access to, correction of, or deletion of your personal information, or withdraw consent for marketing communications, by emailing us.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      lastUpdated="December 2026"
      intro="Your privacy matters to us. This notice explains how Booker Accounting & Consulting L.L.C handles personal information submitted through our website."
      sections={SECTIONS}
    />
  );
}
