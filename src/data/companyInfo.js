/**
 * Single source of truth for Booker Accounting & Consulting company information,
 * verified statistics, corporate credentials, licensing, and contact details.
 */

export const COMPANY_STATS = {
  clientsServed: "500+",
  clientsServedCount: 500,
  yearsExperience: "10+",
  yearsExperienceCount: 10,
  businessHoursShort: "Mon–Sat",
  businessHoursFull: "Monday to Saturday, 9:00 AM – 6:00 PM GST",
};

export const COMPANY_CREDENTIALS = {
  legalName: "Booker Accounting & Consulting L.L.C",
  tradeName: "Booker Accounting & Consulting",
  description:
    "Booker Accounting & Consulting provides trusted accounting, bookkeeping, e-invoicing readiness, Corporate Tax & VAT consultation, AML compliance, and management advisory services across Dubai and the UAE.",
  bookingCtaLabel: "Book Free Assessment",
  bookingCtaHref: "/contact#contact-form",
  secondaryCtaLabel: "WhatsApp Us",
  tradeLicenceNumber: "1407736",
  issuingAuthority: "Dubai Department of Economy and Tourism (DET)",
  legalForm: "Limited Liability Company (LLC)",
  commercialRegisterNumber: "2711386",
  dcciMembershipNumber: "558492", // Dubai Chamber (DCCI) membership number
  licensedActivities: [
    "Tax Consultant",
    "Accounting & Bookkeeping",
    "Management Consultancies",
  ],
  registeredAddress: "Office 1801, 18th Floor, The Prism Tower, Business Bay, Dubai",
  officeAddress: {
    line1: "Office 1801, 18th Floor",
    building: "The Prism Tower",
    area: "Business Bay, Dubai",
    street: "Office 1801, 18th Floor, The Prism Tower, Business Bay",
    country: "United Arab Emirates",
    full: "Office 1801, 18th Floor, The Prism Tower, Business Bay, Dubai, United Arab Emirates",
  },
  googleMapsUrl: "https://www.google.com/maps?q=The+Prism+Tower,+Business+Bay,+Dubai",
  googleMapsEmbedUrl: "https://www.google.com/maps?q=The+Prism+Tower,+Business+Bay,+Dubai&output=embed",
  phone: "+971 4 585 3818",
  phoneDigits: "97145853818",
  email: "info@bookeraccounting.com",
  whatsappBaseUrl: "https://wa.me/97145853818",
  whatsappUrl:
    "https://wa.me/97145853818?text=Hello%20Booker%20Accounting%20%26%20Consulting%2C%20I%20would%20like%20to%20book%20a%20free%20assessment.",
  auditRegistrationNote:
    "Statutory audits are coordinated through approved, registered UAE audit partners.",
  professionalMemberships: [
    {
      code: "ACCA",
      name: "Association of Chartered Certified Accountants",
      scope: "Global standard in accounting, auditing & corporate governance",
    },
    {
      code: "CPA",
      name: "Certified Public Accountant",
      scope: "Premier certification in financial accounting & strategic advisory",
    },
    {
      code: "ICAI",
      name: "Institute of Chartered Accountants of India",
      scope: "Rigorous standards in financial reporting, corporate tax & compliance",
    },
  ],
};

export function buildWhatsAppUrl(service) {
  const msg = service
    ? `Hello Booker Accounting & Consulting, I would like a free assessment for ${service}.`
    : "Hello Booker Accounting & Consulting, I would like to book a free assessment.";
  return `https://wa.me/${COMPANY_CREDENTIALS.phoneDigits}?text=${encodeURIComponent(msg)}`;
}
