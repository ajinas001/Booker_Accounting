import CashFlowGuide2026Client from './CashFlowGuide2026Client';

export const metadata = {
  title: "Good Sales, Empty Bank Account? UAE Cash Flow Guide 2026 | Booker Accounting",
  description: "Why small businesses in the UAE run out of cash even when sales look strong, profit vs cash flow explained, where cash leaks out, and simple accounting habits that fix it.",
  alternates: {
    canonical: "https://www.bookeraccounting.com/blog/cash-flow-guide-2026",
  },
  openGraph: {
    title: "Good Sales, Empty Bank Account? UAE Cash Flow Guide 2026 | Booker Accounting",
    description: "Why small businesses in the UAE run out of cash even when sales look strong, profit vs cash flow explained, where cash leaks out, and simple accounting habits that fix it.",
    url: "https://www.bookeraccounting.com/blog/cash-flow-guide-2026",
    images: [
      {
        url: "/images/financial.webp",
        width: 1200,
        height: 675,
        alt: "UAE Cash Flow Guide 2026 - Booker Accounting & Consulting",
      },
    ],
  },
  twitter: {
    title: "Good Sales, Empty Bank Account? UAE Cash Flow Guide 2026 | Booker Accounting",
    description: "Why small businesses in the UAE run out of cash even when sales look strong, profit vs cash flow explained, where cash leaks out, and simple accounting habits that fix it.",
    images: ["/images/financial.webp"],
  },
};

export default function Page() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Good sales, empty bank account? Here's why. (UAE Cash Flow Guide 2026)",
    "description": "Why so many small businesses in the UAE run out of cash even when sales look strong, and the simple accounting habits that fix it.",
    "datePublished": "2026-11-24T08:00:00Z",
    "dateModified": "2026-11-24T08:00:00Z",
    "author": {
      "@type": "Organization",
      "name": "Booker Accounting & Consulting"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Booker Accounting & Consulting",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.bookeraccounting.com/icon-512.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.bookeraccounting.com/blog/cash-flow-guide-2026"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <CashFlowGuide2026Client />
    </>
  );
}

