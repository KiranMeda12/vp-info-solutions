import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Calculator,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  FileSpreadsheet,
  ClipboardCheck,
  BookOpen,
  Gavel,
  Building2,
  Search,
  Award,
  Phone,
  MessageCircle,
  Scale,
  Landmark,
  FileText,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/common/Container";
import { COMPANY_INFO, getWhatsAppUrl } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Audit & Accounting Services | Taxation, Assurance & Tax Litigation",
  description:
    "Comprehensive Taxation Services, Auditing & Assurance, Accounting & Financial Management, and Tax Litigation Support from GST notices to Supreme Court appeals.",
  keywords: [
    "Audit and Accounting Services Bengaluru",
    "Taxation Services Bengaluru",
    "GST Registration and Returns GSTR-1 3B 9 9C",
    "GST Notice DRC-01 DRC-07 Reply",
    "Internal and Statutory Audit Support",
    "Bookkeeping P&L Balance Sheet MIS Reports",
    "Income Tax Litigation CIT(A) ITAT",
    "GSTAT Tribunal and High Court Tax Writ",
  ],
  alternates: { canonical: "/services/audit-accounting" },
};

// 1. Core Audit, Accounting & Taxation Divisions
const CORE_SERVICE_DIVISIONS = [
  {
    number: "01",
    title: "1. Taxation Services",
    desc: "We provide end-to-end taxation services to ensure compliance with applicable tax laws and regulations.",
    icon: <FileSpreadsheet className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "GST Registration, Amendment and Cancellation",
      "Monthly, Quarterly and Annual GST Returns",
      "GSTR-1, GSTR-3B, GSTR-9 and GSTR-9C",
      "GST Annual Return and Reconciliation",
      "GST Refund Applications",
      "GST Assessment and Departmental Proceedings",
      "GST Notice Replies and Show Cause Notice Responses",
      "GST Appeals and Tribunal Proceedings",
      "Income Tax Return Filing",
      "TDS and TCS Compliance",
      "Advance Tax and Tax Planning",
      "Income Tax Assessment and Appeals",
      "Tax Advisory and Consultancy",
    ],
  },
  {
    number: "02",
    title: "2. Auditing & Assurance Services",
    desc: "We assist organisations in maintaining accurate financial records, strengthening internal controls and ensuring compliance with applicable statutory requirements.",
    icon: <ClipboardCheck className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "Internal Audit",
      "Statutory Audit Coordination and Support",
      "Tax Audit Assistance",
      "GST Audit and Compliance Review",
      "Accounting and Financial Audits",
      "Bank Audit Support",
      "Stock and Inventory Audit",
      "Concurrent Audit Support",
      "Financial Statement Verification",
      "Internal Financial Control Review",
      "Accounting System Review",
      "Audit Reports and Compliance Documentation",
    ],
  },
  {
    number: "03",
    title: "3. Accounting & Financial Management",
    desc: "Structured bookkeeping, statutory financial statements, reconciliation, payroll accounting, and real-time MIS reporting.",
    icon: <Calculator className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "Bookkeeping and Accounting Services",
      "Monthly Financial Statements",
      "Profit and Loss Account Preparation",
      "Balance Sheet Preparation",
      "Bank Reconciliation",
      "Accounts Payable and Receivable Management",
      "Payroll Accounting",
      "MIS Reports and Financial Analysis",
      "TallyPrime Implementation and Support",
    ],
  },
  {
    number: "04",
    title: "4. Tax Litigation & Representation Support",
    desc: "We provide professional assistance to taxpayers and businesses in handling tax disputes and departmental proceedings.",
    icon: <Gavel className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "GST Department Notices and Replies",
      "GST Assessment and Adjudication",
      "GST Appeals before Appellate Authorities",
      "GSTAT Appeal Documentation",
      "Income Tax Notices and Assessments",
      "Tax Demand Disputes",
      "Legal Drafting and Documentation",
      "Representation and Litigation Support",
    ],
  },
];

// 2. Why Choose Us Pillars
const WHY_CHOOSE_AUDIT = [
  "Professional and experienced team",
  "Comprehensive tax and audit solutions",
  "Timely statutory compliance",
  "Accurate financial reporting",
  "Business-oriented tax planning",
  "Confidential handling of financial information",
  "Personalised services for every business",
];

// 3. Industries / Our Clients
const CLIENT_INDUSTRIES = [
  "Private Limited Companies",
  "Partnership Firms and LLPs",
  "Construction and Real Estate Companies",
  "Manufacturing Industries",
  "Trading and Retail Businesses",
  "Startups and Entrepreneurs",
  "Professionals and Service Providers",
];

// 4. Our Tax Litigation Services (4 Tiers)
const TAX_LITIGATION_SERVICES = [
  {
    number: "01",
    title: "1. GST Litigation",
    icon: <FileText className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "GST Department Notices and Show Cause Notice Replies",
      "GST Assessment and Adjudication Proceedings",
      "DRC-01, DRC-07 and Related Proceedings",
      "GST Demand and Recovery Matters",
      "Input Tax Credit (ITC) Disputes",
      "GSTR-2A, GSTR-2B and GSTR-3B Reconciliation Disputes",
      "GST Refund and Classification Disputes",
      "GST Audit Objections and Disputes",
    ],
  },
  {
    number: "02",
    title: "2. Appeals & Tribunal Proceedings",
    icon: <BookOpen className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "First Appeals before GST Appellate Authorities",
      "Second Appeals before GST Appellate Tribunal (GSTAT)",
      "Income Tax Appeals before CIT(A)",
      "Appeals before Income Tax Appellate Tribunal (ITAT)",
      "Appeal Drafting and Grounds of Appeal",
      "Statement of Facts and Written Submissions",
      "Stay Applications and Condonation of Delay",
      "Review of Adjudication and Appellate Orders",
    ],
  },
  {
    number: "03",
    title: "3. High Court Litigation",
    icon: <Scale className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "Writ Petitions before High Courts",
      "GST and Income Tax Constitutional Matters",
      "Challenge to Illegal Assessment and Recovery Proceedings",
      "Violation of Principles of Natural Justice",
      "Jurisdictional and Procedural Challenges",
      "Legal Research and Case Law Preparation",
      "Briefing and Coordination with Advocates",
    ],
  },
  {
    number: "04",
    title: "4. Supreme Court Litigation",
    icon: <Landmark className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "Special Leave Petitions (SLP)",
      "Civil Appeals",
      "Tax-Related Constitutional Matters",
      "Challenge to High Court Judgments and Orders",
      "Preparation of Case Briefs and Legal Documents",
      "Coordination with Advocates-on-Record and Senior Counsel",
    ],
  },
];

// 5. Our Litigation Approach (4 Steps)
const LITIGATION_APPROACH = [
  {
    step: "01",
    title: "Case Assessment & Legal Research",
    desc: "Detailed examination of facts, documents, applicable laws and judicial precedents.",
  },
  {
    step: "02",
    title: "Drafting & Documentation",
    desc: "Preparation of replies, appeals, petitions, written submissions and supporting documents.",
  },
  {
    step: "03",
    title: "Strategic Legal Representation",
    desc: "Assistance and coordination with qualified advocates and authorised professionals at appropriate judicial forums.",
  },
  {
    step: "04",
    title: "Appeal & Further Remedies",
    desc: "Guidance on appropriate remedies before Appellate Authorities, Tribunals, High Courts and the Supreme Court.",
  },
];

export default function AuditAccountingPage() {
  return (
    <div className="w-full">
      {/* Signature Corporate Hero Banner with Dedicated Boardroom Photo */}
      <section className="relative w-full overflow-hidden bg-[#f4f9f9] border-b border-slate-200 md:min-h-[450px] lg:min-h-[490px] xl:min-h-[510px] flex flex-col md:flex-row md:items-center pb-7 md:py-10">
        {/* Mobile Full-Fit Uncropped Photo Banner (preserves boardroom, plaque & GST/Income Tax books) */}
        <div className="md:hidden relative w-full aspect-[3/2] overflow-hidden shrink-0">
          <img
            src="/audit-hero.jpg"
            alt="Vinoda Prabhakar Info Solutions - Audit, Accounting & Taxation Boardroom"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#f4f9f9] via-[#f4f9f9]/60 to-transparent pointer-events-none" />
        </div>

        {/* Desktop Full-Height Uncropped Boardroom Photo Pinned Right (exact 3:2 ratio) */}
        <div className="hidden md:block absolute inset-y-0 right-0 h-full aspect-[3/2] pointer-events-none select-none">
          <img
            src="/audit-hero.jpg"
            alt="Vinoda Prabhakar Info Solutions - Audit, Accounting & Taxation Boardroom"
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
                <li className="text-[#0d766e] font-extrabold">Audit &amp; Accounting</li>
              </ol>
            </nav>

            {/* Badge */}
            <div className="hero-animate-badge overflow-x-auto no-scrollbar py-0.5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/95 text-[#0d766e] text-[9.5px] xs:text-[10.5px] sm:text-xs font-extrabold uppercase tracking-tight sm:tracking-wider border border-[#0d766e]/30 shadow-xs backdrop-blur-sm whitespace-nowrap">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0d766e] shrink-0" />
                <span>Financial Governance Division • 28+ Years Leadership</span>
              </div>
            </div>

            {/* Headline */}
            <h1 className="hero-animate-title font-heading text-2xl xs:text-3xl sm:text-4xl md:text-[38px] lg:text-[44px] font-black tracking-tight uppercase leading-[1.12]">
              <span className="text-navy-950 block drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
                AUDIT &amp; ACCOUNTING
              </span>
              <span className="text-[#0d766e] block mt-0.5 drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
                TAXATION &amp; LITIGATION
              </span>
            </h1>

            {/* Subtitle */}
            <div className="hero-animate-subtitle">
              <p className="text-xs sm:text-sm font-extrabold text-teal-950 tracking-wide flex items-center gap-1.5 drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)]">
                <span className="inline-block w-2 h-2 rounded-full bg-[#0d766e] shrink-0" />
                <span>Taxation • Auditing &amp; Assurance • Financial Management • Tax Litigation</span>
              </p>
            </div>

            {/* Overview Description */}
            <p className="hero-animate-desc text-slate-900 text-xs sm:text-[13.5px] md:text-[14.5px] leading-relaxed font-semibold drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)]">
              Comprehensive tax compliance, statutory and internal auditing, bookkeeping, MIS reporting, and strategic tax litigation support from GST notices to Supreme Court appeals.
            </p>

            {/* Action Buttons: Two separate buttons side-by-side on a single line in mobile view */}
            <div className="hero-animate-buttons flex flex-row items-center gap-2 sm:gap-3 pt-0.5 flex-nowrap">
              <a
                href={getWhatsAppUrl("Hello, I would like to consult regarding Audit, Accounting, Taxation or Tax Litigation services at VP Info Solutions.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 sm:gap-2 bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0C1E2A] text-[10px] xs:text-[10.5px] sm:text-[13px] font-black uppercase tracking-tight xs:tracking-normal sm:tracking-wider px-3 xs:px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-md sm:rounded-lg shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <span className="sm:hidden">Book Consultation</span>
                <span className="hidden sm:inline">Request Tax &amp; Audit Advisory</span>
                <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              </a>
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="inline-flex items-center justify-center gap-1 sm:gap-1.5 bg-white/95 hover:bg-white text-navy-950 text-[10px] xs:text-[10.5px] sm:text-[13px] font-bold uppercase tracking-tight xs:tracking-normal sm:tracking-wider px-3 xs:px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-md sm:rounded-lg border border-slate-300 shadow-xs transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#0d766e] shrink-0" />
                <span>Call Advisor</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 1: CORE TAXATION, AUDITING & ACCOUNTING DIVISIONS */}
      <section className="relative py-14 sm:py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] border-b border-slate-200 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10 w-full">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-300 text-[#0d766e] text-xs font-black uppercase tracking-wider shadow-xs">
              <Calculator className="w-3.5 h-3.5 text-[#0d766e]" />
              <span>Financial, Tax &amp; Statutory Practice</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy-950 font-heading uppercase tracking-tight">
              AUDIT, ACCOUNTING &amp; TAXATION DIVISIONS
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto">
              Integrated compliance, statutory assurance, financial management, and departmental representation under one roof.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {CORE_SERVICE_DIVISIONS.map((division) => (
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

                  <h3 className="text-lg sm:text-xl font-black text-navy-950 mb-2 font-heading group-hover:text-[#0d766e] transition-colors leading-snug">
                    {division.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-4">
                    {division.desc}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 pt-3 border-t border-slate-100">
                    {division.points.map((pt, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0d766e] shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-700 font-medium leading-snug">
                          {pt}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-extrabold text-[#0d766e] uppercase tracking-wider">
                    End-to-End Compliance
                  </span>
                  <a
                    href={getWhatsAppUrl(`Hello, I would like to enquire about ${division.title} at VP Info Solutions.`)}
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

      {/* DEDICATED ADVISORY SHOWCASE WITH 2ND PHOTO */}
      <section className="relative py-12 sm:py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] border-b border-slate-200 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Advisory Highlights (7 columns) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200/90 text-[#0d766e] text-xs font-black uppercase tracking-wider shadow-xs">
                <Calculator className="w-4 h-4 text-[#0d766e]" />
                <span>Dedicated Financial &amp; Tax Advisory</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy-950 font-heading tracking-tight leading-tight">
                Personalised Review &amp; <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0d766e] via-[#0a3258] to-[#124b80]">
                  Strategic Financial Clarity
                </span>
              </h2>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                We work closely with business owners, directors, and finance teams to review statements, reconcile ledgers, plan tax obligations proactively, and ensure timely statutory filings without operational friction.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/95 backdrop-blur-sm border border-slate-200/90 shadow-xs hover:border-[#0d766e] transition-all">
                  <CheckCircle2 className="w-4 h-4 text-[#0d766e] shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-navy-950">One-on-One Financial Review</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/95 backdrop-blur-sm border border-slate-200/90 shadow-xs hover:border-[#0d766e] transition-all">
                  <CheckCircle2 className="w-4 h-4 text-[#0d766e] shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-navy-950">Proactive GST &amp; IT Planning</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/95 backdrop-blur-sm border border-slate-200/90 shadow-xs hover:border-[#0d766e] transition-all">
                  <CheckCircle2 className="w-4 h-4 text-[#0d766e] shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-navy-950">Monthly MIS &amp; Reconciliation</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/95 backdrop-blur-sm border border-slate-200/90 shadow-xs hover:border-[#0d766e] transition-all">
                  <CheckCircle2 className="w-4 h-4 text-[#0d766e] shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-navy-950">Strict Data Confidentiality</span>
                </div>
              </div>
            </div>

            {/* Right Photo Column (5 columns) - exact 4:3 aspect matching 900x675 */}
            <div className="lg:col-span-5">
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-tr from-[#0a3258]/25 via-[#0d766e]/20 to-[#EAB308]/30 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-500" />
                <div className="relative rounded-2xl overflow-hidden border-2 border-slate-200 bg-white shadow-2xl transition-all duration-300 group-hover:border-[#EAB308]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                    <Image
                      src="/audit-advisory.jpg"
                      alt="VP Info Solutions Audit, Taxation and Financial Advisory Consultation"
                      fill
                      className="object-cover object-center group-hover:scale-102 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 500px"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0a3258]/95 backdrop-blur-md border border-[#EAB308] text-[#FDE047] text-xs font-black shadow-lg">
                      <Sparkles className="w-3.5 h-3.5 text-[#EAB308]" />
                      <span>Tax &amp; Audit Advisory</span>
                    </div>
                  </div>
                  <div className="p-4 bg-gradient-to-r from-[#0a3258] via-[#0d3b66] to-[#0a3258] text-white flex items-center justify-between border-t border-blue-900/60">
                    <div>
                      <p className="font-heading font-black text-xs sm:text-sm tracking-tight text-white uppercase">
                        Audit &amp; Tax Consultation Desk
                      </p>
                      <p className="text-[11px] text-[#5EEAD4] font-medium">
                        Statutory Compliance • MIS • Strategic Planning
                      </p>
                    </div>
                    <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#EAB308] text-[#0a2745] font-black text-[11px] font-heading shrink-0 shadow-xs">
                      <span>28+ YRS</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 2: WHY CHOOSE US & OUR CLIENTS */}
      <section className="relative py-14 sm:py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] border-b border-slate-200 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Why Choose Us */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs hover:border-[#0d766e] transition-all">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center">
                  <Award className="w-4 h-4 text-[#0d766e]" />
                </div>
                <span className="text-xs font-black text-[#0d766e] uppercase tracking-wider">
                  Key Strengths
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-navy-950 font-heading uppercase tracking-tight mb-4">
                Why Choose Our Audit &amp; Tax Team
              </h2>
              <div className="space-y-2.5">
                {WHY_CHOOSE_AUDIT.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-50/80 border border-slate-200/80 hover:border-[#0d766e]/60 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0d766e] shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-navy-950">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Our Clients */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs hover:border-[#0d766e] transition-all">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-[#0d766e]" />
                </div>
                <span className="text-xs font-black text-[#0d766e] uppercase tracking-wider">
                  Our Clients
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-navy-950 font-heading uppercase tracking-tight mb-1">
                Industries We Serve
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mb-4">
                We serve a wide range of industries:
              </p>
              <div className="space-y-2.5">
                {CLIENT_INDUSTRIES.map((industry, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-50/80 border border-slate-200/80 hover:border-[#0d766e]/60 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0d766e] shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-navy-950">
                      {industry}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 3: OUR TAX LITIGATION SERVICES (4 TIERS) */}
      <section className="relative py-14 sm:py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] border-b border-slate-200 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10 w-full">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200/90 text-[#0d766e] text-xs font-black uppercase tracking-wider shadow-xs">
              <Gavel className="w-3.5 h-3.5 text-[#0d766e]" />
              <span>Appellate &amp; Judicial Remedies</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy-950 font-heading uppercase tracking-tight">
              Our Tax Litigation Services
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Dedicated representation and drafting support from departmental show cause notices to High Court and Supreme Court proceedings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {TAX_LITIGATION_SERVICES.map((tier) => (
              <div
                key={tier.number}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-xs hover:shadow-md transition-all hover:border-[#0d766e] group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      {tier.icon}
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-teal-50 border border-teal-100 text-[#0d766e] text-[11px] font-black uppercase">
                      Stage #{tier.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-navy-950 mb-3 font-heading group-hover:text-[#0d766e] transition-colors leading-snug">
                    {tier.title}
                  </h3>

                  <div className="space-y-2 pt-3 border-t border-slate-100">
                    {tier.points.map((pt, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0d766e] shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-[13px] text-slate-700 font-medium leading-snug">
                          {pt}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-extrabold text-[#0d766e] uppercase tracking-wider">
                    Strategic Litigation Support
                  </span>
                  <a
                    href={getWhatsAppUrl(`Hello, I need assistance with ${tier.title} at VP Info Solutions.`)}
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

      {/* SECTION 4: OUR LITIGATION APPROACH (4 STEPS) */}
      <section className="relative py-14 sm:py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] border-b border-slate-200 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10 w-full">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-300 text-[#0d766e] text-xs font-black uppercase tracking-wider shadow-xs">
              <Search className="w-3.5 h-3.5 text-[#0d766e]" />
              <span>Structured Methodology</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy-950 font-heading uppercase tracking-tight">
              Our Litigation Approach
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Thorough legal research, strong drafting, and strategic coordination at every stage.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LITIGATION_APPROACH.map((item, index) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:border-[#0d766e] transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 text-[#0d766e] font-black text-sm flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                    {item.step}
                  </div>
                  <h3 className="text-base font-black text-navy-950 mb-2 font-heading group-hover:text-[#0d766e] transition-colors leading-snug">
                    {index + 1}. {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Step {index + 1} of 4
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 5: OUR COMMITMENT & CTA */}
      <section className="relative py-14 sm:py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] overflow-hidden">
        <Container className="relative z-10 w-full">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Our Commitment Card */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-teal-600/30 shadow-sm space-y-4 text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[#0d766e] text-xs font-black uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0d766e]" />
                <span>Our Commitment</span>
              </div>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium max-w-3xl mx-auto">
                We are committed to protecting taxpayers&apos; interests through comprehensive legal research, strong documentation, professional advisory and effective litigation support at every stage of tax disputes.
              </p>
              <div className="pt-2">
                <p className="text-base sm:text-lg font-black text-navy-950 font-heading tracking-tight">
                  From GST Notices to Supreme Court Appeals – Comprehensive Tax Litigation Support Under One Roof.
                </p>
              </div>
            </div>

            {/* Bottom Contact CTA Box */}
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#0a2745] via-[#0d3b66] to-[#0a2745] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl border border-navy-900">
              <div>
                <h3 className="text-lg sm:text-xl font-black font-heading text-white">
                  Need Audit, Taxation or Litigation Support?
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Speak with our financial governance and tax advisory specialists today.
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={getWhatsAppUrl("Hello, I would like to schedule a consultation for Audit, Accounting & Taxation services.")}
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
