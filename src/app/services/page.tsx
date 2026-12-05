import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ReceiptText,
  Calculator,
  Scale,
  Users,
  Megaphone,
  CheckCircle2,
  ArrowRight,
  Instagram,
  Youtube,
  ShieldCheck,
} from "lucide-react";
import { Container } from "@/components/common/Container";
import { CORE_VERTICALS, COMPANY_INFO } from "@/lib/constants";
import { ServicesCoverflowSlider } from "@/components/services/ServicesCoverflowSlider";

export const metadata: Metadata = {
  title: "Comprehensive Service Verticals | Tally, GST & Income Tax, Law Firm, HR & Media",
  description:
    "Detailed scope of work across Tally Prime, GST & Income Tax, Vinoda Prabhakar Law Firm, HR & Staffing Services, and Media House by Vinoda Prabhakar Info Solutions Pvt. Ltd.",
  keywords: [
    "VP Info Solutions Services",
    "Tally Prime Services Bengaluru",
    "GST and Income Tax Services",
    "Vinoda Prabhakar Law Firm",
    "HR and Staffing Services",
    "Sakkat Suddi Media House",
  ],
  alternates: { canonical: "/services" },
};

const verticalIcons: Record<string, React.ReactNode> = {
  "tally-prime": <ReceiptText className="w-7 h-7 text-emerald-600" />,
  "audit-accounting": <Calculator className="w-7 h-7 text-blue-600" />,
  "audit-bookkeeping": <Calculator className="w-7 h-7 text-blue-600" />,
  "vp-law-firm": <Scale className="w-7 h-7 text-amber-600" />,
  "hr-services": <Users className="w-7 h-7 text-purple-600" />,
  "media-house": <Megaphone className="w-7 h-7 text-rose-600" />,
};

export default function ServicesPage() {
  return (
    <div className="w-full">
      {/* Signature Corporate Header matching Home and Contact Us */}
      <section className="relative w-full overflow-hidden min-h-[340px] sm:min-h-[390px] md:min-h-[440px] flex items-center bg-[#e6f4f6] md:bg-[#061224] border-b border-slate-200 py-5 sm:py-9">
        {/* Full 16:9 Custom Services Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-[position:70%_center] md:bg-right bg-no-repeat"
          style={{
            backgroundImage: "url('/services-bg.png')",
          }}
        />

        {/* Luminous Diffused Lighting: exact same wash used in Home and Contact Us */}
        <div className="hidden md:block absolute inset-y-0 left-0 w-full lg:w-[62%] bg-gradient-to-r from-white/75 via-white/45 to-transparent pointer-events-none" />
        <div className="md:hidden absolute inset-0 bg-gradient-to-b from-white/35 via-white/15 to-white/40 pointer-events-none" />

        <Container className="relative z-10 w-full">
          <div className="w-full md:max-w-[62%] lg:max-w-[58%] xl:max-w-[54%] space-y-2.5 sm:space-y-3">
            {/* 1. Animated Badge matching Home and Contact Us */}
            <div className="hero-animate-badge">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/95 text-[#0d766e] text-[10.5px] sm:text-xs font-extrabold uppercase tracking-wider border border-[#0d766e]/30 shadow-xs backdrop-blur-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0d766e]" />
                <span className="sm:hidden">28+ Years Leadership • 5 Verticals</span>
                <span className="hidden sm:inline">28+ Years of Industry Leadership • Full Service Portfolio</span>
              </div>
            </div>

            {/* 2. Headline with WELCOME TO style: First line Navy, Second line Imperial Teal */}
            <h1 className="hero-animate-title font-heading text-2xl xs:text-3xl sm:text-4xl md:text-[38px] lg:text-[42px] font-black tracking-tight uppercase leading-[1.15]">
              <span className="text-navy-950 block drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">COMPREHENSIVE</span>
              <span className="text-[#0d766e] hero-brand-glow block mt-0.5 drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
                SERVICE VERTICALS
              </span>
            </h1>

            {/* 3. Subtitle matching Home and Contact Us */}
            <div className="hero-animate-subtitle">
              <p className="text-xs sm:text-sm font-extrabold text-teal-950 tracking-wide flex items-center gap-1.5 drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)]">
                <span className="inline-block w-2 h-2 rounded-full bg-[#0d766e] shrink-0" />
                <span>Integrated Financial, Legal, HR, Software &amp; Media Solutions</span>
              </p>
            </div>

            {/* 4. Corporate Overview Copy: Exact Home and Contact Us Font Colors */}
            <p className="hero-animate-desc text-slate-950 text-xs sm:text-[13.5px] md:text-[14.5px] leading-relaxed font-bold drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
              Detailed scope of deliverables across <strong className="text-navy-950 font-black">Tally Prime software execution</strong>, <strong className="text-[#0d766e] font-black">statutory audits &amp; tax compliance</strong>, <strong className="text-navy-950 font-black">High Court legal counsel</strong>, <strong className="text-[#0d766e] font-black">HR &amp; staffing solutions</strong>, and <strong className="text-[#0d766e] font-black">commercial media production</strong>.
            </p>

            {/* 5. Direct Action Buttons */}
            <div className="hero-animate-buttons flex flex-row items-center gap-2 pt-0.5">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0C1E2A] text-[10.5px] sm:text-xs font-black uppercase tracking-wider px-4 py-2 sm:px-5 sm:py-2.5 rounded-md sm:rounded-lg shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5"
              >
                <span>Request Quotation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center bg-white/95 hover:bg-white text-navy-950 text-[10.5px] sm:text-xs font-bold uppercase tracking-wider px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-md sm:rounded-lg border border-slate-300 shadow-xs transition-transform hover:-translate-y-0.5"
              >
                Book Consultation
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Interactive 3D Coverflow Services Slider matching reference design */}
      <ServicesCoverflowSlider />

      {/* Departmental Consultation Strip */}
      <section className="py-10 bg-slate-50 border-t border-slate-200">
        <Container>
          <div className="p-6 sm:p-8 bg-gradient-to-r from-[#0a3258] via-[#124b80] to-[#0a3258] text-white rounded-2xl border border-blue-400/40 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#EAB308]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#2DD4BF]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#2DD4BF]/15 border border-[#2DD4BF]/30 text-[#2DD4BF] text-[10.5px] font-extrabold uppercase tracking-wider mb-2">
                <span>Multi-Department Advisory</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
                Multi-Department Project Requirements?
              </h3>
              <p className="text-sm text-slate-300 mt-1 max-w-xl leading-relaxed">
                Combine your accounting software, High Court legal counsel, and statutory audits under our unified corporate agreement.
              </p>
            </div>
            <Link
              href="/contact-us"
              className="relative z-10 bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0C1E2A] text-xs sm:text-sm font-black uppercase tracking-wider px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5 shrink-0"
            >
              BOOK CONSULTATION
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
