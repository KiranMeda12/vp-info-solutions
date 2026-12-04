import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Building2, ShieldCheck, ArrowRight, Sparkles } from "lucide-react";
import { Container } from "@/components/common/Container";
import { ESTEEMED_CLIENTS, COMPANY_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Our Esteemed Clients | Government, Regulatory & Corporate Partners",
  description:
    "Trusted by Reserve Bank of India (RBI), Income Tax Department, CBIC, PWD Karnataka, Commercial Tax Department, SDLG India, and corporate enterprises.",
  keywords: [
    "VP Info Solutions Clients",
    "RBI Income Tax Department CBIC Vendor",
    "Government of Karnataka Corporate Consulting",
    "SDLG India Tally Partner",
  ],
  alternates: { canonical: "/our-clients" },
};

export default function OurClientsPage() {
  return (
    <div className="w-full">
      {/* Signature Corporate Header Banner with Custom Client Artwork */}
      <section className="relative overflow-hidden bg-[#e6f4f6] md:bg-[#061224] text-navy-950 min-h-[280px] sm:min-h-[350px] md:min-h-[420px] lg:min-h-[480px] flex items-center border-b border-slate-200 shadow-sm">
        {/* Full Visual Background - Anchored to bottom right so 'Our Esteemed Clients' glass plaque and handshake are fully visible */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/clients/clients-hero-banner.jpg"
            alt="Our Esteemed Clients Official Artwork"
            fill
            priority
            quality={95}
            sizes="100vw"
            className="object-cover object-[right_bottom] sm:object-[85%_bottom] lg:object-[right_bottom]"
          />
          {/* Luminous Diffused Lighting: exact same light wash used in Contact Us */}
          <div className="hidden md:block absolute inset-y-0 left-0 w-full lg:w-[62%] bg-gradient-to-r from-white/75 via-white/45 to-transparent pointer-events-none" />
          <div className="md:hidden absolute inset-0 bg-gradient-to-b from-white/35 via-white/15 to-white/40 pointer-events-none" />
        </div>

        <Container className="relative z-10 w-full py-6 sm:py-9 md:py-12">
          <div className="max-w-xl lg:max-w-2xl space-y-2.5 sm:space-y-3">
            {/* 1. Badge matching Home & Contact Us */}
            <div className="hero-animate-badge">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/95 text-[#0d766e] text-[10px] sm:text-xs font-extrabold uppercase tracking-wider border border-[#0d766e]/30 shadow-xs backdrop-blur-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0d766e] shrink-0" />
                <span className="sm:hidden">Institutional Engagements</span>
                <span className="hidden sm:inline">28+ Years Leadership • Institutional Engagements</span>
              </div>
            </div>

            {/* 2. Headline: Clean, balanced font scaling without awkward breaks */}
            <h1 className="hero-animate-title font-heading text-xl xs:text-2xl sm:text-3xl md:text-[38px] lg:text-[42px] font-black tracking-tight uppercase leading-tight">
              <span className="text-navy-950 drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">OUR ESTEEMED </span>
              <span className="text-[#0d766e] hero-brand-glow drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
                CLIENTS
              </span>
            </h1>

            {/* 3. Subtitle with balanced alignment on all screens */}
            <div className="hero-animate-subtitle">
              <p className="text-[11px] sm:text-xs md:text-sm font-extrabold text-teal-950 tracking-wide flex items-start sm:items-center gap-1.5 drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)] leading-snug">
                <span className="inline-block w-2 h-2 rounded-full bg-[#0d766e] shrink-0 mt-1 sm:mt-0" />
                <span>Trusted by Government Bodies, Public Departments &amp; Corporate Enterprises</span>
              </p>
            </div>

            {/* 4. Comprehensive Corporate Overview Text */}
            <p className="hero-animate-desc text-slate-950 text-[11.5px] sm:text-[13px] md:text-[14px] leading-relaxed font-semibold drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)] max-w-xl">
              Backed by over <strong className="text-[#0d766e] font-black">28+ years of proven integrity</strong>, <strong className="text-navy-950 font-black">Vinoda Prabhakar Info Solutions Pvt. Ltd.</strong> is privileged to serve India&apos;s apex central banking regulators, direct and indirect taxation authorities, state government ministries, officer associations, educational infrastructure, and multinational corporations. We provide complete statutory accuracy, enterprise Tally ERP execution, High Court legal representation, and strategic business management under strict non-disclosure security.
            </p>

            {/* 5. Sleek Action Buttons */}
            <div className="hero-animate-buttons flex flex-row items-center gap-2 pt-1">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0C1E2A] text-[10.5px] sm:text-xs font-black uppercase tracking-wider px-3.5 py-1.5 sm:px-5 sm:py-2.5 rounded-md sm:rounded-lg shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5"
              >
                ENQUIRE ADVISORY
              </Link>
              <a
                href="#directory"
                className="inline-flex items-center justify-center bg-white/95 hover:bg-white text-navy-950 text-[10.5px] sm:text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 sm:px-5 sm:py-2.5 rounded-md sm:rounded-lg border border-slate-300 shadow-xs transition-transform hover:-translate-y-0.5"
              >
                VIEW CLIENTS
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Clients Showcase: All Esteemed Clients Unified in Executive Spotlight Style */}
      <section id="directory" className="relative py-8 sm:py-12 md:py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] border-b border-slate-200 overflow-hidden">
        {/* Ambient radiant glow matching the signature teal & gold theme */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 space-y-1.5 sm:space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-white/95 text-[#0d766e] text-xs font-black uppercase tracking-wider border border-[#0d766e]/30 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#0d766e]" />
              <span>Verified Client Directory</span>
            </div>
            <h2 className="text-[13px] xs:text-[15px] sm:text-xl md:text-2xl lg:text-3xl font-black font-heading uppercase tracking-tight whitespace-nowrap leading-tight">
              <span className="text-navy-950">Govt, Regulatory &amp; </span>
              <span className="text-[#0d766e]">Corporate Clients</span>
            </h2>
            <p className="text-slate-800 text-xs sm:text-sm font-semibold leading-relaxed max-w-2xl mx-auto">
              Serving central regulators, state departments, officer associations, and multinational corporate enterprises with sustained distinction.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {ESTEEMED_CLIENTS.map((client, idx) => (
              <div
                key={idx}
                className="relative bg-white/95 backdrop-blur-sm rounded-2xl p-5 border-2 border-slate-200 shadow-sm hover:shadow-md hover:border-[#0d766e] transition-all flex flex-col justify-between group overflow-hidden"
              >
                {/* Top Card Gradient Accent on Hover */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0d766e] via-[#14b8a6] to-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div>
                  {/* Logo Display Box - Executive Abovestyle */}
                  <div className="relative h-20 w-full mb-4 bg-slate-50/70 rounded-xl p-2 border border-slate-100 flex items-center justify-center overflow-hidden group-hover:bg-teal-50/40 transition-colors">
                    {"logo" in client && client.logo ? (
                      <Image
                        src={client.logo}
                        alt={`${client.name} official logo`}
                        fill
                        className="object-contain p-1.5"
                        sizes="(max-width: 768px) 100vw, 250px"
                      />
                    ) : (
                      <div className="flex items-center justify-center gap-2 text-slate-400 group-hover:text-[#0d766e] transition-colors">
                        <Building2 className="w-8 h-8 text-teal-700/70" />
                      </div>
                    )}
                  </div>

                  <div className="mb-1">
                    <span className="text-[10px] font-extrabold text-[#0d766e] uppercase tracking-wider bg-teal-50 px-2 py-0.5 rounded border border-teal-200/80">
                      {client.type}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-navy-950 font-heading mt-2 group-hover:text-[#0d766e] transition leading-snug">
                    {client.name}
                  </h3>
                  <p className="text-xs font-medium text-slate-600 mt-0.5">
                    {client.category}
                  </p>
                </div>

                <div className="pt-3 mt-4 border-t border-slate-100 flex items-center gap-1.5 text-[11px] text-emerald-700 font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Verified Engagement</span>
                </div>
              </div>
            ))}
          </div>

          {/* Signature Accent Line */}
          <div className="w-full max-w-lg mx-auto my-8 sm:my-10 flex items-center gap-3">
            <div className="flex-1 h-[2px] bg-gradient-to-r from-transparent via-[#0d766e] to-[#d4af37]" />
            <div className="w-2.5 h-2.5 rotate-45 bg-[#d4af37] shadow-sm shrink-0" />
            <div className="flex-1 h-[2px] bg-gradient-to-r from-[#d4af37] via-[#0d766e] to-transparent" />
          </div>

          <div className="text-center">
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0C1E2A] text-xs sm:text-sm font-black uppercase tracking-wider px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5"
            >
              <span>Engage Our Advisory for Your Organization</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
