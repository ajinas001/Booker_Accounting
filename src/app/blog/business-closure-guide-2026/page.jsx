import BusinessClosureGuide2026Client from './BusinessClosureGuide2026Client';

export const metadata = {
  title: "Closing Your Business? Trade Licence Cancellation in Dubai (2026 Guide) | Booker Accounting",
  description: "Trade licence cancellation in Dubai: what it costs, the 9 steps, required documents, Free Zone vs Mainland rules, and the VAT & Corporate Tax obligations that remain.",
  alternates: {
    canonical: "https://www.bookeraccounting.com/blog/business-closure-guide-2026",
  },
  openGraph: {
    title: "Closing Your Business? Trade Licence Cancellation in Dubai (2026 Guide) | Booker Accounting",
    description: "Trade licence cancellation in Dubai: what it costs, the 9 steps, required documents, Free Zone vs Mainland rules, and the VAT & Corporate Tax obligations that remain.",
    url: "https://www.bookeraccounting.com/blog/business-closure-guide-2026",
    images: [
      {
        url: "/images/business-supportpage.webp",
        width: 1200,
        height: 675,
        alt: "Dubai Business Closure & Trade Licence Cancellation Guide 2026 - Booker Accounting & Consulting",
      },
    ],
  },
  twitter: {
    title: "Closing Your Business? Trade Licence Cancellation in Dubai (2026 Guide) | Booker Accounting",
    description: "Trade licence cancellation in Dubai: what it costs, the 9 steps, required documents, Free Zone vs Mainland rules, and the VAT & Corporate Tax obligations that remain.",
    images: ["/images/business-supportpage.webp"],
  },
};

export default function Page() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Closing your business? Don't just let the licence expire. (Business Closure Guide 2026 · Dubai)",
    "description": "Trade licence cancellation in Dubai: what it costs, the steps, the documents, and the tax obligations that don't disappear when the shutters come down.",
    "datePublished": "2026-12-12T08:00:00Z",
    "dateModified": "2026-12-12T08:00:00Z",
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
      "@id": "https://www.bookeraccounting.com/blog/business-closure-guide-2026"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <BusinessClosureGuide2026Client />
    </>
  );
}
