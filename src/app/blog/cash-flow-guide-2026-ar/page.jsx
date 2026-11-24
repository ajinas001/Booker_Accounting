import CashFlowGuideArClient from './CashFlowGuideArClient';

export const metadata = {
  title: "مبيعات جيدة وحساب بنكي فارغ؟ دليل التدفق النقدي 2026 في الإمارات | بوكر للمحاسبة",
  description: "لماذا تنفد السيولة لدى كثير من الشركات الصغيرة في الإمارات رغم قوة مبيعاتها، والفرق بين الربح والسيولة، وأين تتسرب الأموال، والعادات المحاسبية التي تحل المشكلة.",
  alternates: {
    canonical: "https://www.bookeraccounting.com/blog/cash-flow-guide-2026-ar",
  },
  openGraph: {
    title: "مبيعات جيدة وحساب بنكي فارغ؟ دليل التدفق النقدي 2026 في الإمارات | بوكر للمحاسبة",
    description: "لماذا تنفد السيولة لدى كثير من الشركات الصغيرة في الإمارات رغم قوة مبيعاتها، والفرق بين الربح والسيولة، وأين تتسرب الأموال، والعادات المحاسبية التي تحل المشكلة.",
    url: "https://www.bookeraccounting.com/blog/cash-flow-guide-2026-ar",
    images: [
      {
        url: "/images/financial.webp",
        width: 1200,
        height: 675,
        alt: "دليل التدفق النقدي في الإمارات 2026 - بوكر للمحاسبة والاستشارات",
      },
    ],
  },
  twitter: {
    title: "مبيعات جيدة وحساب بنكي فارغ؟ دليل التدفق النقدي 2026 في الإمارات | بوكر للمحاسبة",
    description: "لماذا تنفد السيولة لدى كثير من الشركات الصغيرة في الإمارات رغم قوة مبيعاتها، والفرق بين الربح والسيولة، وأين تتسرب الأموال، والعادات المحاسبية التي تحل المشكلة.",
    images: ["/images/financial.webp"],
  },
};

export default function Page() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "مبيعات جيدة وحساب بنكي فارغ؟ إليك السبب (دليل التدفق النقدي 2026 في الإمارات)",
    "description": "لماذا تنفد السيولة لدى كثير من الشركات الصغيرة في الإمارات رغم قوة مبيعاتها، والعادات المحاسبية البسيطة التي تحل المشكلة.",
    "datePublished": "2026-11-24T08:00:00Z",
    "dateModified": "2026-11-24T08:00:00Z",
    "inLanguage": "ar",
    "author": {
      "@type": "Organization",
      "name": "بوكر للمحاسبة والاستشارات"
    },
    "publisher": {
      "@type": "Organization",
      "name": "بوكر للمحاسبة والاستشارات",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.bookeraccounting.com/icon-512.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.bookeraccounting.com/blog/cash-flow-guide-2026-ar"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <CashFlowGuideArClient />
    </>
  );
}

