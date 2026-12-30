import { Inter, Geist_Mono } from "next/font/google";
import { Poppins } from "next/font/google";
import "./globals.css";

import LenisWrapper from "@/components/LenisWrapper";
import MobileContactBar from "@/components/MobileContactBar";
import CookieConsent from "@/components/CookieConsent";
import GoogleAdsTag from "@/components/GoogleAdsTag";
import { COMPANY_CREDENTIALS } from "@/data/companyInfo";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://www.bookeraccounting.com"),

  alternates: {
    canonical: "/",
  },

  title: "Booker Accounting & Consulting",

  description: COMPANY_CREDENTIALS.description,

  keywords: [
    "Bookkeeping Services",
    "E-Invoicing Services UAE",
    "Financial Advisory",
    "Tax Compliance",
    "Business Accounting",
    "Dubai Accounting Firm",
    "UAE Accounting Services",
    "Booker Accounting & Consulting",
  ],

  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    title: "Booker Accounting & Consulting",
    description:
      "Bookkeeping, e-invoicing readiness, tax compliance, and strategic financial advisory services in the UAE.",
    url: "https://www.bookeraccounting.com",
    siteName: "Booker Accounting & Consulting",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.bookeraccounting.com/icon-512.png",
        width: 512,
        height: 512,
        alt: "Booker Accounting & Consulting Logo",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Booker Accounting & Consulting",
    description:
      "Bookkeeping, e-invoicing readiness, tax compliance, and strategic financial advisory services in the UAE.",
    images: ["https://www.bookeraccounting.com/icon-512.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`
          ${poppins.variable}
          ${inter.variable}
          ${geistMono.variable}
          antialiased pb-20 lg:pb-0
        `}
      >
        <LenisWrapper>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "AccountingService",
                name: COMPANY_CREDENTIALS.tradeName,
                legalName: COMPANY_CREDENTIALS.legalName,
                description: COMPANY_CREDENTIALS.description,
                identifier: COMPANY_CREDENTIALS.tradeLicenceNumber,
                url: "https://www.bookeraccounting.com",
                logo: "https://www.bookeraccounting.com/icon-512.png",
                telephone: `+${COMPANY_CREDENTIALS.phoneDigits}`,
                email: COMPANY_CREDENTIALS.email,

                address: {
                  "@type": "PostalAddress",
                  streetAddress: COMPANY_CREDENTIALS.officeAddress.street,
                  addressLocality: "Dubai",
                  addressCountry: "AE",
                },

                geo: {
                  "@type": "GeoCoordinates",
                  latitude: 25.1874,
                  longitude: 55.2611,
                },

                areaServed: "United Arab Emirates",

                sameAs: [
                  "https://www.linkedin.com/company/bookeraccounting/",
                  "https://www.instagram.com/booker_consulting",
                  "https://www.facebook.com/share/1bsoQ3j3Km/",
                  "https://www.trustpilot.com/review/bookeraccounting.com",
                ],

                hasOfferCatalog: {
                  "@type": "OfferCatalog",
                  name: "Services",
                  itemListElement: [
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "Bookkeeping & Accounting",
                      },
                    },
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "E-Invoicing Services",
                      },
                    },
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "Corporate Tax Advisory",
                      },
                    },
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "VAT Advisory & Compliance",
                      },
                    },
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "AML Compliance Consultancy",
                      },
                    },
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "Audit Readiness & Assurance",
                      },
                    },
                  ],
                },
              }),
            }}
          />

          {children}

          <MobileContactBar />
          <CookieConsent />
        </LenisWrapper>

        <GoogleAdsTag />
      </body>
    </html>
  );
}
