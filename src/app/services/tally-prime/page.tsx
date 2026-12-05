import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ReceiptText,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Server,
  Cloud,
  Smartphone,
  HardDrive,
  Headphones,
  Settings,
  GraduationCap,
  Calculator,
  Building2,
  Truck,
  Layers,
  Barcode,
  Home,
  Coins,
  Puzzle,
  Building,
  Factory,
  ShoppingBag,
  Store,
  Stethoscope,
  School,
  Briefcase,
  Rocket,
  Sparkles,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { Container } from "@/components/common/Container";
import { COMPANY_INFO, getWhatsAppUrl } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Tally Prime Services & Solutions | Official Partner",
  description:
    "Authorized Tally Prime Partner in Bengaluru providing software sales, implementation, cloud hosting, custom TDL modules, GST configuration, and AMC technical support.",
  keywords: [
    "Authorized Tally Prime Partner Bengaluru",
    "Tally Prime Sales and Licensing",
    "Tally Prime on Cloud Hosting",
    "Tally TDL Customization Bengaluru",
    "Tally Prime AMC Support",
    "Tally Prime Server Implementation",
    "Tally TSS Renewal",
    "Tally GST e-Invoicing e-Way Bill",
    "Tally Prime Horamavu Kalyan Nagar",
  ],
  alternates: { canonical: "/services/tally-prime" },
};

// 18 Core Tally Prime Services
const TALLY_SERVICES = [
  {
    number: "01",
    title: "Tally Prime Software Sales & Licensing",
    desc: "Single-user (Silver) and multi-user (Gold) license sales, renewals, and enterprise version upgrades.",
    icon: <ReceiptText className="w-5 h-5 text-[#0d766e]" />,
  },
  {
    number: "02",
    title: "Tally Prime Installation & Implementation",
    desc: "Turnkey multi-system setup, chart-of-accounts structuring, company creation, and security permissions.",
    icon: <Settings className="w-5 h-5 text-[#0d766e]" />,
  },
  {
    number: "03",
    title: "Tally Prime Training & Professional Education",
    desc: "Hands-on staff coaching and professional corporate education for accountants, managers, and business owners.",
    icon: <GraduationCap className="w-5 h-5 text-[#0d766e]" />,
  },
  {
    number: "04",
    title: "GST Configuration & Statutory Implementation",
    desc: "e-Invoicing, e-Way bills, HSN/SAC setup, GSTR-1, GSTR-3B, and GSTR-9 automated return reconciliations.",
    icon: <Calculator className="w-5 h-5 text-[#0d766e]" />,
  },
  {
    number: "05",
    title: "Data Migration & Financial Data Management",
    desc: "Smooth migration from legacy ERPs, spreadsheets, or older Tally 7.2/9/ERP 9 with complete audit integrity.",
    icon: <Layers className="w-5 h-5 text-[#0d766e]" />,
  },
  {
    number: "06",
    title: "Inventory & Advanced Stock Management Setup",
    desc: "Multi-location godowns, batch tracking, expiry date monitoring, reorder levels, and Bill of Materials (BOM).",
    icon: <Barcode className="w-5 h-5 text-[#0d766e]" />,
  },
  {
    number: "07",
    title: "Payroll Configuration & Statutory Management",
    desc: "Automated salary processing, attendance tracking, pay slips, PF, ESIC, and Professional Tax compliance.",
    icon: <Users className="w-5 h-5 text-[#0d766e]" />,
  },
  {
    number: "08",
    title: "Multi-Company & Branch Accounting Solutions",
    desc: "Centralized chart of accounts, inter-branch stock transfers, and automated consolidated balance sheets.",
    icon: <Building2 className="w-5 h-5 text-[#0d766e]" />,
  },
  {
    number: "09",
    title: "Tally Customisation & Business Support (TDL)",
    desc: "Bespoke invoice layouts, specialized voucher formats, approval hierarchies, and custom operational fields.",
    icon: <Puzzle className="w-5 h-5 text-[#0d766e]" />,
  },
  {
    number: "10",
    title: "Annual Maintenance Contracts (AMC) & Technical Support",
    desc: "Continuous software maintenance, year-end closings, data optimization, and guaranteed priority SLA response.",
    icon: <ShieldCheck className="w-5 h-5 text-[#0d766e]" />,
  },
  {
    number: "11",
    title: "Onsite and Remote Support",
    desc: "Rapid remote desktop troubleshooting via AnyDesk/TeamViewer and scheduled on-premise engineer visits.",
    icon: <Headphones className="w-5 h-5 text-[#0d766e]" />,
  },
  {
    number: "12",
    title: "IT & Accounting Consulting",
    desc: "Process re-engineering to harmonize accounting, billing approvals, and inventory audits across departments.",
    icon: <Briefcase className="w-5 h-5 text-[#0d766e]" />,
  },
  {
    number: "13",
    title: "Tally Prime Server",
    desc: "High-concurrency enterprise architecture for 10+ concurrent users with zero response lag and data integrity.",
    icon: <Server className="w-5 h-5 text-[#0d766e]" />,
  },
  {
    number: "14",
    title: "Tally Prime Subscription Services (TSS Renewals)",
    desc: "Official Tally Software Services subscriptions for statutory updates, remote access, and banking integrations.",
    icon: <Coins className="w-5 h-5 text-[#0d766e]" />,
  },
  {
    number: "15",
    title: "Tally on Mobile",
    desc: "Secure mobile dashboards allowing business owners to review sales, outstandings, and ledgers in real time.",
    icon: <Smartphone className="w-5 h-5 text-[#0d766e]" />,
  },
  {
    number: "16",
    title: "Tally Virtual User (TVU) Setup",
    desc: "Authorized multi-location cloud access for remote accountants, warehouse coordinators, and branch managers.",
    icon: <Users className="w-5 h-5 text-[#0d766e]" />,
  },
  {
    number: "17",
    title: "Tally Drive Auto-Backup & Data Protection",
    desc: "Automated, encrypted daily backups to secure local storage and private cloud drives with point-in-time recovery.",
    icon: <HardDrive className="w-5 h-5 text-[#0d766e]" />,
  },
  {
    number: "18",
    title: "Tally on Cloud",
    desc: "24/7 access from any operating system or browser via managed AWS/Azure high-performance cloud servers.",
    icon: <Cloud className="w-5 h-5 text-[#0d766e]" />,
  },
];

// 11 Sales, Distribution & Specialized Modules
const SPECIALIZED_MODULES = [
  {
    title: "Logistics Management",
    desc: "LR generation, vehicle trip tracking, freight billing, transshipment records, and fleet expense ledgers.",
    icon: <Truck className="w-5 h-5" />,
  },
  {
    title: "Multi-Branch Trading",
    desc: "Inter-branch stock transfer notes, centralized pricing catalogs, and automated inter-company billing.",
    icon: <Building2 className="w-5 h-5" />,
  },
  {
    title: "Manufacturing Solutions",
    desc: "Multi-level Bill of Materials (BOM), raw material consumption journals, scrap tracking, and job-work processing.",
    icon: <Factory className="w-5 h-5" />,
  },
  {
    title: "Warehouse & Storage Management",
    desc: "Bin location allocation, rack identification, picking lists, delivery notes, and physical stock verification.",
    icon: <Layers className="w-5 h-5" />,
  },
  {
    title: "Barcode Printing & Scanning",
    desc: "Direct thermal label printing, customized 1D/2D barcode generation, and rapid scanner check-out at POS.",
    icon: <Barcode className="w-5 h-5" />,
  },
  {
    title: "Industry-Specific Solutions",
    desc: "Customized accounting workflows tailored for textile mills, pharma distribution, and auto-part dealerships.",
    icon: <Settings className="w-5 h-5" />,
  },
  {
    title: "Vehicle Service & Garage Management",
    desc: "Job card generation, mechanic labor tracking, spare parts billing, and customer service reminder logs.",
    icon: <Truck className="w-5 h-5" />,
  },
  {
    title: "PG & Service Apartment Management",
    desc: "Tenant room allocation, automated monthly rent invoicing, utility bill splits, and security deposit ledgers.",
    icon: <Home className="w-5 h-5" />,
  },
  {
    title: "Rental & Fixed Asset Management",
    desc: "Asset tagging, automated depreciation calculation (Companies Act & Income Tax), and leased equipment billing.",
    icon: <Coins className="w-5 h-5" />,
  },
  {
    title: "Chit Fund Management",
    desc: "Auction bid recordings, dividend calculations, monthly subscriber ledger statements, and prize money payouts.",
    icon: <Calculator className="w-5 h-5" />,
  },
  {
    title: "Custom Add-On Modules (TDL)",
    desc: "Bespoke database extensions, specialized invoice formats, digital signature integration, and WhatsApp dispatch.",
    icon: <Puzzle className="w-5 h-5" />,
  },
];

// Industries Served
const INDUSTRIES_SERVED = [
  { name: "Construction and Infrastructure Companies", icon: <Building className="w-5 h-5 text-[#0d766e]" /> },
  { name: "Manufacturing and Industrial Businesses", icon: <Factory className="w-5 h-5 text-[#0d766e]" /> },
  { name: "Traders and Distributors", icon: <Truck className="w-5 h-5 text-[#0d766e]" /> },
  { name: "Retail and Wholesale Businesses", icon: <Store className="w-5 h-5 text-[#0d766e]" /> },
  { name: "Hospitals and Healthcare Organisations", icon: <Stethoscope className="w-5 h-5 text-[#0d766e]" /> },
  { name: "Educational Institutions", icon: <School className="w-5 h-5 text-[#0d766e]" /> },
  { name: "Service Providers and Professional Firms", icon: <Briefcase className="w-5 h-5 text-[#0d766e]" /> },
  { name: "Startups, MSMEs and Corporate Organisations", icon: <Rocket className="w-5 h-5 text-[#0d766e]" /> },
];

// Why Choose VP Info Solutions?
const WHY_CHOOSE_US = [
  {
    title: "Official Tally Prime Partnership",
    desc: "Direct authorized partnership ensuring authentic licensing, genuine updates, and verified technical expertise.",
  },
  {
    title: "Professional Implementation Support",
    desc: "Turnkey configuration, company chart-of-accounts setup, and migration handled by certified specialists.",
  },
  {
    title: "GST and Taxation Expertise",
    desc: "Deep statutory knowledge ensuring full compliance with e-Invoicing, e-Way bills, and GST reconciliations.",
  },
  {
    title: "Practical Training for Teams",
    desc: "Hands-on instruction for accountants, department heads, and business owners to maximize software value.",
  },
  {
    title: "Business-Specific Custom Solutions",
    desc: "Specialized TDL add-ons and vertical workflows engineered to fit your distinct operational processes.",
  },
  {
    title: "Ongoing Technical Support & AMC",
    desc: "Dedicated helpdesk, fast remote troubleshooting, on-premise visits, and yearly maintenance contracts.",
  },
];

export default function TallyPrimePage() {
  return (
    <div className="w-full">
      {/* Signature Corporate Hero Banner with Dedicated Tally Prime Photo */}
      <section className="relative w-full overflow-hidden bg-[#f4f9f9] border-b border-slate-200 md:min-h-[450px] lg:min-h-[490px] xl:min-h-[510px] flex flex-col md:flex-row md:items-center pb-7 md:py-10">
        {/* Mobile Full-Fit 16:9 Tally Banner */}
        <div className="md:hidden relative w-full aspect-video overflow-hidden shrink-0">
          <img
            src="/tally-services-hero.jpg"
            alt="Authorized Tally Prime Partner - Services & Solutions"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#f4f9f9] via-[#f4f9f9]/60 to-transparent pointer-events-none" />
        </div>

        {/* Desktop Full-Height 16:9 Tally Photo Pinned Right */}
        <div className="hidden md:block absolute inset-y-0 right-0 h-full aspect-video pointer-events-none select-none">
          <img
            src="/tally-services-hero.jpg"
            alt="Authorized Tally Prime Partner - Services & Solutions"
            className="w-full h-full object-cover object-center"
          />
          {/* Feather the left edge seamlessly into the hero canvas */}
          <div className="absolute inset-y-0 left-0 w-36 lg:w-48 bg-gradient-to-r from-[#f4f9f9] via-[#f4f9f9]/75 to-transparent" />
        </div>

        {/* Desktop contrast wash behind the left text column */}
        <div className="hidden md:block absolute inset-y-0 left-0 w-[52%] lg:w-[46%] xl:w-[44%] bg-gradient-to-r from-[#f4f9f9] via-[#f4f9f9]/95 to-transparent pointer-events-none" />

        <Container className="relative z-10 w-full pt-3 md:pt-0">
          <div className="w-full md:max-w-[48%] lg:max-w-[46%] xl:max-w-[44%] space-y-2.5 sm:space-y-3">
            {/* Breadcrumb Navigation - Clean Natural Typography */}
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
                <li className="text-[#0d766e] font-extrabold">Tally Prime Services</li>
              </ol>
            </nav>

            {/* Badge */}
            <div className="hero-animate-badge">
              <div className="inline-flex items-center gap-1 sm:gap-2 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/95 text-[#0d766e] text-[8px] xs:text-[9.5px] sm:text-xs font-black uppercase tracking-tight xs:tracking-normal sm:tracking-wider border border-[#0d766e]/30 shadow-xs backdrop-blur-sm whitespace-nowrap">
                <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#0d766e] shrink-0" />
                <span>Authorized Tally Prime Partner • 28+ Years Leadership</span>
              </div>
            </div>

            {/* Headline - Clean pure typography without any glow or drop shadow */}
            <h1 className="hero-animate-title font-heading text-2xl xs:text-3xl sm:text-4xl md:text-[38px] lg:text-[44px] font-black tracking-tight uppercase leading-[1.12]">
              <span className="text-navy-950 block">TALLY PRIME</span>
              <span className="text-[#0d766e] block mt-0.5">
                SERVICES &amp; SOLUTIONS
              </span>
            </h1>

            {/* Subtitle - Clean typography without highlight */}
            <div className="hero-animate-subtitle">
              <p className="text-xs sm:text-sm font-bold text-teal-950 tracking-wide flex items-center gap-1.5">
                <span className="inline-block w-2 h-2 rounded-full bg-[#0d766e] shrink-0" />
                <span>Official Partner • Sales, Cloud Architecture, TDL &amp; AMC Support</span>
              </p>
            </div>

            {/* Overview Description - Clean typography without highlight */}
            <p className="hero-animate-desc text-slate-800 text-xs sm:text-[13.5px] md:text-[14.5px] leading-relaxed font-medium">
              Comprehensive accounting software solutions, AWS/cloud hosting, custom TDL modules, GST compliance, and technical AMC support delivered by certified engineers.
            </p>

            {/* Action Buttons: Two separate buttons fitted side-by-side on one single line in mobile view */}
            <div className="hero-animate-buttons flex flex-row items-center gap-1.5 sm:gap-2.5 pt-0.5 flex-nowrap">
              <a
                href={getWhatsAppUrl("Hello, I would like to request an official Tally Prime demo and consultation for my business from VP Info Solutions.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 sm:gap-1.5 bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0C1E2A] text-[10px] xs:text-[10.5px] sm:text-xs font-black uppercase tracking-tight xs:tracking-normal sm:tracking-wider px-2.5 xs:px-3.5 sm:px-5 py-1.5 sm:py-2.5 rounded-md sm:rounded-lg shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <span className="sm:hidden">Request Demo</span>
                <span className="hidden sm:inline">Request Tally Demo / Quote</span>
                <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </a>
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="inline-flex items-center justify-center bg-white/95 hover:bg-white text-navy-950 text-[10px] xs:text-[10.5px] sm:text-xs font-bold uppercase tracking-tight xs:tracking-normal sm:tracking-wider px-2.5 xs:px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-md sm:rounded-lg border border-slate-300 shadow-xs transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <span>Call Specialist</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Corporate Overview Banner with Official Tally Prime Partner Desk Photo - Matching Home & Contact Us Backdrop */}
      <section className="relative py-12 sm:py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] border-b border-slate-200 overflow-hidden">
        {/* Subtle ambient radiant glow matching the teal & gold theme used in Home and Contact Us */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content (7 columns) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200/90 text-[#0d766e] text-xs font-black uppercase tracking-wider shadow-xs">
                <ShieldCheck className="w-4 h-4 text-[#0d766e]" />
                <span>Authorized Tally Prime Partner</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy-950 font-heading tracking-tight leading-tight">
                Enterprise Tally Solutions <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0d766e] via-[#0a3258] to-[#124b80]">
                  Accounting, Taxation &amp; ERP
                </span>
              </h2>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
                <strong className="text-navy-950 font-bold">VINODA PRABHAKAR INFO SOLUTIONS PRIVATE LIMITED</strong> is an official Tally Prime Partner, providing comprehensive accounting software solutions to businesses, entrepreneurs, professionals, startups, and corporate organisations.
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                We help businesses simplify accounting, taxation, inventory management, multi-location trading, GST compliance, and financial reporting through end-to-end Tally Prime implementations, custom TDL modules, and dedicated annual maintenance support.
              </p>

              {/* 4 Feature Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/95 backdrop-blur-sm border border-slate-200/90 shadow-xs hover:border-[#0d766e] transition-all">
                  <CheckCircle2 className="w-4 h-4 text-[#0d766e] shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-navy-950">Official Tally Sales &amp; Licensing</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/95 backdrop-blur-sm border border-slate-200/90 shadow-xs hover:border-[#0d766e] transition-all">
                  <CheckCircle2 className="w-4 h-4 text-[#0d766e] shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-navy-950">28+ Years Industry Excellence</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/95 backdrop-blur-sm border border-slate-200/90 shadow-xs hover:border-[#0d766e] transition-all">
                  <CheckCircle2 className="w-4 h-4 text-[#0d766e] shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-navy-950">Certified Onsite &amp; Remote AMC</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/95 backdrop-blur-sm border border-slate-200/90 shadow-xs hover:border-[#0d766e] transition-all">
                  <CheckCircle2 className="w-4 h-4 text-[#0d766e] shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-navy-950">Tally on Cloud &amp; Mobile Setup</span>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0a3258] hover:bg-[#0d766e] text-white font-bold text-sm font-heading transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                >
                  <span>Speak with Tally Specialist</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-300 hover:border-[#0d766e] text-navy-950 font-bold text-sm font-heading transition-all shadow-xs hover:bg-slate-50"
                >
                  <Headphones className="w-4 h-4 text-[#0d766e]" />
                  <span>Call {COMPANY_INFO.phone}</span>
                </a>
              </div>
            </div>

            {/* Right Photo Column (5 columns) */}
            <div className="lg:col-span-5">
              <div className="relative group">
                {/* Decorative glow */}
                <div className="absolute -inset-2 bg-gradient-to-tr from-[#0a3258]/25 via-[#0d766e]/20 to-[#EAB308]/30 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-500" />

                {/* Executive Card */}
                <div className="relative rounded-2xl overflow-hidden border-2 border-slate-200 bg-white shadow-2xl transition-all duration-300 group-hover:border-[#EAB308]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                    <Image
                      src="/tally-partner.jpg"
                      alt="Vinoda Prabhakar Info Solutions Private Limited - Authorized Tally Prime Partner Executive Desk"
                      fill
                      className="object-cover object-center group-hover:scale-102 transition-transform duration-500"
                      priority
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 500px"
                    />

                    {/* Floating Partner Badge */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0a3258]/95 backdrop-blur-md border border-[#EAB308] text-[#FDE047] text-xs font-black shadow-lg">
                      <Sparkles className="w-3.5 h-3.5 text-[#EAB308]" />
                      <span>Official Tally Prime Partner</span>
                    </div>
                  </div>

                  {/* Caption Strip */}
                  <div className="p-4 bg-gradient-to-r from-[#0a3258] via-[#0d3b66] to-[#0a3258] text-white flex items-center justify-between border-t border-blue-900/60">
                    <div>
                      <p className="font-heading font-black text-xs sm:text-sm tracking-tight text-white uppercase">
                        Vinoda Prabhakar Info Solutions
                      </p>
                      <p className="text-[11px] text-[#5EEAD4] font-medium">
                        Authorized Tally Prime Partner • Executive Desk
                      </p>
                    </div>
                    <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#EAB308] text-[#0a2745] font-black text-[11px] font-heading shrink-0 shadow-xs">
                      <span>VERIFIED</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 1: Our 18 Tally Services Grid - Matching Signature Backdrop */}
      <section className="relative py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] border-b border-slate-200 overflow-hidden">
        {/* Subtle ambient radiant glow matching the teal & gold theme */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-white border border-slate-300 text-[#0d766e] text-xs font-black uppercase tracking-wider shadow-xs">
              <span>Comprehensive Portfolio</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy-950 font-heading uppercase tracking-tight">
              Our 18 Tally Services
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Complete software licensing, implementation, cloud access, staff education, and ongoing technical maintenance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TALLY_SERVICES.map((service) => (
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

                  <h3 className="text-base font-bold text-navy-950 mb-2 font-heading group-hover:text-[#0d766e] transition-colors leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {service.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-extrabold text-[#0d766e] uppercase tracking-wider">
                    Full Support Included
                  </span>
                  <a
                    href={getWhatsAppUrl(`Hello, I would like to enquire about Tally Service #${service.number}: ${service.title} - ${service.desc} at VP Info Solutions.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-slate-500 hover:text-navy-950 inline-flex items-center gap-1 transition"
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

      {/* Section 2: Sales, Distribution & Specialized Vertical Modules */}
      <section className="py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/40 to-[#f8fafc] border-b border-slate-200">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-[#0d766e] text-xs font-black uppercase tracking-wider">
              <span>Enterprise Customization</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy-950 font-heading uppercase tracking-tight">
              Sales, Distribution &amp; Specialized Vertical Modules
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Engineered add-on capabilities and vertical solutions designed for specific industry and commercial operational requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SPECIALIZED_MODULES.map((mod, idx) => (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-200/90 rounded-2xl p-5 hover:bg-white hover:border-[#0d766e] hover:shadow-md transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-2.5">
                    <div className="p-2 rounded-lg bg-white border border-slate-200 text-[#0d766e] group-hover:bg-teal-50 shrink-0">
                      {mod.icon}
                    </div>
                    <h3 className="text-sm font-bold text-navy-950 font-heading group-hover:text-[#0d766e] transition-colors leading-snug">
                      {mod.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed pl-1">
                    {mod.desc}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-200/80 flex items-center justify-between">
                  <span className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider">
                    Add-on Module
                  </span>
                  <a
                    href={getWhatsAppUrl(`Hello, I would like to enquire about Tally Add-on Module: ${mod.title} (${mod.desc}) at VP Info Solutions.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-slate-500 hover:text-navy-950 inline-flex items-center gap-1 transition"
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

      {/* Section 3: Industries We Serve - Matching Signature Backdrop */}
      <section className="relative py-14 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] border-b border-slate-200 overflow-hidden">
        {/* Subtle ambient radiant glow matching the teal & gold theme */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8 space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-black text-navy-950 font-heading uppercase tracking-tight">
                Industries We Serve
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm">
                Empowering businesses across diverse commercial sectors with tailored Tally Prime deployments.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {INDUSTRIES_SERVED.map((ind, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-3.5 bg-white rounded-xl border border-slate-200 shadow-xs hover:border-[#0d766e] transition"
                >
                  <div className="p-2 rounded-lg bg-teal-50 shrink-0">
                    {ind.icon}
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-navy-950">
                    {ind.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Section 4: Why Choose VP Info Solutions? - Matching Signature Backdrop */}
      <section className="relative py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] border-b border-slate-200 overflow-hidden">
        {/* Subtle ambient radiant glow matching the teal & gold theme */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-[#0d766e] text-xs font-black uppercase tracking-wider">
                <span>The VP Advantage</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy-950 font-heading uppercase tracking-tight">
                Why Choose VP Info Solutions?
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm">
                Backed by 28+ years of corporate leadership, multi-disciplinary expertise, and dedicated certified engineers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {WHY_CHOOSE_US.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-white/95 backdrop-blur-sm border border-slate-200/90 shadow-xs flex items-start gap-3.5 hover:border-[#0d766e] hover:shadow-md transition"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#0d766e] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-navy-950 mb-1">{item.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Final Action / Consultation Strip */}
      <section className="py-12 bg-slate-50">
        <Container>
          <div className="max-w-4xl mx-auto rounded-2xl bg-gradient-to-r from-[#0a3258] via-[#124b80] to-[#0a3258] p-6 sm:p-8 text-white shadow-2xl border border-blue-400/40 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-[#5EEAD4] text-[10.5px] font-extrabold uppercase tracking-wider">
                <span>Official Tally Prime Partner</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-heading text-white">
                Ready to Simplify Accounting with Tally Prime?
              </h3>
              <p className="text-slate-200 text-xs sm:text-sm max-w-xl leading-relaxed">
                Schedule a consultation with our software specialists for new licenses, custom TDL modules, or Tally on Cloud migration.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
              <a
                href={getWhatsAppUrl("Hello, I would like to request an official Tally Prime Demo and Quotation for my business from VP Info Solutions.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto text-center bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0a2745] text-xs font-black uppercase tracking-wider px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5"
              >
                REQUEST TALLY DEMO / QUOTE
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
