import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata = {
  title: "Cookie Notice | Booker Accounting & Consulting",
  description:
    "Information about essential, analytics, and advertising cookies used on bookeraccounting.com.",
  alternates: {
    canonical: "https://www.bookeraccounting.com/cookie-policy",
  },
};

const SECTIONS = [
  {
    heading: "1. What Are Cookies?",
    paragraphs: [
      "Cookies and similar browser storage technologies are small files placed on your device to help websites function reliably, remember preferences, and measure traffic and campaign performance.",
    ],
  },
  {
    heading: "2. Types of Cookies We Use",
    paragraphs: ["bookeraccounting.com uses the following categories of cookies and storage:"],
    bullets: [
      "Essential & Functional Storage: Supports navigation, form submission states, and temporary session confirmation details after submitting a consultation request.",
      "Analytics Cookies (Google Analytics): Helps us understand aggregate traffic, page engagement, and visitor journeys so we can improve our guides and services.",
      "Advertising Conversion Tags (Google Ads): Measures whether visitors who click our search ads complete a consultation request on our website.",
    ],
  },
  {
    heading: "3. Managing Cookie Preferences",
    paragraphs: [
      "You can control, block, or delete cookies at any time through your browser settings (such as Chrome, Safari, Edge, or Firefox). Blocking certain cookies may limit analytics measurement but will not stop you from viewing our pages or contacting our team.",
    ],
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout
      title="Cookie Notice"
      lastUpdated="December 2026"
      intro="This Cookie Notice explains how Booker Accounting & Consulting uses cookies and analytics tags on our website."
      sections={SECTIONS}
    />
  );
}
