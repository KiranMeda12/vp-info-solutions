"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  ArrowUpRight,
  ReceiptText,
  Calculator,
  Scale,
  Users,
  Megaphone,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Info,
} from "lucide-react";
import { CORE_VERTICALS, COMPANY_INFO, getWhatsAppUrl } from "@/lib/constants";
import { Container } from "@/components/common/Container";

// Enhanced services metadata matching the Pinterest reference card structure
interface ServiceSlideData {
  id: string;
  number: string;
  title: string;
  name: string;
  category: string;
  divisionLabel: string;
  tagline: string;
  image: string;
  metric1: { label: string; value: string };
  metric2: { label: string; value: string };
  metric3: { label: string; value: string };
  statusBadge: string;
  href: string;
  features: string[];
}

export const SLIDER_SERVICES: ServiceSlideData[] = [
  {
    id: "tally-prime",
    number: "01",
    title: "Tally Prime Services",
    name: "Tally Prime Services",
    category: "Software Licensing & Cloud Hosting",
    divisionLabel: "Corporate IT & Software Wing",
    tagline: "Licensing, custom TDL modules, secure AWS/cloud hosting, GST integration, data migration, and technical AMC support.",
    image: "/tally-services-hero.jpg",
    metric1: { label: "VERSION", value: "Prime 5.x" },
    metric2: { label: "HOSTING", value: "Cloud / AMC" },
    metric3: { label: "RATING", value: "4.9 ★" },
    statusBadge: "Authorized Partner",
    href: "/services/tally-prime",
    features: [
      "Tally Prime Software Sales & Licensing (Single & Multi-User)",
      "Tally Prime Installation & Turnkey Implementation",
      "Tally Prime Training & Professional Staff Education",
      "GST Configuration, e-Invoicing & Statutory Setup",
      "Data Migration & Financial Data Management",
      "Inventory & Advanced Stock Management Setup",
      "Payroll Configuration & Statutory Salary Management",
      "Multi-Company & Multi-Branch Accounting Solutions",
      "Tally Customisation & Business Support (TDL)",
      "Annual Maintenance Contracts (AMC) & Technical Support",
      "Onsite & Remote Desktop Instant Support",
      "IT & Accounting Workflow Consulting",
      "Tally Prime Server Enterprise Solutions",
      "Tally Prime Subscription Services (TSS Renewals)",
      "Tally on Mobile (Reports & Invoices On-The-Go)",
      "Tally Virtual User (TVU) Setup",
      "Tally Drive Auto-Backup & Data Protection",
      "Tally on Cloud Hosting (AWS / High-Speed)",
    ],
  },
  {
    id: "audit-accounting",
    number: "02",
    title: "Audit & Accounting",
    name: "Audit & Accounting",
    category: "Statutory Audits & Tax Compliance",
    divisionLabel: "Chartered Financial Wing",
    tagline: "Statutory audits, direct and indirect tax filing, bank reconciliation, financial statements, and monthly MIS reporting.",
    image: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80",
    metric1: { label: "LEGACY", value: "28+ Yrs" },
    metric2: { label: "ACCURACY", value: "100%" },
    metric3: { label: "FILINGS", value: "IT & GST" },
    statusBadge: "Statutory Trust",
    href: "/services/audit-accounting",
    features: [
      "Books of accounts maintenance & ledger reviews",
      "Audit and tax audit support (Income Tax & GST)",
      "Bank reconciliation & monthly MIS generation",
      "Accounts finalization, P&L & Balance Sheet prep",
    ],
  },
  {
    id: "vp-law-firm",
    number: "03",
    title: "VP Law Firm",
    name: "VP Law Firm",
    category: "High Court Litigation & Tribunals",
    divisionLabel: "Bengaluru Judicial Chamber",
    tagline: "High Court litigation, GST & Tax Tribunals, civil commercial disputes, property legal scrutiny, and senior corporate counsel.",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
    metric1: { label: "BENCH", value: "High Court" },
    metric2: { label: "TRIBUNAL", value: "GST / ITAT" },
    metric3: { label: "ADVOCATES", value: "25+ Yrs" },
    statusBadge: "Legal Protection",
    href: "/services/law-firm",
    features: [
      "High Court representation & writ petitions",
      "GST, ITAT & CESTAT appellate tribunals",
      "Civil suits, property title searches & registration",
      "Corporate documentation & NDA drafting",
    ],
  },
  {
    id: "hr-services",
    number: "04",
    title: "HR & Staffing Services",
    name: "HR & Staffing Services",
    category: "Global Payroll & Talent Solutions",
    divisionLabel: "International Workforce Wing",
    tagline: "Multi-country international accounts staffing, statutory payroll, ESI/PF compliance, and executive corporate recruitment programs.",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=80",
    metric1: { label: "PROJECTS", value: "Overseas" },
    metric2: { label: "PAYROLL", value: "Monthly" },
    metric3: { label: "STAFFING", value: "Executive" },
    statusBadge: "Global Workforce",
    href: "/services/hr-services",
    features: [
      "Overseas accounts & payroll talent staffing",
      "Corporate workforce recruitment & placement",
      "Statutory payroll execution, ESI, PF & PT",
      "Employee lifecycle & onboarding compliance",
    ],
  },
  {
    id: "media-house",
    number: "05",
    title: "Media House",
    name: "Media House",
    category: "Commercial Video, Podcasts & Jingles",
    divisionLabel: "Sakkat Suddi Media Studio",
    tagline: "Commercial ad creation, 4K digital documentaries, executive podcasts, TV channel broadcasting, print media, and FM radio jingles.",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80",
    metric1: { label: "QUALITY", value: "4K Video" },
    metric2: { label: "AUDIO", value: "FM Jingles" },
    metric3: { label: "CHANNEL", value: "Sakkat Suddi" },
    statusBadge: "Media Production",
    href: "/services/media-house",
    features: [
      "Advertisement creation & TV commercial shoots",
      "Digital documentaries & podcast production",
      "Corporate profile video creation",
      "TV channel, newspaper & FM radio jingles",
      "Branding & digital/social media promotion",
    ],
  },
];

export function ServicesCoverflowSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedScopeService, setSelectedScopeService] = useState<ServiceSlideData | null>(null);
  const totalSlides = SLIDER_SERVICES.length;

  // Touch and drag tracking
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 50) {
      handleNext();
    } else if (diff < -50) {
      handlePrev();
    }
  };

  const currentService = SLIDER_SERVICES[activeIndex];

  return (
    <section className="relative w-full py-10 sm:py-14 md:py-18 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] overflow-hidden select-none">
      {/* Subtle ambient radiant glow matching Home and Contact Us theme */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

      <Container className="relative z-10">
        {/* Section Header matching Home and Contact Us */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-teal-50 border border-teal-200/80 text-[#0d766e] text-xs font-extrabold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#0d766e]" />
            <span>Interactive 3D Service Showcase</span>
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-navy-950 font-heading uppercase tracking-tight">
            OUR CORE VERTICALS
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto">
            Swipe or click cards to explore our 5 specialized departmental divisions
          </p>
        </div>

        {/* 3D Coverflow Stage */}
        <div
          className="relative w-full h-[520px] xs:h-[540px] sm:h-[570px] md:h-[600px] flex items-center justify-center overflow-visible"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {SLIDER_SERVICES.map((service, index) => {
            // Compute circular offset relative to activeIndex (-2, -1, 0, 1, 2)
            let offset = index - activeIndex;
            if (offset > totalSlides / 2) offset -= totalSlides;
            if (offset < -totalSlides / 2) offset += totalSlides;

            const isActive = offset === 0;
            const isLeftNeighbor = offset === -1;
            const isRightNeighbor = offset === 1;
            const isFarLeft = offset === -2;
            const isFarRight = offset === 2;
            const isHidden = Math.abs(offset) > 2;

            if (isHidden) return null;

            // Calculate precise 3D transforms
            let translateX = 0;
            let scale = 1;
            let zIndex = 30;
            let opacity = 1;
            let rotateY = 0;

            if (isActive) {
              translateX = 0;
              scale = 1.04;
              zIndex = 40;
              opacity = 1;
              rotateY = 0;
            } else if (isLeftNeighbor) {
              translateX = -170; // responsive adjustment handled below
              scale = 0.9;
              zIndex = 25;
              opacity = 0.72;
              rotateY = 10;
            } else if (isRightNeighbor) {
              translateX = 170;
              scale = 0.9;
              zIndex = 25;
              opacity = 0.72;
              rotateY = -10;
            } else if (isFarLeft) {
              translateX = -320;
              scale = 0.78;
              zIndex = 15;
              opacity = 0.38;
              rotateY = 18;
            } else if (isFarRight) {
              translateX = 320;
              scale = 0.78;
              zIndex = 15;
              opacity = 0.38;
              rotateY = -18;
            }

            return (
              <div
                key={service.id}
                onClick={() => {
                  if (!isActive) setActiveIndex(index);
                }}
                className={`absolute top-1/2 -translate-y-1/2 transition-all duration-500 ease-out cursor-pointer ${
                  isActive ? "cursor-default" : "hover:opacity-90"
                }`}
                style={{
                  transform: `translateX(calc(-50% + ${translateX}px)) translateY(-50%) scale(${scale}) perspective(1000px) rotateY(${rotateY}deg)`,
                  left: "50%",
                  zIndex,
                  opacity,
                }}
              >
                {/* Single Travel-Style Card Frame matching Pinterest design */}
                <div
                  className={`w-[270px] xs:w-[295px] sm:w-[325px] md:w-[350px] bg-white rounded-3xl p-3 sm:p-3.5 transition-all duration-300 border ${
                    isActive
                      ? "ring-4 ring-[#0d766e]/30 border-[#0d766e] shadow-[0_25px_60px_-10px_rgba(13,118,110,0.25)]"
                      : "border-slate-200/90 shadow-[0_16px_36px_-8px_rgba(13,118,110,0.12)]"
                  }`}
                >
                  {/* Top Photo with Rounded Corners */}
                  <div className="relative w-full h-[160px] xs:h-[175px] sm:h-[195px] rounded-2xl overflow-hidden bg-slate-900 shadow-inner">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />

                    {/* Gradient Overlay for photo contrast */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                    {/* Top Status Pill */}
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-[10px] font-black uppercase tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF]" />
                      <span>{service.statusBadge}</span>
                    </div>

                    {/* Number Badge */}
                    <div className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-lg bg-[#0a3258]/95 backdrop-blur-md border border-[#EAB308] text-[#FDE047] text-[11px] font-black font-heading shadow-md">
                      #{service.number}
                    </div>
                  </div>

                  {/* Card Body - Crisp White Layout exactly like Reference */}
                  <div className="pt-3 px-1 space-y-2 text-slate-800">
                    {/* Title & Category with Pin */}
                    <div>
                      <Link
                        href={service.href}
                        onClick={(e) => e.stopPropagation()}
                        className="text-base sm:text-lg font-black text-navy-950 font-heading leading-tight truncate hover:text-[#0d766e] transition-colors block"
                        title={`View ${service.title} full details`}
                      >
                        {service.title}
                      </Link>
                      <div className="flex items-center gap-1 text-[11px] font-bold text-slate-500 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-[#0d766e] shrink-0" />
                        <span className="truncate">{service.divisionLabel}</span>
                      </div>
                    </div>

                    {/* Description Block */}
                    <div>
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                        Description
                      </div>
                      <p className="text-[11.5px] leading-relaxed text-slate-600 line-clamp-2 mt-0.5">
                        {service.tagline}
                      </p>
                    </div>

                    {/* 3 Metric Chips Row (Distance / Temp / Rating style) */}
                    <div className="grid grid-cols-3 gap-1.5 py-1 bg-slate-50 border border-slate-100 rounded-xl p-2 text-center">
                      <div>
                        <div className="text-[9px] font-extrabold text-slate-400 uppercase tracking-tight">
                          {service.metric1.label}
                        </div>
                        <div className="text-xs font-black text-navy-950 truncate mt-0.5">
                          {service.metric1.value}
                        </div>
                      </div>
                      <div className="border-x border-slate-200">
                        <div className="text-[9px] font-extrabold text-slate-400 uppercase tracking-tight">
                          {service.metric2.label}
                        </div>
                        <div className="text-xs font-black text-[#0d766e] truncate mt-0.5">
                          {service.metric2.value}
                        </div>
                      </div>
                      <div>
                        <div className="text-[9px] font-extrabold text-slate-400 uppercase tracking-tight">
                          {service.metric3.label}
                        </div>
                        <div className="text-xs font-black text-[#EAB308] truncate mt-0.5">
                          {service.metric3.value}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Action Strip: Price / Scope + Circular Action Button */}
                    <div className="pt-1 flex items-center justify-between border-t border-slate-100">
                      <div>
                        <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400 block">
                          Advisory Service
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedScopeService(service);
                            }}
                            className="text-[11px] font-black text-[#0d766e] hover:underline cursor-pointer flex items-center gap-1"
                          >
                            <Info className="w-3 h-3" />
                            <span>View Scope</span>
                          </button>
                          <span className="text-slate-300">•</span>
                          <a
                            href={getWhatsAppUrl(`Hello, I would like to enquire about ${service.title} (${service.divisionLabel}) at VP Info Solutions.`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="text-[11px] font-black text-emerald-700 hover:text-emerald-800 hover:underline cursor-pointer"
                          >
                            <span>Enquire</span>
                          </a>
                        </div>
                      </div>

                      {/* Circular Button with Arrow - Directly opens the dedicated service page */}
                      <Link
                        href={service.href}
                        onClick={(e) => e.stopPropagation()}
                        className="w-10 h-10 rounded-full bg-[#0d766e] hover:bg-navy-950 text-white flex items-center justify-center transition-all shadow-md hover:scale-110 shrink-0 group/btn"
                        title={`Open ${service.title} Page`}
                      >
                        <ArrowUpRight className="w-5 h-5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Left Arrow Button matching Home theme */}
          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-2 sm:left-4 md:left-8 top-1/2 -translate-y-1/2 z-50 w-11 h-11 rounded-full bg-white hover:bg-[#0d766e] text-navy-950 hover:text-white border border-slate-300 flex items-center justify-center transition-all shadow-lg cursor-pointer hover:scale-110 active:scale-95"
            aria-label="Previous Service"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right Arrow Button matching Home theme */}
          <button
            type="button"
            onClick={handleNext}
            className="absolute right-2 sm:right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 w-11 h-11 rounded-full bg-white hover:bg-[#0d766e] text-navy-950 hover:text-white border border-slate-300 flex items-center justify-center transition-all shadow-lg cursor-pointer hover:scale-110 active:scale-95"
            aria-label="Next Service"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Carousel Pagination Indicator Dots */}
        <div className="flex items-center justify-center gap-2 mt-4 sm:mt-6">
          {SLIDER_SERVICES.map((service, idx) => (
            <button
              key={service.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                activeIndex === idx
                  ? "w-8 h-2.5 bg-[#0d766e]"
                  : "w-2.5 h-2.5 bg-slate-300 hover:bg-slate-400"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Deliverables Scope Modal in Royal Navy */}
        {selectedScopeService && (
          <div
            className="fixed inset-0 z-[1000] bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200"
            onClick={() => setSelectedScopeService(null)}
          >
            <div
              className="bg-[#0a3258] border-2 border-[#EAB308] rounded-2xl max-w-2xl w-full max-h-[88vh] flex flex-col text-white shadow-2xl animate-in zoom-in-95 duration-200 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-blue-800/80 p-4 sm:p-5 bg-gradient-to-r from-[#0d3b66] via-[#124b80] to-[#0d3b66] shrink-0">
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 sm:p-2 rounded-lg bg-[#EAB308] text-[#0a2745] font-black text-xs font-heading">
                    #{selectedScopeService.number}
                  </div>
                  <div>
                    <h3 className="font-heading font-black text-base sm:text-xl text-white">
                      {selectedScopeService.title}
                    </h3>
                    <p className="text-xs text-[#5EEAD4] font-semibold">
                      {selectedScopeService.category}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedScopeService(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center font-bold text-sm cursor-pointer transition"
                >
                  ✕
                </button>
              </div>

              {/* Modal Scrollable Body */}
              <div className="p-4 sm:p-6 overflow-y-auto space-y-5 text-slate-200 text-xs sm:text-sm">
                {selectedScopeService.id === "tally-prime" ? (
                  <>
                    {/* Official Partner Statement */}
                    <div className="p-3.5 rounded-xl bg-blue-950/60 border border-blue-400/30 space-y-1.5">
                      <div className="text-[10px] font-black uppercase tracking-wider text-[#EAB308] flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-[#2DD4BF]" />
                        <span>Authorized Tally Prime Partner</span>
                      </div>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-slate-100 font-medium">
                        <strong>VINODA PRABHAKAR INFO SOLUTIONS PRIVATE LIMITED</strong> is an official Tally Prime Partner, providing comprehensive accounting software solutions to businesses, entrepreneurs, professionals, startups, and corporate organisations. We help businesses simplify accounting, taxation, inventory management, GST compliance, and financial reporting through Tally Prime solutions.
                      </p>
                    </div>

                    {/* All 18 Tally Services */}
                    <div>
                      <div className="text-xs font-black uppercase tracking-wider text-[#FDE047] mb-2.5 flex items-center justify-between border-b border-blue-800/80 pb-1">
                        <span>Our 18 Tally Services:</span>
                        <span className="text-[10px] text-slate-300 font-normal">Complete End-to-End Delivery</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {selectedScopeService.features.map((feature, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-2 p-2 rounded-lg bg-[#072440] border border-blue-900/60">
                            <span className="text-[10.5px] font-black text-[#EAB308] shrink-0 mt-0.5">
                              {fIdx + 1}.
                            </span>
                            <span className="text-xs text-slate-100 font-medium leading-tight">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Sales & Distribution Vertical Modules */}
                    <div>
                      <div className="text-xs font-black uppercase tracking-wider text-[#FDE047] mb-2.5 border-b border-blue-800/80 pb-1">
                        <span>Sales, Distribution &amp; Specialized Industry Modules:</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {[
                          "Logistics Management",
                          "Multi-Branch Trading",
                          "Manufacturing Solutions",
                          "Warehouse & Storage Management",
                          "Barcode Printing & Scanning",
                          "Industry-Specific Solutions",
                          "Vehicle Service & Garage Management",
                          "PG & Service Apartment Management",
                          "Rental & Fixed Asset Management",
                          "Chit Fund Management",
                          "Custom Add-On Modules (TDL)",
                        ].map((mod, mIdx) => (
                          <div key={mIdx} className="flex items-center gap-2 p-2 rounded-lg bg-[#072440] border border-blue-900/60">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0" />
                            <span className="text-xs text-slate-200">{mod}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Industries We Serve */}
                    <div>
                      <div className="text-xs font-black uppercase tracking-wider text-[#FDE047] mb-2 border-b border-blue-800/80 pb-1">
                        <span>Industries We Serve:</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-200">
                        {[
                          "Construction and Infrastructure Companies",
                          "Manufacturing and Industrial Businesses",
                          "Traders and Distributors",
                          "Retail and Wholesale Businesses",
                          "Hospitals and Healthcare Organisations",
                          "Educational Institutions",
                          "Service Providers and Professional Firms",
                          "Startups, MSMEs and Corporate Organisations",
                        ].map((ind, iIdx) => (
                          <div key={iIdx} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#EAB308]" />
                            <span>{ind}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Why Choose VP Info Solutions? */}
                    <div>
                      <div className="text-xs font-black uppercase tracking-wider text-[#FDE047] mb-2 border-b border-blue-800/80 pb-1">
                        <span>Why Choose VP Info Solutions?</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-200">
                        {[
                          "Official Tally Prime Partnership",
                          "Professional Implementation Support",
                          "GST & Taxation In-House Expertise",
                          "Practical Training for Accountants & Business Owners",
                          "Business-Specific Accounting Solutions",
                          "Ongoing Technical Support & SLA-Backed AMC Services",
                        ].map((why, wIdx) => (
                          <div key={wIdx} className="flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#5EEAD4] shrink-0" />
                            <span>{why}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <div>
                    <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">
                      Detailed Scope of Deliverables:
                    </div>
                    <ul className="space-y-2.5">
                      {selectedScopeService.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                          <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Modal Footer with Actions */}
              <div className="p-4 border-t border-blue-800/80 flex flex-wrap items-center justify-between gap-3 bg-[#082846] shrink-0">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedScopeService(null)}
                    className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold uppercase tracking-wider text-slate-300"
                  >
                    Close
                  </button>
                  {selectedScopeService.id === "tally-prime" && (
                    <Link
                      href="/services/tally-prime"
                      className="px-4 py-2 rounded-lg bg-blue-950 hover:bg-blue-900 border border-blue-400/50 text-xs font-bold uppercase tracking-wider text-[#5EEAD4] inline-flex items-center gap-1"
                    >
                      <span>Full Page Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>

                <a
                  href={getWhatsAppUrl(`Hello, I would like to request an official quotation for ${selectedScopeService.title} (${selectedScopeService.divisionLabel}) at VP Info Solutions.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#EAB308] to-[#D97706] text-[#0a2745] text-xs font-black uppercase tracking-wider shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5 inline-flex items-center gap-1.5"
                >
                  <span>Request Official Quotation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
