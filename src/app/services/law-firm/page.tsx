import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Scale,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  FileText,
  FileCheck,
  Building2,
  Landmark,
  Gavel,
  BookOpen,
  Users,
  Briefcase,
  Search,
  Award,
  Phone,
  MessageCircle,
  FileSignature,
  Building,
  Check,
} from "lucide-react";
import { Container } from "@/components/common/Container";
import { COMPANY_INFO, getWhatsAppUrl } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Vinoda Prabhakar Law Firm | Comprehensive Legal, Financial & Corporate Solutions",
  description:
    "Vinoda Prabhakar Law Firm provides comprehensive legal consultation, civil & commercial litigation, GST & Income Tax Tribunal proceedings, loan documentation, and corporate compliance in Bengaluru.",
};

// 1. Core Service Divisions
const CORE_DIVISIONS = [
  {
    number: "01",
    title: "LEGAL SERVICES",
    tagline: "Protecting Your Rights. Providing Legal Solutions.",
    desc: "Robust legal defense, advisory, and litigation representation protecting your civil, property, commercial, and statutory interests.",
    icon: <Scale className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "Expert Legal Consultation",
      "Civil and Commercial Litigation",
      "Property and Real Estate Law",
      "Family Property and Inheritance Matters",
      "Corporate and Commercial Law",
      "GST and Income Tax Litigation",
      "Legal Notices, Replies and Appeals",
      "Agreements, Contracts and Documentation",
    ],
  },
  {
    number: "02",
    title: "FINANCIAL & LOAN DOCUMENTATION",
    tagline: "Reliable Documentation. Legally Sound Financial Support.",
    desc: "End-to-end legal drafting, document vetting, title verification, and compliance coordination for smooth financing.",
    icon: <Landmark className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "Loan Agreement Drafting and Review",
      "Loan Documentation and Processing Support",
      "Property and Collateral Document Verification",
      "Mortgage and Security Documentation",
      "Financial Document Verification",
      "Legal Due Diligence",
      "Bank and Financial Institution Documentation Coordination",
    ],
  },
  {
    number: "03",
    title: "BUSINESS SETUP & CORPORATE COMPLIANCE",
    tagline: "Building Businesses. Strengthening Compliance.",
    desc: "Complete corporate incorporation, statutory filings, legal governance, and advisory to scale your enterprise seamlessly.",
    icon: <Building2 className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "Private Limited Company Incorporation",
      "LLP and Partnership Registration",
      "Proprietorship Business Registration",
      "Startup Registration and Advisory",
      "MOA and AOA Documentation",
      "PAN, TAN and DSC Assistance",
      "ROC and Annual Compliance Support",
      "Business Agreements and Legal Documentation",
      "Corporate and Regulatory Compliance",
    ],
  },
];

// 2. Additional Legal & Business Services
const ADDITIONAL_SERVICES = [
  {
    number: "07",
    title: "EXPERT LEGAL CONSULTATION",
    tagline: "Professional Guidance. Practical Legal Solutions.",
    desc: "We provide reliable and professional legal consultation tailored to the specific needs of individuals, entrepreneurs and businesses.",
    icon: <FileSignature className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "Property and Real Estate Legal Advice",
      "Contract Review and Legal Opinions",
      "Civil and Commercial Disputes",
      "Family Property and Inheritance Matters",
      "Business and Corporate Legal Advisory",
      "Legal Risk Assessment and Dispute Resolution",
    ],
  },
  {
    number: "08",
    title: "LOAN DOCUMENTATION & PROCESSING",
    tagline: "Complete Documentation Support for Your Financial Needs.",
    desc: "We assist individuals, businesses and corporate clients with loan documentation, legal verification and processing support to facilitate a smooth and legally compliant financing process.",
    icon: <FileCheck className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "Preparation and Drafting of Loan Agreements",
      "Review and Verification of Loan Documents",
      "Property and Collateral Document Verification",
      "Mortgage and Security Documentation",
      "Loan Application Documentation Support",
      "Legal Due Diligence for Loans",
      "Coordination and Documentation Support with Banks and Financial Institutions",
    ],
  },
  {
    number: "09",
    title: "BUSINESS INCORPORATION & CORPORATE COMPLIANCE",
    tagline: "From Business Idea to Legally Compliant Enterprise.",
    desc: "We provide end-to-end business establishment and corporate compliance assistance to startups, entrepreneurs, partnerships and established organisations.",
    icon: <Building className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "Private Limited Company Incorporation",
      "LLP Registration",
      "Partnership Firm Registration",
      "Proprietorship Business Setup",
      "DIN, DSC and Company Registration Support",
      "PAN and TAN Application Assistance",
      "MOA and AOA Documentation",
      "Corporate and Business Agreements",
      "ROC Filing and Annual Compliance Support",
      "Business Licences and Regulatory Registrations",
      "Ongoing Corporate Compliance Advisory",
    ],
  },
];

// 3. 7 GST & Income Tax Litigation Divisions
const TAX_LITIGATION_DIVISIONS = [
  {
    id: "01",
    title: "1. GST – GOODS & SERVICES TAX LITIGATION",
    subtitle: "We assist taxpayers and business organisations in handling complex GST disputes and departmental proceedings.",
    points: [
      "GST Show Cause Notices – DRC-01",
      "GST Audit Proceedings – ADT-01 and ADT-02",
      "Replies to Departmental Notices",
      "GST Assessment and Adjudication",
      "DRC-07 Demand Orders",
      "Input Tax Credit (ITC) Disputes",
      "GSTR-2A, GSTR-2B and GSTR-3B Reconciliation Disputes",
      "GST Interest and Penalty Matters",
      "GST Refund and Classification Disputes",
      "Rectification Applications",
      "Recovery and Enforcement Proceedings",
    ],
  },
  {
    id: "02",
    title: "2. GST APPELLATE AUTHORITY",
    subtitle: "Legal Remedies Against GST Assessment and Adjudication Orders",
    desc: "We assist taxpayers in challenging disputed GST orders before the appropriate Appellate Authority.",
    points: [
      "Appeals under Section 107 of the CGST/KGST Acts",
      "Preparation of Form GST APL-01",
      "Statement of Facts and Grounds of Appeal",
      "Legal Written Submissions",
      "Condonation of Delay Applications",
      "Pre-deposit and Stay-related Matters",
      "Personal Hearing Preparation",
      "Challenge to Unreasoned and Non-speaking Orders",
    ],
  },
  {
    id: "03",
    title: "3. GSTAT – GOODS AND SERVICES TAX APPELLATE TRIBUNAL",
    subtitle: "Specialised Assistance in GST Tribunal Appeals",
    desc: "We provide comprehensive assistance in preparing and pursuing GST appeals before the Goods and Services Tax Appellate Tribunal.",
    points: [
      "Appeals under Section 112",
      "Preparation of Form GST APL-05",
      "Detailed Statement of Facts",
      "Comprehensive Grounds of Appeal",
      "Paper Book Preparation and Annexures",
      "Condonation of Delay Applications",
      "Stay and Recovery-related Applications",
      "Legal Research and Judicial Precedents",
      "Tribunal Proceedings and Representation Support",
    ],
  },
  {
    id: "04",
    title: "4. INCOME TAX LITIGATION",
    subtitle: "Comprehensive Legal Assistance in Direct Tax Matters",
    desc: "We assist individuals, firms, companies and corporate taxpayers in addressing Income Tax disputes and proceedings.",
    points: [
      "Income Tax Notices and Proceedings",
      "Assessment and Reassessment Matters",
      "Sections 143(2), 143(3) and 147 Proceedings",
      "Sections 148 and 148A Notices",
      "Section 263 Revision Proceedings",
      "TDS and TCS Disputes",
      "Income Tax Demand and Recovery",
      "Penalty and Interest Disputes",
      "Rectification under Section 154",
      "Tax Deduction and Exemption Disputes",
    ],
  },
  {
    id: "05",
    title: "5. CIT(A) – COMMISSIONER OF INCOME TAX (APPEALS)",
    subtitle: "Challenging Incorrect and Unjustified Tax Assessments",
    points: [
      "Appeals against Assessment Orders",
      "Preparation of Grounds of Appeal",
      "Statement of Facts and Written Submissions",
      "Stay of Demand Applications",
      "Condonation of Delay Applications",
      "Reconciliation of Financial and Tax Records",
      "Judicial Precedents and Legal Arguments",
      "Appellate Hearing Assistance",
    ],
  },
  {
    id: "06",
    title: "6. ITAT – INCOME TAX APPELLATE TRIBUNAL",
    subtitle: "Strategic Tax Litigation Before the Income Tax Appellate Tribunal",
    points: [
      "Appeals before ITAT",
      "Cross Objections and Related Applications",
      "Preparation of Paper Books",
      "Detailed Grounds of Appeal",
      "Written Submissions and Case Laws",
      "Stay of Demand Applications",
      "Additional Evidence Applications",
      "Legal Research and Tribunal Hearing Assistance",
    ],
  },
  {
    id: "07",
    title: "7. HIGH COURT & SUPREME COURT LITIGATION",
    subtitle: "Constitutional Remedies and Higher Judicial Proceedings",
    desc: "We assist in pursuing appropriate judicial remedies in complex tax disputes before constitutional courts, subject to statutory requirements and maintainability.",
    points: [
      "GST and Income Tax Writ Petitions",
      "Challenge to Jurisdictionally Invalid Orders",
      "Violation of Principles of Natural Justice",
      "Challenge to Tribunal Orders",
      "Substantial Questions of Law",
      "Constitutional and Statutory Remedies",
      "Appeals before High Courts",
      "Supreme Court Appeals and Special Leave Petitions (SLP)",
    ],
  },
];

// 4. Tax Litigation Process Steps
const TAX_PROCESS_STEPS = [
  {
    step: "01",
    title: "Case Review & Legal Assessment",
    desc: "Examination of notices, orders, records and supporting documents.",
  },
  {
    step: "02",
    title: "Legal Research & Strategy",
    desc: "Identification of statutory provisions, jurisdictional issues and relevant judicial precedents.",
  },
  {
    step: "03",
    title: "Professional Drafting",
    desc: "Preparation of replies, objections, appeals, grounds and written submissions.",
  },
  {
    step: "04",
    title: "Appellate Proceedings",
    desc: "Assistance with hearings and representation before appropriate appellate forums.",
  },
  {
    step: "05",
    title: "Higher Judicial Remedies",
    desc: "Evaluation and pursuit of further remedies before Tribunals and Courts, where legally maintainable.",
  },
];

// 5. Why Choose Vinoda Prabhakar Law Firm
const WHY_CHOOSE_LAW_FIRM = [
  "Specialised Focus on GST and Income Tax Disputes",
  "Detailed Legal Drafting and Documentation",
  "Thorough Examination of Assessment Orders",
  "Research-Based Legal Arguments",
  "Focus on Jurisdictional and Procedural Errors",
  "Strategic Appellate Case Preparation",
  "Professional and Client-Focused Approach",
];

export default function LawFirmPage() {
  return (
    <div className="w-full">
      {/* Signature Corporate Hero Banner with Dedicated Law Firm Photo Background */}
      <section className="relative w-full overflow-hidden bg-[#f4f9f9] border-b border-slate-200 md:min-h-[450px] lg:min-h-[490px] xl:min-h-[510px] flex flex-col md:flex-row md:items-center pb-7 md:py-10">
        {/* Mobile Full-Fit Uncropped Photo Banner (preserves entire plaque, chair & desk) */}
        <div className="md:hidden relative w-full aspect-[3/2] overflow-hidden shrink-0">
          <img
            src="/law-firm-hero.jpg"
            alt="Vinoda Prabhakar Law Firm - Advocates, Tax & Legal Consultants"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#f4f9f9] via-[#f4f9f9]/60 to-transparent pointer-events-none" />
        </div>

        {/* Desktop Full-Height Uncropped Chamber Photo Pinned Right (exact 3:2 ratio, 100% height & wall plaque visible) */}
        <div className="hidden md:block absolute inset-y-0 right-0 h-full aspect-[3/2] pointer-events-none select-none">
          <img
            src="/law-firm-hero.jpg"
            alt="Vinoda Prabhakar Law Firm - Advocates, Tax & Legal Consultants"
            className="w-full h-full object-cover object-center"
          />
          {/* Feather the left edge of the photo seamlessly into the hero canvas */}
          <div className="absolute inset-y-0 left-0 w-36 lg:w-48 bg-gradient-to-r from-[#f4f9f9] via-[#f4f9f9]/75 to-transparent" />
        </div>

        {/* Desktop contrast wash behind the text column */}
        <div className="hidden md:block absolute inset-y-0 left-0 w-[60%] lg:w-[54%] xl:w-[50%] bg-gradient-to-r from-[#f4f9f9] via-[#f4f9f9]/95 to-transparent pointer-events-none" />

        <Container className="relative z-10 w-full pt-3 md:pt-0">
          <div className="w-full md:max-w-[50%] lg:max-w-[48%] xl:max-w-[47%] space-y-2.5 sm:space-y-3">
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
                <li className="text-[#0d766e] font-extrabold">Vinoda Prabhakar Law Firm</li>
              </ol>
            </nav>

            {/* Badge - Forced to a single line on mobile & desktop */}
            <div className="hero-animate-badge overflow-x-auto no-scrollbar py-0.5">
              <div className="inline-flex items-center gap-1 sm:gap-1.5 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/95 text-[#0d766e] text-[7.5px] xs:text-[8.5px] sm:text-[11px] md:text-[9px] lg:text-[10.5px] xl:text-[11.5px] font-extrabold uppercase tracking-tight sm:tracking-normal xl:tracking-wider border border-[#0d766e]/30 shadow-xs backdrop-blur-sm whitespace-nowrap">
                <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#0d766e] shrink-0" />
                <span className="whitespace-nowrap">Vinoda Prabhakar Law Firm • Legal, Financial &amp; Corporate Solutions</span>
              </div>
            </div>

            {/* Headline */}
            <h1 className="hero-animate-title font-heading text-2xl xs:text-3xl sm:text-4xl md:text-[38px] lg:text-[44px] font-black tracking-tight uppercase leading-[1.12]">
              <span className="text-navy-950 block drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">VINODA PRABHAKAR</span>
              <span className="text-[#0d766e] block mt-0.5 drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
                LAW FIRM
              </span>
            </h1>

            {/* Subtitle / Tagline */}
            <div className="hero-animate-subtitle">
              <p className="text-xs sm:text-sm font-extrabold text-teal-950 tracking-wide flex items-center gap-1.5 drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)]">
                <span className="inline-block w-2 h-2 rounded-full bg-[#0d766e] shrink-0" />
                <span>Comprehensive Legal, Financial &amp; Business Solutions Under One Roof</span>
              </p>
            </div>

            {/* Overview Description */}
            <p className="hero-animate-desc text-slate-900 text-xs sm:text-[13.5px] md:text-[14.5px] leading-relaxed font-semibold drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)]">
              At <strong className="text-navy-950 font-black">VINODA PRABHAKAR LAW FIRM</strong>, we offer an integrated range of professional services designed to meet the legal, financial and business requirements of individuals, entrepreneurs, startups and corporate organisations.
            </p>

            {/* Action Buttons: Two separate buttons side-by-side on a single line in mobile view */}
            <div className="hero-animate-buttons flex flex-row items-center gap-2 sm:gap-3 pt-0.5 flex-nowrap">
              <a
                href={getWhatsAppUrl("Hello, I would like to consult with Vinoda Prabhakar Law Firm regarding legal, financial and compliance advisory services.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 sm:gap-2 bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0C1E2A] text-[10px] xs:text-[10.5px] sm:text-[13px] font-black uppercase tracking-tight xs:tracking-normal sm:tracking-wider px-3 xs:px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-md sm:rounded-lg shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <span className="sm:hidden">Consult Specialist</span>
                <span className="hidden sm:inline">Consult Legal Specialist</span>
                <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              </a>
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="inline-flex items-center justify-center gap-1 sm:gap-1.5 bg-white/95 hover:bg-white text-navy-950 text-[10px] xs:text-[10.5px] sm:text-[13px] font-bold uppercase tracking-tight xs:tracking-normal sm:tracking-wider px-3 xs:px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-md sm:rounded-lg border border-slate-300 shadow-xs transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#0d766e] shrink-0" />
                <span>Call Counsel</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 1: OUR PROFESSIONAL SERVICE DIVISIONS - Matching Tally Prime Signature Backdrop */}
      <section className="relative py-14 sm:py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] border-b border-slate-200 overflow-hidden">
        {/* Subtle ambient radiant glow matching Tally Prime */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10 w-full">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-300 text-[#0d766e] text-xs font-black uppercase tracking-wider shadow-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0d766e]" />
              <span>Integrated Professional Divisions</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy-950 font-heading uppercase tracking-tight">
              OUR PROFESSIONAL SERVICE DIVISIONS
            </h2>
            <p className="text-slate-700 text-sm sm:text-base font-semibold">
              Comprehensive Legal, Financial &amp; Business Solutions Under One Roof
            </p>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto">
              At <strong className="text-navy-950 font-bold">VINODA PRABHAKAR LAW FIRM</strong>, we offer an integrated range of professional services designed to meet the legal, financial and business requirements of individuals, entrepreneurs, startups and corporate organisations.
            </p>
          </div>

          {/* 3 Core Divisions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {CORE_DIVISIONS.map((division) => (
              <div
                key={division.number}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-xs hover:shadow-md transition-all hover:border-[#0d766e] group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      {division.icon}
                    </div>
                    <span className="text-xs font-black text-slate-400 group-hover:text-[#0d766e] font-heading">
                      #{division.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-navy-950 mb-1 font-heading group-hover:text-[#0d766e] transition-colors leading-snug">
                    {division.number}. {division.title}
                  </h3>
                  <p className="text-xs font-bold text-[#0d766e] mb-3">
                    {division.tagline}
                  </p>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-4">
                    {division.desc}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    {division.points.map((pt, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0d766e] shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-700 font-medium leading-tight">
                          {pt}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-extrabold text-[#0d766e] uppercase tracking-wider">
                    Full Representation
                  </span>
                  <a
                    href={getWhatsAppUrl(`Hello, I would like to consult about ${division.title} at Vinoda Prabhakar Law Firm.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-slate-600 hover:text-navy-950 inline-flex items-center gap-1 transition"
                  >
                    <span>Consult</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#0d766e]" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 2: ONE-STOP PROFESSIONAL PARTNER BANNER */}
      <section className="relative py-12 bg-gradient-to-r from-[#0a2745] via-[#0d3b66] to-[#0a2745] text-white overflow-hidden border-b border-navy-900">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#5EEAD4_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
        <Container className="relative z-10 w-full text-center">
          <div className="max-w-4xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#5EEAD4] text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
              <Award className="w-3.5 h-3.5 text-[#EAB308]" />
              <span>One Firm. Three Professional Divisions. Comprehensive Solutions.</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black font-heading text-white tracking-tight uppercase">
              YOUR ONE-STOP PROFESSIONAL PARTNER
            </h2>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal max-w-3xl mx-auto">
              Whether you are an individual seeking legal assistance, an entrepreneur establishing a new venture, a startup building its business foundation or a corporate organisation managing complex legal and compliance requirements, we provide coordinated professional support to help you move forward with confidence.
            </p>

            <div className="pt-3">
              <div className="inline-block p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/15 backdrop-blur-md">
                <p className="text-base sm:text-lg font-black tracking-wide text-white uppercase font-heading">
                  VINODA PRABHAKAR LAW FIRM
                </p>
                <p className="text-xs sm:text-sm font-extrabold text-[#EAB308] tracking-widest uppercase mt-1">
                  LEGAL EXPERTISE | FINANCIAL SUPPORT | BUSINESS SOLUTIONS
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 3: ADDITIONAL LEGAL & BUSINESS SERVICES - Matching Tally Prime Signature Backdrop */}
      <section className="relative py-14 sm:py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] border-b border-slate-200 overflow-hidden">
        {/* Subtle ambient radiant glow matching Tally Prime */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10 w-full">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-300 text-[#0d766e] text-xs font-black uppercase tracking-wider shadow-xs">
              <Briefcase className="w-3.5 h-3.5 text-[#0d766e]" />
              <span>Specialized Advisory Services</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy-950 font-heading uppercase tracking-tight">
              ADDITIONAL LEGAL &amp; BUSINESS SERVICES
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Tailored professional consultation, loan documentation, and full business establishment support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {ADDITIONAL_SERVICES.map((service) => (
              <div
                key={service.number}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-xs hover:shadow-md transition-all hover:border-[#0d766e] group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      {service.icon}
                    </div>
                    <span className="text-xs font-black text-slate-400 group-hover:text-[#0d766e] font-heading">
                      #{service.number}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-black text-navy-950 mb-1 font-heading group-hover:text-[#0d766e] transition-colors leading-snug">
                    {service.number}. {service.title}
                  </h3>
                  <p className="text-xs font-bold text-[#0d766e] mb-2">
                    {service.tagline}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {service.desc}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <p className="text-[11px] font-extrabold text-navy-950 uppercase tracking-wider mb-1">
                      Our Services Include:
                    </p>
                    {service.points.map((pt, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#0d766e] shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-700 font-medium leading-tight">
                          {pt}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-extrabold text-[#0d766e] uppercase tracking-wider">
                    Expert Advisory
                  </span>
                  <a
                    href={getWhatsAppUrl(`Hello, I would like to enquire about ${service.title} at Vinoda Prabhakar Law Firm.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-slate-600 hover:text-navy-950 inline-flex items-center gap-1 transition"
                  >
                    <span>Enquire</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#0d766e]" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* OUR COMMITMENT BANNER */}
          <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-white border-2 border-teal-600/30 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-teal-50 text-[#0d766e] text-xs font-black uppercase tracking-wider border border-teal-200">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0d766e]" />
                <span>OUR COMMITMENT</span>
              </div>
              <p className="text-base sm:text-lg font-bold text-navy-950 font-heading leading-snug">
                We simplify legal procedures, documentation and business compliance so that our clients can focus on their financial goals and business growth.
              </p>
            </div>
            <a
              href={getWhatsAppUrl("Hello, I would like to schedule a consultation with Vinoda Prabhakar Law Firm.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0a3258] hover:bg-[#0d766e] text-white font-bold text-xs sm:text-sm font-heading transition-all shadow-md hover:shadow-lg whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Connect on WhatsApp</span>
            </a>
          </div>
        </Container>
      </section>

      {/* SECTION 4: GST & INCOME TAX LITIGATION - Matching Tally Prime Signature Backdrop */}
      <section className="relative py-14 sm:py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] border-b border-slate-200 overflow-hidden">
        {/* Subtle ambient radiant glow matching Tally Prime */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10 w-full">
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200/90 text-[#0d766e] text-xs font-black uppercase tracking-wider shadow-xs">
              <Gavel className="w-3.5 h-3.5 text-[#0d766e]" />
              <span>Statutory Taxation &amp; Appellate Defense</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy-950 font-heading uppercase tracking-tight leading-tight">
              VINODA PRABHAKAR LAW FIRM <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0d766e] via-[#0a3258] to-[#124b80]">
                GST &amp; INCOME TAX LITIGATION
              </span>
            </h2>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-normal">
              We provide comprehensive legal assistance in Goods and Services Tax (GST) and Income Tax litigation, representing the interests of taxpayers, businesses, entrepreneurs and corporate organisations through various stages of tax proceedings.
            </p>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-3xl mx-auto">
              From departmental notices and adjudication to appellate proceedings before Tribunals and High Courts, we focus on detailed legal research, strategic drafting, procedural compliance and effective pursuit of available legal remedies.
            </p>
          </div>

          {/* 7 Tax Litigation Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TAX_LITIGATION_DIVISIONS.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition-all hover:border-[#0d766e] group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-teal-50 border border-teal-100 text-[#0d766e] text-[11px] font-black uppercase">
                      Division #{item.id}
                    </span>
                    <Gavel className="w-4 h-4 text-slate-400 group-hover:text-[#0d766e] transition-colors" />
                  </div>

                  <h3 className="text-base font-black text-navy-950 mb-1 font-heading group-hover:text-[#0d766e] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-bold text-[#0d766e] mb-2 leading-snug">
                    {item.subtitle}
                  </p>
                  {item.desc && (
                    <p className="text-xs text-slate-600 leading-relaxed mb-3">
                      {item.desc}
                    </p>
                  )}

                  <div className="space-y-1.5 pt-2 border-t border-slate-100">
                    <p className="text-[10.5px] font-extrabold text-navy-950 uppercase tracking-wider mb-1">
                      Scope of Services:
                    </p>
                    {item.points.map((pt, idx) => (
                      <div key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0d766e] shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-700 font-medium leading-tight">
                          {pt}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-extrabold text-[#0d766e] uppercase tracking-wider">
                    Full Appellate Support
                  </span>
                  <a
                    href={getWhatsAppUrl(`Hello, I require legal counsel for ${item.title} at Vinoda Prabhakar Law Firm.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-slate-600 hover:text-navy-950 inline-flex items-center gap-1 transition"
                  >
                    <span>Enquire</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#0d766e]" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 5: OUR TAX LITIGATION PROCESS - Matching Tally Prime Signature Backdrop */}
      <section className="relative py-14 sm:py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] border-b border-slate-200 overflow-hidden">
        {/* Subtle ambient radiant glow matching Tally Prime */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10 w-full">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-300 text-[#0d766e] text-xs font-black uppercase tracking-wider shadow-xs">
              <Search className="w-3.5 h-3.5 text-[#0d766e]" />
              <span>Rigorous Legal Methodology</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy-950 font-heading uppercase tracking-tight">
              OUR TAX LITIGATION PROCESS
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Systematic 5-stage appellate defense ensuring thorough legal research and statutory compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {TAX_PROCESS_STEPS.map((item, index) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:border-[#0d766e] transition-all flex flex-col justify-between relative group"
              >
                <div>
                  <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-100 text-[#0d766e] font-black text-sm flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    {item.step}
                  </div>
                  <h3 className="text-sm font-black text-navy-950 mb-1.5 font-heading group-hover:text-[#0d766e] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Step {index + 1} of 5
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 6: WHY CHOOSE VINODA PRABHAKAR LAW FIRM? - Matching Tally Prime Signature Backdrop */}
      <section className="relative py-14 sm:py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] border-b border-slate-200 overflow-hidden">
        {/* Subtle ambient radiant glow matching Tally Prime */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10 w-full">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10 space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-300 text-[#0d766e] text-xs font-black uppercase tracking-wider shadow-xs">
                <Award className="w-3.5 h-3.5 text-[#0d766e]" />
                <span>Client Advantage</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy-950 font-heading uppercase tracking-tight">
                WHY CHOOSE VINODA PRABHAKAR LAW FIRM?
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Strategic legal preparation, research-driven advocacy, and deep procedural acumen.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {WHY_CHOOSE_LAW_FIRM.map((pillar, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-4 rounded-xl bg-white border border-slate-200 shadow-xs hover:border-[#0d766e] transition-all group"
                >
                  <div className="w-8 h-8 rounded-lg bg-teal-50 border border-teal-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <CheckCircle2 className="w-4 h-4 text-[#0d766e]" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-navy-950 leading-snug">
                    {pillar}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom Contact CTA Box */}
            <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#0a2745] via-[#0d3b66] to-[#0a2745] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl border border-navy-900">
              <div>
                <h3 className="text-lg sm:text-xl font-black font-heading text-white">
                  Need Confidential Legal or Tax Advisory?
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Connect with experienced corporate counsel and tax litigation specialists.
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={getWhatsAppUrl("Hello, I would like to schedule a confidential legal consultation with Vinoda Prabhakar Law Firm.")}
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
