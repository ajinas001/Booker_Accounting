import TaxationClient from './TaxationClient';

export const metadata = {
  title: "Corporate Tax & VAT Advisory Services in Dubai | Booker Accounting",
  description: "Corporate tax & VAT advisory in Dubai. Filing, transfer pricing & audits. Avoid penalties — talk to us.",
  alternates: {
    canonical: "https://www.bookeraccounting.com/taxation",
  },
  openGraph: {
    title: "Corporate Tax & VAT Advisory Services in Dubai | Booker Accounting",
    description: "Corporate tax & VAT advisory in Dubai. Filing, transfer pricing & audits. Avoid penalties — talk to us.",
    url: "https://www.bookeraccounting.com/taxation",
  },
  twitter: {
    title: "Corporate Tax & VAT Advisory Services in Dubai | Booker Accounting",
    description: "Corporate tax & VAT advisory in Dubai. Filing, transfer pricing & audits. Avoid penalties — talk to us.",
  }
};

export default function Page() {
  return <TaxationClient />;
}
