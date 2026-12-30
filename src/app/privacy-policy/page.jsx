import LegalPageLayout from "@/components/LegalPageLayout";
import { COMPANY_CREDENTIALS } from "@/data/companyInfo";

export const metadata = {
  title: "Privacy Policy | Booker Accounting & Consulting",
  description:
    "How Booker Accounting & Consulting L.L.C collects, uses, and protects personal data from enquiry forms, analytics, and advertising tracking in the UAE.",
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
      "When you submit an enquiry or assessment form on our Contact, Bookkeeping, or E-Invoicing pages, or contact us via phone, email, or WhatsApp, we collect:",
    ],
    bullets: [
      "Enquiry form fields: full name, mobile number, work email address, company name, selected service, and optional message",
      "Campaign & referral identifiers: the page you enquired from and Google Ads click identifier (gclid), where present, when tracking is accepted",
      "Analytics & usage data: page views, device/browser details, and button clicks (such as WhatsApp or phone clicks) via Google Analytics and Google Ads tags",
    ],
  },
  {
    heading: "3. How We Use & Store Your Data",
    paragraphs: [
      "We process your information strictly to handle your enquiry and measure website effectiveness:",
    ],
    bullets: [
      "Responding to your assessment request during business hours (Monday to Saturday, 9 AM to 6 PM)",
      "Delivering enquiry notifications to info@bookeraccounting.com and storing a secure backup record so no enquiry is lost if an email fails",
      "Preparing proposals, onboarding documentation, and KYC/compliance checks",
      "Measuring website performance and Google Ads conversion effectiveness when you accept cookies",
      "Complying with applicable UAE laws and regulatory record-keeping duties",
    ],
  },
  {
    heading: "4. Analytics, Advertising Tracking & Cookie Choices",
    paragraphs: [
      "We use Google Analytics (G-QFX59S5C1E) and Google Ads conversion tracking to understand how visitors use our website and whether our adverts lead to enquiries. Analytics and advertising tags only run when you accept cookies in our cookie consent banner. You can choose 'Essential Only' or change your preference at any time.",
    ],
  },
  {
    heading: "5. Data Sharing & Retention",
    paragraphs: [
      "We do not sell or rent your personal data to third parties. Enquiry submissions are delivered securely to our internal advisory team using email infrastructure (Resend) and retained only as long as necessary to respond to your request, deliver contracted services, or satisfy UAE statutory retention obligations.",
    ],
  },
  {
    heading: "6. Your Rights Under UAE PDPL",
    paragraphs: [
      "Subject to UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data (PDPL), you may request access to, correction of, or deletion of your personal information, or withdraw consent for analytics and advertising tracking, by emailing info@bookeraccounting.com.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      lastUpdated="December 2026"
      intro="Your privacy matters to us. This notice explains how Booker Accounting & Consulting L.L.C handles personal information from our enquiry forms, analytics, and advertising tracking."
      sections={SECTIONS}
    />
  );
}
