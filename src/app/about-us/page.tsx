import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  Globe2,
  GraduationCap,
  Award,
  ArrowRight,
  ShieldCheck,
  Building2,
  Sparkles,
  Scale,
  Calculator,
  Megaphone,
  Users,
  Briefcase,
  Landmark,
  Layers,
  Target,
  Compass,
  FileCheck,
  HeartHandshake,
  TrendingUp,
} from "lucide-react";
import { Container } from "@/components/common/Container";
import { PhotoGallery } from "@/components/about/PhotoGallery";
import { COMPANY_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us | Vinoda Prabhakar Info Solutions Private Limited",
  description:
    "Integrated Professional Services across Legal, Finance, Taxation, Media, HR Consulting, and Corporate Solutions. 28+ Years of Leadership by Mr. HR Prabhakar & Mrs. Vinoda Prabhakar.",
  keywords: [
    "About Vinoda Prabhakar Info Solutions",
    "HR Prabhakar",
    "Vinoda Prabhakar",
    "H.R. Prabhakar & Co",
    "VP Info Solutions Bengaluru 28 Years",
    "Tally Prime Solutions Bengaluru",
  ],
  alternates: { canonical: "/about-us" },
};

const CORE_DIVISIONS_LIST = [
  {
    num: "1",
    title: "Tally Prime Solutions",
    subtitle: "Enterprise Accounting, Taxation & ERP",
    desc: "Official Tally certified solutions, single & multi-user licensing, Tally on Cloud, customization (TDL), data synchronization, GST e-invoicing & e-way bill automation, TSS renewals, and AMC enterprise support.",
    icon: <Layers className="w-6 h-6 text-[#0d766e]" />,
    href: "/services/tally-prime",
  },
  {
    num: "2",
    title: "H.R. Prabhakar & Co.",
    subtitle: "Finance, Audit and Taxation",
    desc: "Professional services in accounting, auditing, taxation, financial consultancy, GST compliance, income tax, statutory compliance and financial management.",
    icon: <Calculator className="w-6 h-6 text-[#0d766e]" />,
    href: "/services/audit-accounting",
  },
  {
    num: "3",
    title: "Vinoda Prabhakar Law Firm",
    subtitle: "Legal and Regulatory Services",
    desc: "Legal consultancy, litigation support, drafting of agreements, civil and commercial matters, GST litigation, tax appeals, corporate legal advisory and representation before appropriate legal and statutory authorities.",
    icon: <Scale className="w-6 h-6 text-[#0d766e]" />,
    href: "/services/law-firm",
  },
  {
    num: "4",
    title: "VP HR Consulting",
    subtitle: "Human Resource and Workforce Solutions",
    desc: "Recruitment, staffing, manpower consultancy, payroll management, HR outsourcing, employee management, training and organisational development.",
    icon: <Users className="w-6 h-6 text-[#0d766e]" />,
    href: "/services/hr-services",
  },
  {
    num: "5",
    title: "VP Media House",
    subtitle: "Media and Communication",
    desc: "Media production, digital marketing, advertising, branding, corporate communication, video production, public awareness campaigns and digital content development.",
    icon: <Megaphone className="w-6 h-6 text-[#0d766e]" />,
    href: "/services/media-house",
  },
  {
    num: "6",
    title: "VP Corporate & Business Solutions",
    subtitle: "Technology & Enterprise Advisory",
    desc: "Company formation, startup advisory, business consultancy, Tally Prime solutions, accounting software implementation, corporate compliance, business process support and technology-enabled professional services.",
    icon: <Briefcase className="w-6 h-6 text-[#0d766e]" />,
    href: "/services/tally-prime",
  },
];

const PROJECT_DIVISIONS = [
  {
    title: "1. Tally Prime & Enterprise ERP Implementation Projects",
    items: [
      "Enterprise Tally Prime deployment and cloud migration.",
      "Custom TDL module development and invoice customization.",
      "Automated GST e-invoicing & e-way bill integrations.",
      "Multi-branch data synchronization and remote access.",
      "TSS annual renewals, data recovery, and corporate audit security.",
      "Tally ERP user training and dedicated technical AMC support.",
    ],
    icon: <Layers className="w-5 h-5 text-[#0d766e]" />,
  },
  {
    title: "2. Government & Regulatory Consultancy Projects",
    items: [
      "RBI-related regulatory compliance assistance.",
      "Income Tax and GST consultancy assignments.",
      "VAT and Commercial Tax matters.",
      "Social Welfare and institutional consultancy.",
      "Labour and employment compliance.",
      "Government documentation and statutory support.",
    ],
    icon: <Landmark className="w-5 h-5 text-[#0d766e]" />,
  },
  {
    title: "3. Legal & Corporate Projects",
    items: [
      "GST appeals and tax litigation support.",
      "Corporate legal consultancy.",
      "Business agreements and contract management.",
      "Company formation and registration.",
      "Startup and MSME advisory.",
      "Regulatory and statutory compliance projects.",
    ],
    icon: <Scale className="w-5 h-5 text-[#0d766e]" />,
  },
  {
    title: "4. Finance, Audit & Taxation Projects",
    items: [
      "Accounting and bookkeeping assignments.",
      "Internal audit and financial review.",
      "GST implementation and compliance.",
      "Income Tax planning and filing.",
      "Financial management and business advisory.",
      "Statutory audits, P&L preparation, and balance sheet finalization.",
    ],
    icon: <Calculator className="w-5 h-5 text-[#0d766e]" />,
  },
  {
    title: "5. HR & Recruitment Projects",
    items: [
      "Corporate recruitment assignments.",
      "Manufacturing and industrial manpower recruitment.",
      "IT and professional staffing.",
      "Payroll and HR outsourcing.",
      "Workforce management and HR consulting.",
      "Employee training and development.",
    ],
    icon: <Users className="w-5 h-5 text-[#0d766e]" />,
  },
  {
    title: "6. Media, Digital & Social Development Projects",
    items: [
      "Government and public awareness campaigns.",
      "Corporate promotional videos and ad production.",
      "Digital marketing, SEO, and social media branding.",
      "Educational and financial literacy awareness programmes.",
      "Employment generation and skill development initiatives.",
      "Community and entrepreneurship development initiatives.",
    ],
    icon: <Megaphone className="w-5 h-5 text-[#0d766e]" />,
  },
];

const PROJECT_APPROACH_STEPS = [
  {
    step: "01",
    title: "Understanding Requirements",
    desc: "Understanding client, enterprise, and institutional requirements with in-depth scope analysis.",
  },
  {
    step: "02",
    title: "Strategic Planning",
    desc: "Project planning, statutory roadmapping, and multidisciplinary strategic consultation.",
  },
  {
    step: "03",
    title: "Professional Execution",
    desc: "Precise execution, legal drafting, technical integration, and implementation by specialists.",
  },
  {
    step: "04",
    title: "Monitoring & QA",
    desc: "Continuous monitoring, rigorous quality assurance, compliance audits, and progress reporting.",
  },
  {
    step: "05",
    title: "Delivery & Support",
    desc: "Seamless delivery of solutions with sustained, long-term advisory and continued support.",
  },
];

export default function AboutUsPage() {
  return (
    <div className="w-full">
      {/* Signature Corporate Header Banner with Custom About Us Artwork */}
      <section className="relative w-full overflow-hidden min-h-[340px] sm:min-h-[390px] md:min-h-[440px] flex items-center bg-[#e6f4f6] md:bg-[#061224] border-b border-slate-200 py-5 sm:py-9">
        {/* Full 16:9 Custom About Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-[position:70%_center] md:bg-right bg-no-repeat"
          style={{
            backgroundImage: "url('/about-bg.jpg')",
          }}
        />

        {/* Luminous Diffused Lighting: exact same light wash used in Contact Us */}
        <div className="hidden md:block absolute inset-y-0 left-0 w-full lg:w-[62%] bg-gradient-to-r from-white/75 via-white/45 to-transparent pointer-events-none" />
        <div className="md:hidden absolute inset-0 bg-gradient-to-b from-white/35 via-white/15 to-white/40 pointer-events-none" />

        <Container className="relative z-10 w-full">
          <div className="w-full md:max-w-[72%] lg:max-w-[68%] xl:max-w-[65%] space-y-2.5 sm:space-y-3">
            {/* 1. Badge matching Home & Contact Us */}
            <div className="hero-animate-badge">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/95 text-[#0d766e] text-[10.5px] sm:text-xs font-extrabold uppercase tracking-wider border border-[#0d766e]/30 shadow-xs backdrop-blur-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0d766e]" />
                <span className="sm:hidden">Integrated Professional Services</span>
                <span className="hidden sm:inline">Integrated Professional Services • 28+ Years Leadership</span>
              </div>
            </div>

            {/* 2. Headline: First line Navy, Second line Imperial Teal */}
            <h1 className="hero-animate-title font-heading text-2xl xs:text-3xl sm:text-4xl md:text-[38px] lg:text-[42px] font-black tracking-tight uppercase leading-[1.15]">
              <span className="text-navy-950 block drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">ABOUT US</span>
              <span className="text-[#0d766e] hero-brand-glow block mt-0.5 drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
                VINODA PRABHAKAR INFO SOLUTIONS PVT. LTD.
              </span>
            </h1>

            {/* 3. Subtitle / Tagline - Forced to exact 1 line */}
            <div className="hero-animate-subtitle overflow-x-auto no-scrollbar py-0.5">
              <p className="text-[10px] xs:text-[11px] sm:text-[12px] md:text-[13px] lg:text-[13.5px] font-extrabold text-teal-950 tracking-tight sm:tracking-normal flex items-center gap-1.5 drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)] whitespace-nowrap">
                <span className="inline-block w-2 h-2 rounded-full bg-[#0d766e] shrink-0" />
                <span className="whitespace-nowrap">
                  Tally Prime Solutions • Finance &amp; Audit • Legal • HR Consulting • Media • Corporate Advisory
                </span>
              </p>
            </div>

            {/* 4. Corporate Overview Text */}
            <p className="hero-animate-desc text-slate-950 text-xs sm:text-[13.5px] md:text-[14.5px] leading-relaxed font-bold drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
              A diversified professional services organisation established with a vision to provide comprehensive, reliable, and result-oriented solutions to individuals, businesses, corporate organisations, and institutions.
            </p>

            {/* 5. Sleek Action Buttons */}
            <div className="hero-animate-buttons flex flex-row items-center gap-2 pt-1">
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
          </div>
        </Container>
      </section>

      {/* Main Content Sections - Signature Luxury Backdrop */}
      <section className="relative py-12 sm:py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] border-b border-slate-200 overflow-hidden">
        {/* Subtle ambient radiant glow matching the teal & gold theme */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10 w-full">
          <div className="w-full space-y-12 sm:space-y-16">
            
            {/* 1. WHO WE ARE */}
            <div className="bg-white/95 backdrop-blur-sm border border-slate-200/90 rounded-2xl p-6 sm:p-9 shadow-sm hover:shadow-md transition-all">
              <div className="border-l-4 border-[#0d766e] pl-4 mb-5">
                <span className="text-[11px] font-black text-[#0d766e] uppercase tracking-wider block">
                  Corporate Profile
                </span>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-navy-950 font-heading uppercase tracking-tight">
                  Who We Are
                </h2>
              </div>
              <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed">
                <p>
                  <strong>VINODA PRABHAKAR INFO SOLUTIONS PRIVATE LIMITED</strong> is a diversified professional services organisation established with a vision to provide comprehensive, reliable and result-oriented solutions to individuals, businesses, corporate organisations and institutions.
                </p>
                <p>
                  Our organisation brings together the professional expertise and experience of <strong>Tally Prime Solutions</strong>, <strong>H.R. Prabhakar &amp; Co.</strong>, <strong>Vinoda Prabhakar Law Firm</strong>, <strong>VP HR Consulting</strong>, and <strong>VP Media House</strong> under one integrated business platform.
                </p>
                <p>
                  With a multidisciplinary approach, we combine expertise in Tally ERP technology, law, finance, taxation, accounting, audit, human resource management, media, and corporate consultancy to deliver end-to-end professional solutions.
                </p>
              </div>

              {/* 5 Pillars Highlight */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mt-6 pt-6 border-t border-slate-100">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center hover:border-teal-300 transition-colors">
                  <Layers className="w-5 h-5 text-[#0d766e] mx-auto mb-1.5" />
                  <p className="text-xs font-bold text-navy-950">Tally Prime Solutions</p>
                  <p className="text-[11px] text-slate-500 font-medium">Enterprise ERP &amp; Cloud</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center hover:border-teal-300 transition-colors">
                  <Calculator className="w-5 h-5 text-[#0d766e] mx-auto mb-1.5" />
                  <p className="text-xs font-bold text-navy-950">H.R. Prabhakar &amp; Co.</p>
                  <p className="text-[11px] text-slate-500 font-medium">Finance &amp; Audit</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center hover:border-teal-300 transition-colors">
                  <Scale className="w-5 h-5 text-[#0d766e] mx-auto mb-1.5" />
                  <p className="text-xs font-bold text-navy-950">VP Law Firm</p>
                  <p className="text-[11px] text-slate-500 font-medium">Legal &amp; Regulatory</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center hover:border-teal-300 transition-colors">
                  <Users className="w-5 h-5 text-[#0d766e] mx-auto mb-1.5" />
                  <p className="text-xs font-bold text-navy-950">VP HR Consulting</p>
                  <p className="text-[11px] text-slate-500 font-medium">Workforce &amp; Staff</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center hover:border-teal-300 transition-colors col-span-2 sm:col-span-1">
                  <Megaphone className="w-5 h-5 text-[#0d766e] mx-auto mb-1.5" />
                  <p className="text-xs font-bold text-navy-950">VP Media House</p>
                  <p className="text-[11px] text-slate-500 font-medium">Media &amp; Comm</p>
                </div>
              </div>
            </div>

            {/* 1.5 OUR LEADERSHIP */}
            <div className="bg-white/95 backdrop-blur-sm border border-slate-200/90 rounded-2xl p-6 sm:p-9 shadow-sm">
              <div className="border-l-4 border-[#0d766e] pl-4 mb-6">
                <span className="text-[11px] font-black text-[#0d766e] uppercase tracking-wider block">
                  Leadership &amp; Governance
                </span>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-navy-950 font-heading uppercase tracking-tight">
                  Our Leadership
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                {/* H.R. Prabhakar - Founder Director */}
                <div className="flex flex-col sm:flex-row bg-slate-50/90 border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:border-[#0d766e] hover:shadow-md transition-all group">
                  <div className="relative w-full sm:w-52 lg:w-56 aspect-[4/5] sm:aspect-auto sm:min-h-[280px] shrink-0 overflow-hidden bg-slate-200">
                    <Image
                      src="/hr-prabhakar.jpg"
                      alt="H.R. Prabhakar - Founder Director, VP Info Solutions Private Limited"
                      fill
                      className="object-cover object-top group-hover:scale-102 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, 240px"
                    />
                  </div>
                  <div className="p-5 sm:p-6 flex flex-col justify-center space-y-2.5">
                    <span className="inline-block w-fit px-2.5 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-[#0d766e] text-xs font-black uppercase tracking-wider">
                      Founder Director
                    </span>
                    <h3 className="text-xl font-black text-navy-950 font-heading">
                      H.R. Prabhakar
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Guiding Vinoda Prabhakar Info Solutions Private Limited with over 28+ years of leadership across taxation, statutory auditing, corporate governance, and multidisciplinary enterprise consulting.
                    </p>
                  </div>
                </div>

                {/* Vinoda Prabhakar - Advocate */}
                <div className="flex flex-col sm:flex-row bg-slate-50/90 border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:border-[#0d766e] hover:shadow-md transition-all group">
                  <div className="relative w-full sm:w-52 lg:w-56 aspect-[4/5] sm:aspect-auto sm:min-h-[280px] shrink-0 overflow-hidden bg-slate-200">
                    <Image
                      src="/vinoda-prabhakar.jpg"
                      alt="Vinoda Prabhakar - Advocate, Vinoda Prabhakar Law Firm"
                      fill
                      className="object-cover object-top group-hover:scale-102 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, 240px"
                    />
                  </div>
                  <div className="p-5 sm:p-6 flex flex-col justify-center space-y-2.5">
                    <span className="inline-block w-fit px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-black uppercase tracking-wider">
                      Advocate
                    </span>
                    <h3 className="text-xl font-black text-navy-950 font-heading">
                      Vinoda Prabhakar
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Leading Vinoda Prabhakar Law Firm with 11+ years of legal practice spanning High Court litigation, GST &amp; Income Tax Tribunals, civil &amp; commercial disputes, property documentation, and corporate legal advisory.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 1c. PHOTO GALLERY */}
            <PhotoGallery />

            {/* 2. VISION & MISSION */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {/* Vision Card */}
              <div className="bg-white/95 backdrop-blur-sm border border-slate-200/90 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 border-l-4 border-[#0d766e] pl-3 mb-4">
                    <Compass className="w-6 h-6 text-[#0d766e]" />
                    <h3 className="text-xl font-black text-navy-950 font-heading uppercase">
                      Our Vision
                    </h3>
                  </div>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    To become a trusted and leading integrated professional services organisation, recognised for professional excellence, legal integrity, financial expertise, innovative solutions and meaningful contributions to businesses and society.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-[#0d766e]">
                  <Sparkles className="w-4 h-4 text-[#d4af37]" />
                  <span>Excellence • Integrity • Innovation</span>
                </div>
              </div>

              {/* Mission Card */}
              <div className="bg-white/95 backdrop-blur-sm border border-slate-200/90 rounded-2xl p-6 sm:p-8 shadow-sm">
                <div className="flex items-center gap-2.5 border-l-4 border-[#0d766e] pl-3 mb-4">
                  <Target className="w-6 h-6 text-[#0d766e]" />
                  <h3 className="text-xl font-black text-navy-950 font-heading uppercase">
                    Our Mission
                  </h3>
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                  {[
                    "To provide comprehensive legal, financial, taxation and corporate consultancy services.",
                    "To simplify complex Government, regulatory and statutory compliance requirements.",
                    "To support businesses, entrepreneurs, startups and institutions in their growth journey.",
                    "To deliver professional HR, recruitment, payroll and workforce management solutions.",
                    "To create awareness through media, communication and professional education.",
                    "To maintain transparency, accountability, integrity and excellence in every engagement.",
                  ].map((mission, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0d766e] shrink-0 mt-0.5" />
                      <span>{mission}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 3. OUR CORE BUSINESS DIVISIONS */}
            <div>
              <div className="border-l-4 border-[#0d766e] pl-4 mb-6">
                <span className="text-[11px] font-black text-[#0d766e] uppercase tracking-wider block">
                  Integrated Capabilities
                </span>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-navy-950 font-heading uppercase tracking-tight">
                  Our Core Business Divisions
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {CORE_DIVISIONS_LIST.map((division) => (
                  <div
                    key={division.num}
                    className="relative bg-white/95 backdrop-blur-sm rounded-2xl p-5 border border-slate-200/90 shadow-sm hover:shadow-md hover:border-[#0d766e]/50 transition-all duration-300 flex flex-col justify-between group overflow-hidden"
                  >
                    {/* Top Card Gradient Accent on Hover */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0d766e] via-[#14b8a6] to-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 group-hover:bg-teal-50/80 group-hover:border-teal-200 flex items-center justify-center transition-colors shadow-xs">
                          {division.icon}
                        </div>
                        <span className="text-[11px] font-black text-slate-400 group-hover:text-[#0d766e] uppercase tracking-wider transition-colors">
                          Division 0{division.num}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-navy-950 font-heading group-hover:text-[#0d766e] transition-colors leading-snug">
                        {division.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#0d766e] mt-0.5 mb-2">
                        {division.subtitle}
                      </p>
                      <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed">
                        {division.desc}
                      </p>
                    </div>

                    <div className="pt-3 mt-4 border-t border-slate-100">
                      <Link
                        href={division.href}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0d766e] hover:text-[#0f6861] uppercase tracking-wider transition"
                      >
                        <span>Explore Division</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. GOVERNMENT & INSTITUTIONAL SERVICES */}
            <div className="bg-white/95 backdrop-blur-sm border border-slate-200/90 rounded-2xl p-6 sm:p-9 shadow-sm">
              <div className="border-l-4 border-[#0d766e] pl-4 mb-5">
                <span className="text-[11px] font-black text-[#0d766e] uppercase tracking-wider block">
                  Statutory Excellence
                </span>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-navy-950 font-heading uppercase tracking-tight">
                  Government and Institutional Services
                </h2>
              </div>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6">
                We assist individuals, businesses, and institutions in navigating statutory, regulatory, and administrative compliance requirements involving:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  "Reserve Bank of India (RBI)",
                  "Income Tax Department and direct taxation",
                  "GST, Commercial Tax and VAT-related matters",
                  "Social Welfare Department and related institutional requirements",
                  "Labour Department and employment-related compliance",
                  "Ministry of Corporate Affairs (MCA) and company law compliance",
                  "Other Central Government, Karnataka Government departments and statutory authorities",
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3.5 bg-slate-50/80 rounded-xl border border-slate-100 hover:border-teal-200 transition-colors"
                  >
                    <Building2 className="w-4 h-4 text-[#0d766e] shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-navy-950">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. OUR PROJECT DIVISIONS */}
            <div>
              <div className="border-l-4 border-[#0d766e] pl-4 mb-6">
                <span className="text-[11px] font-black text-[#0d766e] uppercase tracking-wider block">
                  Portfolio Scope
                </span>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-navy-950 font-heading uppercase tracking-tight">
                  Our Project Divisions
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {PROJECT_DIVISIONS.map((proj, idx) => (
                  <div
                    key={idx}
                    className="bg-white/95 backdrop-blur-sm border border-slate-200/90 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-[#0d766e]/40 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-8 rounded-lg bg-teal-50 border border-teal-100 flex items-center justify-center shrink-0">
                          {proj.icon}
                        </div>
                        <h3 className="text-sm font-bold text-navy-950 font-heading leading-snug">
                          {proj.title}
                        </h3>
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-600 mt-2">
                        {proj.items.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0d766e] shrink-0 mt-1.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 6. OUR PROJECT APPROACH */}
            <div className="bg-white/95 backdrop-blur-sm border border-slate-200/90 rounded-2xl p-6 sm:p-9 shadow-sm">
              <div className="text-center max-w-2xl mx-auto mb-8 space-y-1.5">
                <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-teal-50 border border-teal-200/80 text-[#0d766e] text-xs font-black uppercase tracking-wider shadow-xs">
                  <Sparkles className="w-3.5 h-3.5 text-[#0d766e]" />
                  <span>5-Stage Methodology</span>
                </div>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-navy-950 font-heading uppercase tracking-tight">
                  Our Project Approach
                </h2>
                <p className="text-slate-600 text-xs sm:text-sm">
                  We follow a professional and systematic approach to every assignment:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                {PROJECT_APPROACH_STEPS.map((step) => (
                  <div
                    key={step.step}
                    className="p-4 bg-slate-50/90 rounded-xl border border-slate-200 flex flex-col justify-between hover:border-[#0d766e] hover:bg-white transition-all group"
                  >
                    <div>
                      <span className="text-2xl font-black text-[#0d766e] group-hover:scale-105 transition-transform block">
                        {step.step}
                      </span>
                      <h4 className="text-xs font-bold text-navy-950 font-heading uppercase mt-1 mb-2 leading-tight">
                        {step.title}
                      </h4>
                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 7. WHY CHOOSE US? */}
            <div className="bg-white/95 backdrop-blur-sm border border-slate-200/90 rounded-2xl p-6 sm:p-9 shadow-sm">
              <div className="border-l-4 border-[#0d766e] pl-4 mb-6">
                <span className="text-[11px] font-black text-[#0d766e] uppercase tracking-wider block">
                  The VP Advantage
                </span>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-navy-950 font-heading uppercase tracking-tight">
                  Why Choose Us?
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  {
                    title: "One Corporate Platform",
                    desc: "Multiple professional services seamlessly unified under one roof.",
                  },
                  {
                    title: "Multidisciplinary Expertise",
                    desc: "Integrated legal, financial, taxation, HR, and technology acumen.",
                  },
                  {
                    title: "Result-Oriented Consultancy",
                    desc: "Practical execution focused on measurable client outcomes.",
                  },
                  {
                    title: "Regulatory & Statutory Focus",
                    desc: "Specialized adherence with central, state, and institutional bodies.",
                  },
                  {
                    title: "End-to-End Solutions",
                    desc: "Customized advisory for startups, MSMEs, and established enterprises.",
                  },
                  {
                    title: "Integrity & Confidentiality",
                    desc: "Uncompromising commitment to professionalism, trust, and transparency.",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-teal-300 hover:bg-white transition-all"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#0d766e] mb-2" />
                    <h4 className="text-sm font-bold text-navy-950 mb-1">{item.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Signature Diamond Accent Line */}
            <div className="w-full max-w-lg mx-auto my-6 sm:my-8 flex items-center gap-3">
              <div className="flex-1 h-[2px] bg-gradient-to-r from-transparent via-[#0d766e] to-[#d4af37]" />
              <div className="w-2.5 h-2.5 rotate-45 bg-[#d4af37] shadow-sm shrink-0" />
              <div className="flex-1 h-[2px] bg-gradient-to-r from-[#d4af37] via-[#0d766e] to-transparent" />
            </div>

            {/* 8. OUR COMMITMENT & CALL TO ACTION */}
            <div className="p-6 sm:p-9 bg-gradient-to-r from-[#0C1E2A] via-[#102A3C] to-[#0C1E2A] text-white rounded-2xl border border-slate-700/80 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#EAB308]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#2DD4BF]/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-5">
                <div className="border-l-4 border-[#2DD4BF] pl-4">
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white font-heading uppercase">
                    Our Commitment
                  </h2>
                </div>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  At <strong>VINODA PRABHAKAR INFO SOLUTIONS PRIVATE LIMITED</strong>, we believe that professional services should go beyond advice. They should create value, solve challenges, simplify compliance and support sustainable growth. We believe every project is an opportunity to create value, build trust and deliver meaningful results.
                </p>

                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <Link
                    href="/contact-us"
                    className="w-full sm:w-auto text-center inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0C1E2A] text-xs sm:text-sm font-black uppercase tracking-wider px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5"
                  >
                    <span>Connect With Our Leadership</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/services"
                    className="w-full sm:w-auto text-center inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#2DD4BF] hover:text-white px-5 py-3 border border-white/20 rounded-lg hover:border-white transition-all"
                  >
                    <span>Explore All Services</span>
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </Container>
      </section>
    </div>
  );
}
