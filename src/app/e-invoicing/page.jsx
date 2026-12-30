import EInvoicingClient from "./EInvoicingClient";
import { COMPANY_CREDENTIALS } from "@/data/companyInfo";

export const metadata = {
  title: "E-Invoicing Services in UAE | Booker Accounting",
  description:
    "Get ready for UAE e-invoicing. We help you choose and appoint an accredited service provider, prepare your data and go live. Book a free assessment.",
  alternates: {
    canonical: "https://www.bookeraccounting.com/e-invoicing",
  },
  openGraph: {
    title: "E-Invoicing Services in UAE | Booker Accounting",
    description:
      "Get ready for UAE e-invoicing. We help you choose and appoint an accredited service provider, prepare your data and go live. Book a free assessment.",
    url: "https://www.bookeraccounting.com/e-invoicing",
  },
  twitter: {
    title: "E-Invoicing Services in UAE | Booker Accounting",
    description:
      "Get ready for UAE e-invoicing. We help you choose and appoint an accredited service provider, prepare your data and go live. Book a free assessment.",
  },
};

export default function EInvoicingPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "E-Invoicing Services in the UAE",
    serviceType: "E-Invoicing Readiness and Implementation Support",
    description:
      "From choosing an accredited service provider to going live, Booker Accounting & Consulting helps UAE businesses prepare data, test invoices, and implement e-invoicing.",
    url: "https://www.bookeraccounting.com/e-invoicing",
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
      <EInvoicingClient />
    </>
  );
}
