import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Users,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Phone,
  MessageCircle,
} from "lucide-react";
import { Container } from "@/components/common/Container";
import { COMPANY_INFO, getWhatsAppUrl } from "@/lib/constants";

export const metadata: Metadata = {
  title: "HR & Staffing Services",
  description:
    "End-to-end recruitment, staffing, international payroll, statutory labour compliance, and overseas projects by Vinoda Prabhakar Info Solutions Pvt. Ltd.",
  keywords: [
    "HR and Staffing Services Bengaluru",
    "Talent Acquisition and Executive Staffing",
    "Manpower Consultancy Bengaluru",
    "Statutory Labour Compliance PF ESIC PT",
    "International Payroll and Overseas Staffing",
  ],
  alternates: { canonical: "/services/hr-services" },
};

const CORE_DELIVERABLES = [
  "Talent acquisition, recruitment & executive staffing",
  "Payroll processing & complex salary structuring",
  "Employee onboarding, documentation & HR policies",
  "Statutory labour compliance (PF, ESIC, PT)",
  "International Payroll & Global Talent Management",
];

export default function HRServicesPage() {
  return (
    <div className="w-full">
      {/* Signature Corporate Hero Banner with Dedicated HR & Staffing Team Photo */}
      <section className="relative w-full overflow-hidden bg-[#f4f9f9] border-b border-slate-200 md:min-h-[450px] lg:min-h-[490px] xl:min-h-[510px] flex flex-col md:flex-row md:items-center pb-7 md:py-10">
        {/* Mobile Full-Fit Photo Banner */}
        <div className="md:hidden relative w-full aspect-[4/3] overflow-hidden shrink-0">
          <img
            src="/hr-hero.jpg"
            alt="VP Info Solutions HR & Staffing Services Team"
            className="w-full h-full object-cover object-[center_42%]"
          />
          <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#f4f9f9] via-[#f4f9f9]/60 to-transparent pointer-events-none" />
        </div>

        {/* Desktop Wider Chamber Photo Pinned Right (fills right 60% cleanly while preserving all faces & chart) */}
        <div className="hidden md:block absolute inset-y-0 right-0 w-[64%] lg:w-[62%] xl:w-[60%] pointer-events-none select-none">
          <img
            src="/hr-hero.jpg"
            alt="VP Info Solutions HR & Staffing Services Team"
            className="w-full h-full object-cover object-[center_44%]"
          />
          {/* Feather the left edge of the photo seamlessly into the hero canvas */}
          <div className="absolute inset-y-0 left-0 w-40 lg:w-56 bg-gradient-to-r from-[#f4f9f9] via-[#f4f9f9]/80 to-transparent" />
        </div>

        {/* Desktop contrast wash behind the text column */}
        <div className="hidden md:block absolute inset-y-0 left-0 w-[56%] lg:w-[52%] xl:w-[48%] bg-gradient-to-r from-[#f4f9f9] via-[#f4f9f9]/95 to-transparent pointer-events-none" />

        <Container className="relative z-10 w-full pt-3 md:pt-0">
          <div className="w-full md:max-w-[54%] lg:max-w-[52%] xl:max-w-[50%] space-y-2.5 sm:space-y-3">
            {/* Breadcrumb Navigation */}
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center space-x-2 text-xs font-semibold text-slate-700">
                <li>
                  <Link href="/" className="hover:text-[#0d766e] transition-colors">
                    Home
                  </Link>
                </li>
                <li>/</li>
                <li>
                  <Link href="/services" className="hover:text-[#0d766e] transition-colors">
                    Services
                  </Link>
                </li>
                <li>/</li>
                <li className="text-[#0d766e] font-extrabold">HR &amp; Staffing Services</li>
              </ol>
            </nav>

            {/* Badge */}
            <div className="hero-animate-badge overflow-x-auto no-scrollbar py-0.5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/95 text-[#0d766e] text-[9.5px] xs:text-[10.5px] sm:text-xs font-extrabold uppercase tracking-tight sm:tracking-wider border border-[#0d766e]/30 shadow-xs backdrop-blur-sm whitespace-nowrap">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0d766e] shrink-0" />
                <span>Human Resources Division • 28+ Years Leadership</span>
              </div>
            </div>

            {/* Headline */}
            <h1 className="hero-animate-title font-heading text-2xl xs:text-3xl sm:text-4xl md:text-[38px] lg:text-[44px] font-black tracking-tight uppercase leading-[1.12]">
              <span className="text-navy-950 block drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
                HR &amp; STAFFING
              </span>
              <span className="text-[#0d766e] block mt-0.5 drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
                SERVICES &amp; GLOBAL PAYROLL
              </span>
            </h1>

            {/* Subtitle */}
            <div className="hero-animate-subtitle">
              <p className="text-xs sm:text-sm font-extrabold text-teal-950 tracking-wide flex items-center gap-1.5 drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)]">
                <span className="inline-block w-2 h-2 rounded-full bg-[#0d766e] shrink-0" />
                <span>Talent Acquisition • Statutory Compliance • Global Workforce Solutions</span>
              </p>
            </div>

            {/* Overview Description */}
            <p className="hero-animate-desc text-slate-900 text-xs sm:text-[13.5px] md:text-[14.5px] leading-relaxed font-semibold drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)]">
              End-to-end recruitment, executive staffing, international payroll, statutory labour compliance (PF, ESIC, PT), and overseas workforce management.
            </p>

            {/* Action Buttons: Two separate buttons side-by-side on a single line in mobile view */}
            <div className="hero-animate-buttons flex flex-row items-center gap-2 sm:gap-3 pt-0.5 flex-nowrap">
              <a
                href={getWhatsAppUrl("Hello, I would like to enquire about HR & Staffing Services at VP Info Solutions.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 sm:gap-2 bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0C1E2A] text-[10px] xs:text-[10.5px] sm:text-[13px] font-black uppercase tracking-tight xs:tracking-normal sm:tracking-wider px-3 xs:px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-md sm:rounded-lg shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <span className="sm:hidden">Book Consultation</span>
                <span className="hidden sm:inline">Request HR Consultation</span>
                <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              </a>
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="inline-flex items-center justify-center gap-1 sm:gap-1.5 bg-white/95 hover:bg-white text-navy-950 text-[10px] xs:text-[10.5px] sm:text-[13px] font-bold uppercase tracking-tight xs:tracking-normal sm:tracking-wider px-3 xs:px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-md sm:rounded-lg border border-slate-300 shadow-xs transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#0d766e] shrink-0" />
                <span>Call HR Desk</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Core Deliverables Section */}
      <section className="relative py-14 sm:py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10 w-full">
          <div className="w-full space-y-8">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs hover:border-[#0d766e] transition-all">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center">
                  <Users className="w-5 h-5 text-[#0d766e]" />
                </div>
                <div>
                  <span className="text-[11px] font-black text-[#0d766e] uppercase tracking-wider block">
                    Human Resources &amp; Manpower
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-navy-950 font-heading uppercase tracking-tight">
                    Core Deliverables
                  </h2>
                </div>
              </div>

              <div className="space-y-3 pt-3 border-t border-slate-100">
                {CORE_DELIVERABLES.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80 hover:border-[#0d766e]/60 transition-colors"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#0d766e] shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base font-semibold text-navy-950">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Contact CTA Box */}
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#0a2745] via-[#0d3b66] to-[#0a2745] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl border border-navy-900">
              <div>
                <h3 className="text-lg sm:text-xl font-black font-heading text-white">
                  Looking for Staffing or Payroll Management?
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Connect with our HR &amp; Staffing division for recruitment, compliance, and overseas projects.
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={getWhatsAppUrl("Hello, I would like to schedule a consultation regarding HR & Staffing Services.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-lg shadow-md transition-transform hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-navy-950 font-bold text-xs sm:text-sm px-5 py-2.5 rounded-lg shadow-md transition-transform hover:-translate-y-0.5"
                >
                  <Phone className="w-4 h-4 text-[#0d766e]" />
                  <span>Call Us</span>
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
