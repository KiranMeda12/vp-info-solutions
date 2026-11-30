import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { COMPANY_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: {
    default: `${COMPANY_INFO.name} | Corporate Consulting & Professional Services`,
    template: `%s | ${COMPANY_INFO.shortName}`,
  },
  description:
    "Leading corporate enterprise providing multi-division excellence in Tally Prime software, legal consultancy, auditing & CA services, corporate advisory, and media production.",
  keywords: [
    "Tally Prime",
    "Law Firm Services",
    "Auditor & CA Services",
    "GR Consultancy",
    "Media House",
    "Corporate Consulting",
    "Taxation & Compliance",
    "Business Advisory",
    "Vinoda Prabhakar",
  ],
  authors: [{ name: COMPANY_INFO.name }],
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="flex min-h-full flex-col font-sans bg-[#061224] text-slate-800 antialiased overflow-x-hidden w-full max-w-[100vw]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
