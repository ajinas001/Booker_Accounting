import BusinessAccountingGuide2026Client from './BusinessAccountingGuide2026Client';

export const metadata = {
  title: "You Run the Business. Who's Running the Numbers? Dubai Business Guide 2026 | Booker Accounting",
  description: "Why more Dubai businesses are turning to professional accounting services, the UAE rules every company works under, what a good accounting partner does, and signs it's time to stop doing it yourself.",
  alternates: {
    canonical: "https://www.bookeraccounting.com/blog/business-accounting-guide-2026",
  },
  openGraph: {
    title: "You Run the Business. Who's Running the Numbers? Dubai Business Guide 2026 | Booker Accounting",
    description: "Why more Dubai businesses are turning to professional accounting services, the UAE rules every company works under, what a good accounting partner does, and signs it's time to stop doing it yourself.",
    url: "https://www.bookeraccounting.com/blog/business-accounting-guide-2026",
    images: [
      {
        url: "/images/accountingpage.webp",
        width: 1200,
        height: 675,
        alt: "Dubai Business Accounting Guide 2026 - Booker Accounting & Consulting",
      },
    ],
  },
  twitter: {
    title: "You Run the Business. Who's Running the Numbers? Dubai Business Guide 2026 | Booker Accounting",
    description: "Why more Dubai businesses are turning to professional accounting services, the UAE rules every company works under, what a good accounting partner does, and signs it's time to stop doing it yourself.",
    images: ["/images/accountingpage.webp"],
  },
};

export default function Page() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "You run the business. Who's running the numbers? (Business Guide 2026 · Dubai, UAE)",
    "description": "Why more Dubai businesses are turning to professional accounting services, what a good accounting partner actually does, and how to tell when it's time to stop doing it yourself.",
    "datePublished": "2026-11-30T08:00:00Z",
    "dateModified": "2026-11-30T08:00:00Z",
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
      "@id": "https://www.bookeraccounting.com/blog/business-accounting-guide-2026"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <BusinessAccountingGuide2026Client />
    </>
  );
}
