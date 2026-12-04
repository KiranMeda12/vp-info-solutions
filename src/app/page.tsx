import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ShieldCheck,
  Building,
  CheckCircle2,
  ReceiptText,
  Calculator,
  Scale,
  Users,
  Megaphone,
  Award,
  Calendar,
  Building2,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/common/Container";
import { COMPANY_INFO, CORE_VERTICALS, getWhatsAppUrl } from "@/lib/constants";

const verticalIcons: Record<string, React.ReactNode> = {
  "tally-prime": <ReceiptText className="w-6 h-6 text-emerald-600" />,
  "audit-accounting": <Calculator className="w-6 h-6 text-blue-600" />,
  "audit-bookkeeping": <Calculator className="w-6 h-6 text-blue-600" />,
  "vp-law-firm": <Scale className="w-6 h-6 text-amber-600" />,
  "hr-services": <Users className="w-6 h-6 text-purple-600" />,
  "media-house": <Megaphone className="w-6 h-6 text-rose-600" />,
};

export default function HomePage() {
  return (
    <div className="w-full">
      {/* 
        Hero Section:
        - Mobile: Custom Vertical Portrait Banner (hero-bg-mobile.jpg) with Pro Typography & Contrast
        - Desktop: Exact 16:9 Landscape Banner (hero-bg.jpg) with 5 photos on right, text on left
      */}
      <section className="relative w-full max-w-[100vw] overflow-hidden bg-[#e6f4f6] md:bg-[#061224] min-h-auto md:min-h-[480px] lg:min-h-[520px] py-4 sm:py-5 lg:py-6">
        {/* Mobile-dedicated vertical portrait background image (576x1024) */}
        <div
          className="md:hidden absolute inset-0 bg-no-repeat bg-cover bg-center"
          style={{
            backgroundImage: "url('/hero-bg-mobile.jpg')",
          }}
        />

        {/* Mobile soft luminous wash: keeps the background photo, skyline & visuals 100% visible while providing pristine readability */}
        <div className="md:hidden absolute inset-0 bg-gradient-to-b from-white/35 via-white/10 to-white/45 pointer-events-none" />

        {/* Desktop-only full uncut background image layer with 4px sub-pixel bleed protection */}
        <div
          className="hidden md:block absolute inset-0 -right-[4px] w-[calc(100%+4px)] bg-no-repeat bg-cover md:bg-[length:100.5%_100%] bg-left-top"
          style={{
            backgroundImage: "url('/hero-bg.jpg')",
          }}
        />

        {/* Desktop diffused lighting strictly on left canvas so text is ultra-sharp while right picture part stays 100% pristine */}
        <div className="hidden md:block absolute inset-y-0 left-0 w-full lg:w-[58%] bg-gradient-to-r from-white/75 via-white/45 to-transparent pointer-events-none" />

        <Container className="relative z-10 w-full">
          {/* Confined to 54% width on desktop so right picture montage is pristine; clean fluid column on mobile */}
          <div className="w-full md:max-w-[56%] lg:max-w-[54%] xl:max-w-[52%] px-1 sm:px-2 md:pl-1 lg:pl-3 space-y-2 sm:space-y-3">
            {/* 1. Animated Badge */}
            <div className="hero-animate-badge">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/95 text-[#0d766e] text-[11px] sm:text-sm font-extrabold uppercase tracking-wider border border-[#0d766e]/30 shadow-xs backdrop-blur-sm">
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0d766e]" />
                <span>28+ Years of Industry Leadership</span>
              </div>
            </div>

            {/* 2. Headline with WELCOME TO in one color and VINODA PRABHAKAR INFO SOLUTIONS in one color */}
            <h1 className="hero-animate-title font-heading text-xl xs:text-2xl sm:text-4xl md:text-[40px] lg:text-[44px] xl:text-[48px] font-black tracking-tight uppercase leading-[1.12]">
              <span className="text-navy-950 block">WELCOME TO</span>
              <span className="text-[#0d766e] hero-brand-glow block mt-0.5">
                VINODA PRABHAKAR INFO SOLUTIONS
              </span>
            </h1>

            {/* 3. Subtitle with 28+ Years */}
            <div className="hero-animate-subtitle">
              <p className="text-[11.5px] sm:text-sm md:text-base font-extrabold text-teal-950 tracking-wide flex items-center gap-1.5 sm:gap-2">
                <span className="inline-block w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#0d766e] shrink-0" />
                <span>Integrated Tax & Business Management • 28+ Years Leadership</span>
              </p>
            </div>

            {/* 4. Updated Executive Overview Text */}
            <p className="hero-animate-desc text-slate-900 text-[11.5px] sm:text-[13.5px] md:text-[14.5px] lg:text-[15px] leading-relaxed font-semibold bg-white/60 md:bg-transparent backdrop-blur-[2px] md:backdrop-blur-none p-2 md:p-0 rounded-lg md:rounded-none border border-white/50 md:border-none shadow-xs md:shadow-none">
              Founded by <strong className="text-navy-950 font-bold">Mr. HR Prabhakar</strong> and <strong className="text-navy-950 font-bold">Mrs. Vinoda Prabhakar</strong>, <strong className="text-navy-950 font-bold">Vinoda Prabhakar Info Solutions Pvt. Ltd.</strong> delivers an integrated multi-disciplinary platform. With over <strong className="text-[#0d766e] font-black">28+ years of experience</strong>, unify Tax compliance, Tally software execution, financial audits, HR & payroll staffing, and corporate and Govt department media production and high-court legal representation under a single trusted roof.
            </p>

            {/* 5. Sleek Compact Action Buttons */}
            <div className="hero-animate-buttons flex flex-row items-center gap-2 pt-0.5">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0C1E2A] text-[10.5px] sm:text-xs font-black uppercase tracking-wider px-3.5 py-1.5 sm:px-5 sm:py-2.5 rounded-md sm:rounded-lg shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5"
              >
                BOOK CONSULTATION
              </Link>
              <Link
                href="/our-clients"
                className="inline-flex items-center justify-center bg-white/95 hover:bg-white text-navy-950 text-[10.5px] sm:text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 sm:px-5 sm:py-2.5 rounded-md sm:rounded-lg border border-slate-300 shadow-xs transition-transform hover:-translate-y-0.5"
              >
                OUR CLIENTS
              </Link>
            </div>

            {/* 6. The 4 Key Metrics (Sleek single 4-col row on mobile) */}
            <div className="hero-animate-metrics pt-0.5">
              <div className="grid grid-cols-4 gap-1 sm:gap-2 max-w-lg">
                <div className="text-center p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl bg-white/90 backdrop-blur-md border border-white/90 shadow-xs hover:border-[#0d766e] transition-all group">
                  <div className="text-sm sm:text-base md:text-lg font-black text-[#0d766e] group-hover:scale-105 transition-transform leading-tight">
                    28+
                  </div>
                  <div className="text-[7.5px] xs:text-[8.5px] sm:text-[9.5px] text-slate-800 font-bold uppercase tracking-tight sm:tracking-wider mt-0.5 leading-tight">
                    Years Legacy
                  </div>
                </div>

                <div className="text-center p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl bg-white/90 backdrop-blur-md border border-white/90 shadow-xs hover:border-[#0d766e] transition-all group">
                  <div className="text-sm sm:text-base md:text-lg font-black text-[#0d766e] group-hover:scale-105 transition-transform leading-tight">
                    5
                  </div>
                  <div className="text-[7.5px] xs:text-[8.5px] sm:text-[9.5px] text-slate-800 font-bold uppercase tracking-tight sm:tracking-wider mt-0.5 leading-tight">
                    Core Verticals
                  </div>
                </div>

                <div className="text-center p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl bg-white/90 backdrop-blur-md border border-white/90 shadow-xs hover:border-[#0d766e] transition-all group">
                  <div className="text-sm sm:text-base md:text-lg font-black text-[#0d766e] group-hover:scale-105 transition-transform leading-tight">
                    HR
                  </div>
                  <div className="text-[7.5px] xs:text-[8.5px] sm:text-[9.5px] text-slate-800 font-bold uppercase tracking-tight sm:tracking-wider mt-0.5 leading-tight">
                    Payroll & Staff
                  </div>
                </div>

                <div className="text-center p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl bg-white/90 backdrop-blur-md border border-white/90 shadow-xs hover:border-[#0d766e] transition-all group">
                  <div className="text-sm sm:text-base md:text-lg font-black text-[#0d766e] group-hover:scale-105 transition-transform leading-tight">
                    100%
                  </div>
                  <div className="text-[7.5px] xs:text-[8.5px] sm:text-[9.5px] text-slate-800 font-bold uppercase tracking-tight sm:tracking-wider mt-0.5 leading-tight">
                    Statutory Trust
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Esteemed Government & Institutional Clients Trust Strip */}
      <section className="py-4 sm:py-5 bg-white border-b border-slate-200 shadow-2xs">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-6">
            <div className="shrink-0 text-center md:text-left">
              <span className="text-[10.5px] font-black text-[#0d766e] uppercase tracking-wider block">
                Institutional Engagements
              </span>
              <p className="text-xs sm:text-[13px] font-black text-navy-950 uppercase tracking-tight">
                Government &amp; Regulatory Partners
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 items-center justify-center w-full md:w-auto">
              {/* 1. RBI */}
              <Link
                href="/our-clients"
                className="h-10 sm:h-12 relative flex items-center justify-center p-1.5 rounded-lg border border-slate-100 hover:border-[#0d766e] bg-slate-50/50 hover:bg-white transition-all group"
                title="Reserve Bank of India"
              >
                <Image
                  src="/clients/rbi-logo.jpg"
                  alt="Reserve Bank of India"
                  width={130}
                  height={34}
                  className="h-7 sm:h-8 w-auto object-contain"
                />
              </Link>
              {/* 2. Income Tax Department */}
              <Link
                href="/our-clients"
                className="h-10 sm:h-12 relative flex items-center justify-center p-1.5 rounded-lg border border-slate-100 hover:border-[#0d766e] bg-slate-50/50 hover:bg-white transition-all group"
                title="Income Tax Department"
              >
                <Image
                  src="/clients/income-tax-logo.png"
                  alt="Income Tax Department"
                  width={90}
                  height={34}
                  className="h-7 sm:h-8 w-auto object-contain"
                />
              </Link>
              {/* 3. CBIC */}
              <Link
                href="/our-clients"
                className="h-10 sm:h-12 relative flex items-center justify-center p-1.5 rounded-lg border border-slate-100 hover:border-[#0d766e] bg-slate-50/50 hover:bg-white transition-all group"
                title="Central Board of Indirect Taxes & Customs"
              >
                <Image
                  src="/clients/cbic-logo.webp"
                  alt="Central Board of Indirect Taxes & Customs"
                  width={90}
                  height={34}
                  className="h-7 sm:h-8 w-auto object-contain"
                />
              </Link>
              {/* 4. PWD Karnataka */}
              <Link
                href="/our-clients"
                className="h-10 sm:h-12 relative flex items-center justify-center p-1.5 rounded-lg border border-slate-100 hover:border-[#0d766e] bg-slate-50/50 hover:bg-white transition-all group"
                title="Public Works Department Karnataka"
              >
                <Image
                  src="/clients/pwd-karnataka-logo.jpg"
                  alt="Public Works Department Karnataka"
                  width={34}
                  height={34}
                  className="h-7 sm:h-8 w-auto object-contain"
                />
              </Link>
              {/* 5. Dept of Social Welfare */}
              <Link
                href="/our-clients"
                className="h-10 sm:h-12 relative flex items-center justify-center p-1.5 rounded-lg border border-slate-100 hover:border-[#0d766e] bg-slate-50/50 hover:bg-white transition-all group"
                title="Department of Social Welfare Karnataka"
              >
                <Image
                  src="/clients/social-welfare-karnataka-logo.jpg"
                  alt="Department of Social Welfare Karnataka"
                  width={100}
                  height={34}
                  className="h-7 sm:h-8 w-auto object-contain"
                />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* CORE SERVICE VERTICALS Grid - Styled with a luxury, light matching backdrop */}
      <section className="relative py-6 sm:py-8 lg:py-10 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] overflow-hidden">
        {/* Subtle ambient radiant glow matching the teal & gold theme */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10">
          <div className="mb-5 sm:mb-8 text-center max-w-3xl mx-auto space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-teal-50 border border-teal-200/80 text-[#0d766e] text-xs font-extrabold uppercase tracking-wider shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#0d766e]" />
              <span>Specialized Corporate Solutions</span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-navy-950 font-heading uppercase tracking-tight">
              CORE SERVICE VERTICALS
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto">
              Integrated multi-disciplinary services delivering precision across regulatory, legal, technological, financial, and corporate media domains.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
            {CORE_VERTICALS.map((vertical) => (
              <div
                key={vertical.id}
                className="relative bg-white/95 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-[0_4px_20px_-4px_rgba(13,118,110,0.06)] hover:shadow-[0_16px_36px_-8px_rgba(13,118,110,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0d766e]/50 overflow-hidden flex flex-col justify-between group"
              >
                {/* Top Card Gradient Accent on Hover */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0d766e] via-[#14b8a6] to-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-slate-50 border border-slate-100 group-hover:bg-teal-50/80 group-hover:border-teal-200 flex items-center justify-center transition-colors shadow-sm">
                      {verticalIcons[vertical.id]}
                    </div>
                    <span className="text-[11px] font-extrabold text-slate-400 group-hover:text-[#0d766e] uppercase tracking-wider transition-colors">
                      Vertical #{vertical.title.charAt(0)}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-navy-950 mb-1.5 font-heading group-hover:text-[#0d766e] transition-colors">
                    {vertical.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed mb-3.5 sm:mb-4">
                    {vertical.tagline}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={vertical.href}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0d766e] hover:text-[#0f6861] uppercase tracking-wider transition"
                  >
                    <span>View Full Scope</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <a
                    href={getWhatsAppUrl(`Hello, I would like to enquire about ${vertical.title} (${vertical.tagline}) at VP Info Solutions.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded bg-slate-100 text-slate-700 group-hover:bg-[#0d766e] group-hover:text-white transition-all shadow-sm"
                  >
                    Enquire
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Elegant Small Horizontal Accent Line for Corporate Advisory & Execution */}
          <div className="w-full max-w-lg mx-auto my-6 sm:my-7 flex items-center gap-3">
            <div className="flex-1 h-[2px] bg-gradient-to-r from-transparent via-[#0d766e] to-[#d4af37]" />
            <div className="w-2.5 h-2.5 rotate-45 bg-[#d4af37] shadow-sm shrink-0" />
            <div className="flex-1 h-[2px] bg-gradient-to-r from-[#d4af37] via-[#0d766e] to-transparent" />
          </div>

          {/* Executive Coordination Card: Floating, perfectly proportioned, with matching Midnight Navy, Mint Teal & Warm Gold */}
          <div className="max-w-4xl mx-auto rounded-2xl bg-gradient-to-r from-[#0C1E2A] via-[#102A3C] to-[#0C1E2A] p-4 sm:p-6 text-white shadow-2xl border border-[#EAB308]/40 relative overflow-hidden">
            {/* Subtle ambient gold & teal glow */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#EAB308]/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#2DD4BF]/10 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-3.5 sm:gap-5 text-center md:text-left">
              <div className="space-y-1 max-w-xl">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#2DD4BF]/10 border border-[#2DD4BF]/25 text-[#2DD4BF] text-[10.5px] font-extrabold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF]" />
                  <span>Corporate Advisory & Execution</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold font-heading text-white">
                  Ready to Coordinate with Our Departmental Teams?
                </h3>
                <p className="text-slate-300 text-xs sm:text-[13px] leading-relaxed">
                  Get immediate advisory and quotation across Tally software, legal counsel, audits, HR & Staffing Services, or media projects.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col items-center gap-2 shrink-0 w-full sm:w-auto">
                <Link
                  href="/contact-us"
                  className="w-full sm:w-auto text-center bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0C1E2A] text-xs font-black uppercase tracking-wider px-5 py-2.5 rounded-lg shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  BOOK CONSULTATION
                </Link>
                <Link
                  href="/services"
                  className="w-full sm:w-auto text-center text-[#2DD4BF] hover:text-white text-xs font-bold uppercase tracking-wider px-4 py-1 transition-colors inline-flex items-center justify-center gap-1"
                >
                  <span>Explore Scope</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#EAB308]" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
