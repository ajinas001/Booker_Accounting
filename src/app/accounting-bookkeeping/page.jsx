import AccountingBookkeepingClient from "./AccountingBookkeepingClient";
import { COMPANY_CREDENTIALS } from "@/data/companyInfo";

export const metadata = {
  title: "Bookkeeping Services in UAE | Booker Accounting",
  description:
    "Bookkeeping services for businesses across the UAE. Accurate records, clear reports and VAT-ready books on Zoho, QuickBooks or Xero. Book a free assessment.",
  alternates: {
    canonical: "https://www.bookeraccounting.com/accounting-bookkeeping",
  },
  openGraph: {
    title: "Bookkeeping Services in UAE | Booker Accounting",
    description:
      "Bookkeeping services for businesses across the UAE. Accurate records, clear reports and VAT-ready books on Zoho, QuickBooks or Xero. Book a free assessment.",
    url: "https://www.bookeraccounting.com/accounting-bookkeeping",
  },
  twitter: {
    title: "Bookkeeping Services in UAE | Booker Accounting",
    description:
      "Bookkeeping services for businesses across the UAE. Accurate records, clear reports and VAT-ready books on Zoho, QuickBooks or Xero. Book a free assessment.",
  },
};

export default function Page() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Bookkeeping Services in the UAE",
    serviceType: "Accounting and Bookkeeping",
    description:
      "Bookkeeping services for businesses across the UAE. Accurate records, clear reports and VAT-ready books on Zoho, QuickBooks or Xero.",
    url: "https://www.bookeraccounting.com/accounting-bookkeeping",
    areaServed: {
      "@type": "Country",
      name: "United Arab Emirates",
    },
    provider: {
      "@type": "AccountingService",
      name: COMPANY_CREDENTIALS.tradeName,
      url: "https://www.bookeraccounting.com",
      telephone: `+${COMPANY_CREDENTIALS.phoneDigits}`,
      email: COMPANY_CREDENTIALS.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: COMPANY_CREDENTIALS.officeAddress.street,
        addressLocality: "Dubai",
        addressCountry: "AE",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <AccountingBookkeepingClient />
    </>
  );
}
