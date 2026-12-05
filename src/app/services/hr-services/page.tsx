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
  Briefcase,
  UserCheck,
  Building2,
  Wallet,
  ClipboardList,
  SearchCheck,
  Award,
} from "lucide-react";
import { Container } from "@/components/common/Container";
import { COMPANY_INFO, getWhatsAppUrl } from "@/lib/constants";

export const metadata: Metadata = {
  title: "HR, Recruitment & Staffing Solutions",
  description:
    "Comprehensive HR, Permanent Recruitment, Contract Staffing, Manpower Supply, Payroll Management, HR Consulting, and RPO solutions by VP Info Solutions Private Limited.",
  keywords: [
    "HR and Staffing Services Bengaluru",
    "Permanent Recruitment and Executive Hiring",
    "Contract Staffing and Manpower Supply",
    "Payroll Management Services Bengaluru",
    "HR Consulting and RPO Services",
    "Talent Acquisition Bengaluru",
  ],
  alternates: { canonical: "/services/hr-services" },
};

const HR_SERVICE_DIVISIONS = [
  {
    number: "01",
    title: "1. Permanent Recruitment",
    desc: "We help organisations identify, attract and recruit qualified professionals for permanent positions across different industries and functional areas.",
    icon: <UserCheck className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "Executive and Senior-Level Recruitment",
      "IT and Non-IT Recruitment",
      "Finance and Accounting Professionals",
      "Sales and Marketing Recruitment",
      "HR and Administration Recruitment",
      "Technical and Engineering Recruitment",
      "Fresher and Experienced Hiring",
    ],
  },
  {
    number: "02",
    title: "2. Contract Staffing",
    desc: "We provide flexible contract staffing solutions to help businesses meet short-term and long-term workforce requirements.",
    icon: <Briefcase className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "Temporary Staffing",
      "Contract-Based Employee Deployment",
      "Project-Based Staffing",
      "Skilled and Unskilled Manpower",
      "Technical and Non-Technical Staffing",
      "Workforce Management Support",
    ],
  },
  {
    number: "03",
    title: "3. Manpower Supply",
    desc: "We support organisations with suitable manpower based on their operational and business requirements.",
    icon: <Users className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "Industrial Manpower",
      "Office and Administrative Staff",
      "Manufacturing Workforce",
      "Construction Manpower",
      "Warehouse and Logistics Staff",
      "Skilled and Semi-Skilled Employees",
    ],
  },
  {
    number: "04",
    title: "4. Payroll Management Services",
    desc: "We assist businesses in managing employee payroll operations accurately and efficiently.",
    icon: <Wallet className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "Monthly Salary Processing",
      "Payroll Administration",
      "Salary Structure Management",
      "Employee Attendance and Leave Records",
      "Statutory Payroll Compliance Support",
      "Payslip Preparation",
      "Employee Salary Reports",
      "Payroll Documentation",
    ],
  },
  {
    number: "05",
    title: "5. HR Consulting & Management",
    desc: "Our HR consulting services help organisations establish effective HR systems, policies and employee management practices.",
    icon: <ClipboardList className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "HR Policy Development",
      "Employee Handbook Preparation",
      "HR Documentation",
      "Employee Onboarding and Exit Management",
      "Performance Management Systems",
      "Employee Engagement Support",
      "HR Process Development",
      "HR Compliance Advisory",
    ],
  },
  {
    number: "06",
    title: "6. Recruitment Process Outsourcing (RPO)",
    desc: "We provide recruitment process support to organisations looking to outsource part or all of their hiring activities.",
    icon: <SearchCheck className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "Job Requirement Analysis",
      "Candidate Sourcing",
      "Resume Screening",
      "Interview Coordination",
      "Candidate Shortlisting",
      "Recruitment Pipeline Management",
      "Joining and Onboarding Coordination",
    ],
  },
];

const INDUSTRIES_SERVED = [
  "Information Technology (IT)",
  "Manufacturing and Engineering",
  "Construction and Infrastructure",
  "Healthcare and Hospitals",
  "Banking and Financial Services",
  "Retail and E-Commerce",
  "Logistics and Warehousing",
  "Startups and Corporate Organisations",
];

const WHY_CHOOSE_HR = [
  "Industry-focused recruitment solutions",
  "Qualified and experienced recruitment team",
  "Efficient candidate sourcing and screening",
  "Flexible staffing models",
  "Timely recruitment support",
  "Transparent and professional service delivery",
  "Dedicated client coordination",
  "Customised HR solutions based on business requirements",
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
            alt="VP Info Solutions HR, Recruitment & Staffing Team"
            className="w-full h-full object-cover object-[center_42%]"
          />
          <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#f4f9f9] via-[#f4f9f9]/60 to-transparent pointer-events-none" />
        </div>

        {/* Desktop Wider Chamber Photo Pinned Right */}
        <div className="hidden md:block absolute inset-y-0 right-0 w-[64%] lg:w-[62%] xl:w-[60%] pointer-events-none select-none">
          <img
            src="/hr-hero.jpg"
            alt="VP Info Solutions HR, Recruitment & Staffing Team"
            className="w-full h-full object-cover object-[center_44%]"
          />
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
                HR, RECRUITMENT &amp;
              </span>
              <span className="text-[#0d766e] block mt-0.5 drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
                STAFFING SOLUTIONS
              </span>
            </h1>

            {/* Subtitle */}
            <div className="hero-animate-subtitle">
              <p className="text-xs sm:text-sm font-extrabold text-teal-950 tracking-wide flex items-center gap-1.5 drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)]">
                <span className="inline-block w-2 h-2 rounded-full bg-[#0d766e] shrink-0" />
                <span>Connecting the Right Talent with the Right Opportunities</span>
              </p>
            </div>

            {/* Overview Description */}
            <p className="hero-animate-desc text-slate-900 text-xs sm:text-[13.5px] md:text-[14.5px] leading-relaxed font-semibold drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)]">
              Comprehensive Permanent Recruitment, Contract Staffing, Manpower Supply, Payroll Management, HR Consulting, and RPO solutions for startups, SMEs, and corporates.
            </p>

            {/* Action Buttons: Two separate buttons side-by-side on a single line in mobile view */}
            <div className="hero-animate-buttons flex flex-row items-center gap-2 sm:gap-3 pt-0.5 flex-nowrap">
              <a
                href={getWhatsAppUrl("Hello, I would like to enquire about HR, Recruitment & Staffing Solutions at VP Info Solutions.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 sm:gap-2 bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0C1E2A] text-[10px] xs:text-[10.5px] sm:text-[13px] font-black uppercase tracking-tight xs:tracking-normal sm:tracking-wider px-3 xs:px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-md sm:rounded-lg shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <span className="sm:hidden">Book Consultation</span>
                <span className="hidden sm:inline">Contact HR &amp; Recruitment</span>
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

      {/* SECTION 1: CONNECTING THE RIGHT TALENT INTRO & 6 HR SERVICE DIVISIONS */}
      <section className="relative py-14 sm:py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] border-b border-slate-200 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10 w-full space-y-12">
          {/* Intro Card */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[#0d766e] text-xs font-black uppercase tracking-wider">
              <Users className="w-3.5 h-3.5 text-[#0d766e]" />
              <span>Connecting the Right Talent with the Right Opportunities</span>
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              At <strong className="text-navy-950">VP Info Solutions Private Limited</strong>, we provide comprehensive Human Resource, Recruitment and Staffing solutions designed to help businesses build strong, skilled and productive workforces.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              We partner with startups, small and medium enterprises, manufacturing companies, IT organisations, hospitals, construction companies and corporate businesses to understand their workforce requirements and deliver reliable talent acquisition and HR management solutions.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Our approach focuses on identifying the right candidates, streamlining recruitment processes, reducing hiring challenges and supporting organisations in managing their human resources efficiently.
            </p>
          </div>

          {/* 6 HR & Recruitment Services Grid */}
          <div>
            <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-300 text-[#0d766e] text-xs font-black uppercase tracking-wider shadow-xs">
                <Briefcase className="w-3.5 h-3.5 text-[#0d766e]" />
                <span>6 Specialized Divisions</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy-950 font-heading uppercase tracking-tight">
                Our HR &amp; Recruitment Services
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {HR_SERVICE_DIVISIONS.map((service) => (
                <div
                  key={service.number}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition-all hover:border-[#0d766e] group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        {service.icon}
                      </div>
                      <span className="text-xs font-black text-slate-400 group-hover:text-[#0d766e] font-heading">
                        #{service.number}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-black text-navy-950 mb-2 font-heading group-hover:text-[#0d766e] transition-colors leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {service.desc}
                    </p>

                    <div className="space-y-2 pt-3 border-t border-slate-100">
                      {service.points.map((pt, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#0d766e] shrink-0 mt-0.5" />
                          <span className="text-xs text-slate-700 font-medium leading-snug">
                            {pt}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] font-extrabold text-[#0d766e] uppercase tracking-wider">
                      Dedicated HR Support
                    </span>
                    <a
                      href={getWhatsAppUrl(`Hello, I would like to enquire about ${service.title} at VP Info Solutions.`)}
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
          </div>
        </Container>
      </section>

      {/* SECTION 2: INDUSTRIES WE SERVE & WHY CHOOSE VP INFO SOLUTIONS */}
      <section className="relative py-14 sm:py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] border-b border-slate-200 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Industries We Serve */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs hover:border-[#0d766e] transition-all">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-[#0d766e]" />
                </div>
                <span className="text-xs font-black text-[#0d766e] uppercase tracking-wider">
                  Industry Coverage
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-navy-950 font-heading uppercase tracking-tight mb-1">
                Industries We Serve
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mb-4">
                We provide recruitment and staffing solutions across multiple business sectors:
              </p>
              <div className="space-y-2.5">
                {INDUSTRIES_SERVED.map((industry, idx) => (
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

            {/* Why Choose VP Info Solutions */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs hover:border-[#0d766e] transition-all">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center">
                  <Award className="w-4 h-4 text-[#0d766e]" />
                </div>
                <span className="text-xs font-black text-[#0d766e] uppercase tracking-wider">
                  Client Advantage
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-navy-950 font-heading uppercase tracking-tight mb-4">
                Why Choose VP Info Solutions?
              </h2>
              <div className="space-y-2.5">
                {WHY_CHOOSE_HR.map((pillar, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-50/80 border border-slate-200/80 hover:border-[#0d766e]/60 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0d766e] shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-navy-950">
                      {pillar}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 3: OUR COMMITMENT & LET'S BUILD YOUR WORKFORCE TOGETHER */}
      <section className="relative py-14 sm:py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] overflow-hidden">
        <Container className="relative z-10 w-full space-y-6">
          {/* Our Commitment */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-teal-600/30 shadow-sm space-y-3 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[#0d766e] text-xs font-black uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0d766e]" />
              <span>Our Commitment</span>
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium max-w-4xl mx-auto">
              We believe that people are the foundation of every successful organisation. Our mission is to connect businesses with the right talent while helping professionals discover meaningful career opportunities.
            </p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium max-w-4xl mx-auto">
              Through our integrated HR, recruitment and staffing services, we aim to become a trusted workforce solutions partner for businesses across India and international markets.
            </p>
          </div>

          {/* Let's Build Your Workforce Together CTA */}
          <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#0a2745] via-[#0d3b66] to-[#0a2745] text-white flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl border border-navy-900">
            <div className="space-y-2 text-center lg:text-left">
              <h3 className="text-xl sm:text-2xl font-black font-heading text-white uppercase tracking-tight">
                Let&apos;s Build Your Workforce Together
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 max-w-3xl leading-relaxed">
                Whether you are looking to hire employees, outsource recruitment, manage payroll or strengthen your HR operations, <strong>VP Info Solutions Private Limited</strong> is ready to support your business.
              </p>
              <div className="pt-1">
                <p className="text-xs sm:text-sm font-black text-white uppercase tracking-wider">
                  VP INFO SOLUTIONS PRIVATE LIMITED
                </p>
                <p className="text-xs font-extrabold text-[#EAB308] italic">
                  Right Talent. Right Opportunity. Stronger Businesses.
                </p>
                <p className="text-xs font-bold text-[#5EEAD4] mt-0.5">
                  Contact Our HR &amp; Recruitment Team Today.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href={getWhatsAppUrl("Hello, I would like to connect with the HR & Recruitment Team at VP Info Solutions.")}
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
        </Container>
      </section>
    </div>
  );
}
