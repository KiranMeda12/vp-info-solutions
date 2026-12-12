import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { WorkshopPopup } from "@/components/common/WorkshopPopup";
import { COMPANY_INFO, CORE_VERTICALS, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${COMPANY_INFO.name} | Tally Prime, Audit, Law Firm, HR & Media Solutions`,
    template: `%s | ${COMPANY_INFO.shortName}`,
  },
  description:
    "Vinoda Prabhakar Info Solutions Pvt. Ltd. (28+ Years Leadership, Bengaluru) — Authorized Tally Prime Partner, GST & Income Tax, GST & Income Tax Litigation, Vinoda Prabhakar Law Firm, HR & Staffing Services, and Media House.",
  keywords: [
    "Vinoda Prabhakar Info Solutions",
    "Vinoda Prabhakar Info Solutions Pvt Ltd",
    "VP Info Solutions",
    "VP Info Solutions Bengaluru",
    "HR Prabhakar",
    "Vinoda Prabhakar",
    "H.R. Prabhakar & Co",
    "Vinoda Prabhakar Law Firm",
    "VP Law Firm Bengaluru",
    "VP HR Consulting",
    "VP Media House",
    "Sakkat Suddi",
    "Authorized Tally Prime Partner Bengaluru",
    "Tally Prime Partner Horamavu",
    "Tally Prime Partner Kalyan Nagar",
    "Tally Prime Software Sales and Licensing",
    "Tally Prime on Cloud",
    "Tally TDL Customization",
    "Tally AMC Technical Support",
    "Tally GST e-Invoicing Setup",
    "GST and Income Tax Services Bengaluru",
    "Statutory Audit and Tax Audit Support",
    "Internal Audit and MIS Reporting",
    "Bookkeeping and Financial Management",
    "GST Registration and Return Filing",
    "GSTR-1 GSTR-3B GSTR-9 GSTR-9C Filing",
    "GST Show Cause Notice DRC-01 DRC-07",
    "GST Appeals Section 107",
    "GSTAT Tribunal Appeals",
    "Income Tax Return Filing Bengaluru",
    "Income Tax Litigation CIT(A) ITAT",
    "High Court Tax Writ Petitions Karnataka",
    "Supreme Court Tax Appeals SLP",
    "Property and Real Estate Legal Advice Bengaluru",
    "Civil and Commercial Litigation Bengaluru",
    "Loan Agreement Drafting and Due Diligence",
    "Private Limited Company Incorporation Bengaluru",
    "LLP and Partnership Firm Registration",
    "ROC Filing and Corporate Compliance",
    "HR and Staffing Services Bengaluru",
    "Recruitment and Manpower Consultancy",
    "Payroll Accounting and PF ESIC PT Compliance",
    "Accounts and Payroll Staffing Bengaluru",
    "Commercial Ad Production and Podcast Studio Bengaluru",
    "Corporate Consulting Firm Bengaluru 560043",
    "NRI Layout Horamavu Bengaluru",
    "HRBR Layout Kalyan Nagar Bengaluru",
  ],
  authors: [{ name: COMPANY_INFO.name, url: SITE_URL }],
  creator: COMPANY_INFO.name,
  publisher: COMPANY_INFO.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: COMPANY_INFO.name,
    title: `${COMPANY_INFO.name} | Corporate Consulting & Professional Services`,
    description:
      "28+ years of industry leadership in Tally Prime, Audit & Taxation, High Court & Tax Litigation (VP Law Firm), HR & Staffing, and Media Production in Bengaluru.",
    images: [
      {
        url: "/hero-bg.jpg",
        width: 1200,
        height: 630,
        alt: "Vinoda Prabhakar Info Solutions Pvt. Ltd. — Corporate Consulting & Professional Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY_INFO.name} | Corporate Consulting & Professional Services`,
    description:
      "Authorized Tally Prime Partner, Audit & Tax Litigation, VP Law Firm, HR & Staffing, and Media Production in Bengaluru.",
    images: ["/hero-bg.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION }
      : undefined,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: COMPANY_INFO.name,
      alternateName: COMPANY_INFO.shortName,
      url: SITE_URL,
      logo: `${SITE_URL}/hero-bg.jpg`,
      telephone: COMPANY_INFO.phone,
      email: COMPANY_INFO.email,
      founders: [
        { "@type": "Person", name: "Mr. HR Prabhakar" },
        { "@type": "Person", name: "Mrs. Vinoda Prabhakar" },
      ],
      sameAs: [
        COMPANY_INFO.socials.facebookCorporate,
        COMPANY_INFO.socials.instagramCorporate,
        COMPANY_INFO.socials.instagramMedia,
        COMPANY_INFO.socials.youtubeMedia,
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Core Corporate Service Verticals",
        itemListElement: CORE_VERTICALS.map((v, idx) => ({
          "@type": "Offer",
          position: idx + 1,
          itemOffered: {
            "@type": "Service",
            name: v.name,
            description: v.tagline,
            url: `${SITE_URL}${v.href}`,
          },
        })),
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#registered-office`,
      name: `${COMPANY_INFO.shortName} - Registered Office (NRI Layout)`,
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
      url: SITE_URL,
      image: `${SITE_URL}/hero-bg.jpg`,
      telephone: COMPANY_INFO.phone,
      email: COMPANY_INFO.email,
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "238, Vaibhav Sadan, 12th Main, NRI Layout, Kalkere Extn, Horamavu Post",
        addressLocality: "Bengaluru",
        addressRegion: "KA",
        postalCode: "560043",
        addressCountry: "IN",
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:30",
        closes: "17:30",
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#branch-office`,
      name: `${COMPANY_INFO.shortName} - VP Law Firm (HRBR Layout)`,
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
      url: `${SITE_URL}/contact-us`,
      image: `${SITE_URL}/contact-bg.jpg`,
      telephone: COMPANY_INFO.phone,
      email: COMPANY_INFO.careerEmail,
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "209, 9th A Main Rd, HRBR Layout 1st Block, HRBR Layout, Kalyan Nagar",
        addressLocality: "Bengaluru",
        addressRegion: "KA",
        postalCode: "560043",
        addressCountry: "IN",
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:30",
        closes: "17:30",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: COMPANY_INFO.name,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="flex min-h-full flex-col font-sans bg-[#061224] text-slate-800 antialiased overflow-x-hidden w-full max-w-[100vw]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <WorkshopPopup />
      </body>
    </html>
  );
}
