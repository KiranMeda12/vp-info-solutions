import React from "react";
import type { Metadata } from "next";
import {
  GraduationCap,
  Briefcase,
  Mail,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/common/Container";
import { CAREER_OPENINGS, COMPANY_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Careers & Talent Development | Bengaluru Jobs",
  description:
    "Join our expanding team at Vinoda Prabhakar Info Solutions Pvt. Ltd. Professional career opportunities in Accounts, HR & Staffing, Tally & Cloud, Law, and Media.",
  keywords: [
    "VP Info Solutions Careers",
    "Tally and Cloud Specialist Jobs Bengaluru",
    "Audit Associate Jobs Bengaluru",
    "Legal Associate Jobs Bengaluru",
    "careeratvpinfo@vpinfosolutions.com",
  ],
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <div className="w-full">
      {/* Signature Corporate Header Banner with Custom Careers Artwork */}
      <section className="relative w-full overflow-hidden min-h-[340px] sm:min-h-[390px] md:min-h-[440px] flex items-center bg-[#e6f4f6] md:bg-[#061224] border-b border-slate-200 py-5 sm:py-9">
        {/* Full 16:9 Custom Careers Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-[position:70%_center] md:bg-right bg-no-repeat"
          style={{
            backgroundImage: "url('/careers-bg.jpg')",
          }}
        />

        {/* Luminous Diffused Lighting: exact same light wash used in Contact Us */}
        <div className="hidden md:block absolute inset-y-0 left-0 w-full lg:w-[62%] bg-gradient-to-r from-white/75 via-white/45 to-transparent pointer-events-none" />
        <div className="md:hidden absolute inset-0 bg-gradient-to-b from-white/35 via-white/15 to-white/40 pointer-events-none" />

        <Container className="relative z-10 w-full">
          <div className="w-full md:max-w-[62%] lg:max-w-[58%] xl:max-w-[54%] space-y-2.5 sm:space-y-3">
            {/* 1. Animated Badge matching Home & Contact Us */}
            <div className="hero-animate-badge">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/95 text-[#0d766e] text-[10.5px] sm:text-xs font-extrabold uppercase tracking-wider border border-[#0d766e]/30 shadow-xs backdrop-blur-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0d766e]" />
                <span className="sm:hidden">Talent & Career Opportunities</span>
                <span className="hidden sm:inline">Talent &amp; Career Opportunities • Global Projects</span>
              </div>
            </div>

            {/* 2. Headline: First line Navy, Second line Imperial Teal */}
            <h1 className="hero-animate-title font-heading text-2xl xs:text-3xl sm:text-4xl md:text-[38px] lg:text-[42px] font-black tracking-tight uppercase leading-[1.15]">
              <span className="text-navy-950 block drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">CAREERS &amp;</span>
              <span className="text-[#0d766e] hero-brand-glow block mt-0.5 drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
                TALENT DEVELOPMENT
              </span>
            </h1>

            {/* 3. Subtitle / Tagline */}
            <div className="hero-animate-subtitle">
              <p className="text-xs sm:text-sm font-extrabold text-teal-950 tracking-wide flex items-center gap-1.5 drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)]">
                <span className="inline-block w-2 h-2 rounded-full bg-[#0d766e] shrink-0" />
                <span>Join Our Expanding Team • Multi-Disciplinary Career Opportunities</span>
              </p>
            </div>

            {/* 4. Corporate Overview Text */}
            <p className="hero-animate-desc text-slate-950 text-xs sm:text-[13.5px] md:text-[14.5px] leading-relaxed font-bold drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
              We empower ambitious professionals and dynamic graduates with long-term career pathways across Tally &amp; Cloud solutions, accounting, High Court legal practice, HR outsourcing, and media communication.
            </p>

            {/* 5. Sleek Action Buttons */}
            <div className="hero-animate-buttons flex flex-row items-center gap-2 pt-1">
              <a
                href="#openings"
                className="inline-flex items-center justify-center bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0C1E2A] text-[10.5px] sm:text-xs font-black uppercase tracking-wider px-3.5 py-1.5 sm:px-5 sm:py-2.5 rounded-md sm:rounded-lg shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5"
              >
                VIEW OPENINGS
              </a>
              <a
                href={`mailto:${COMPANY_INFO.careersEmail}?subject=Application%20for%20Career%20Opportunity%20-%20VP%20Info%20Solutions`}
                className="inline-flex items-center justify-center bg-white/95 hover:bg-white text-navy-950 text-[10.5px] sm:text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 sm:px-5 sm:py-2.5 rounded-md sm:rounded-lg border border-slate-300 shadow-xs transition-transform hover:-translate-y-0.5"
              >
                EMAIL RESUME
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Careers Content: Exact Matching Home Page Backdrop */}
      <section id="openings" className="relative py-12 sm:py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] border-b border-slate-200 overflow-hidden scroll-mt-20">
        {/* Subtle ambient radiant glow matching the Home teal & gold theme */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10 w-full">
          <div className="w-full space-y-10 sm:space-y-12">
            
            {/* 1. CURRENT OPENINGS Card */}
            <div className="bg-white/95 backdrop-blur-sm border border-slate-200/90 rounded-2xl p-6 sm:p-9 shadow-sm hover:shadow-md transition-all">
              <div className="border-l-4 border-[#0d766e] pl-4 mb-6">
                <span className="text-[11px] font-black text-[#0d766e] uppercase tracking-wider block">
                  Career Opportunities
                </span>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-navy-950 font-heading uppercase tracking-tight">
                  CURRENT OPENINGS
                </h2>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
                <table className="w-full text-left text-sm">
                  <thead className="bg-navy-950 text-white uppercase text-xs tracking-wider font-bold">
                    <tr>
                      <th scope="col" className="px-6 py-4">POSITION TITLE</th>
                      <th scope="col" className="px-6 py-4">DEPARTMENT VERTICAL</th>
                      <th scope="col" className="px-6 py-4">QUALIFICATIONS NEEDED</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {CAREER_OPENINGS.map((job, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 transition">
                        <td className="px-6 py-4 font-bold text-navy-950">
                          {job.title}
                        </td>
                        <td className="px-6 py-4 text-slate-700 font-semibold">
                          {job.department}
                        </td>
                        <td className="px-6 py-4 text-slate-600">
                          {job.qualifications}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile cards view */}
              <div className="grid grid-cols-1 gap-4 mt-6 lg:hidden">
                {CAREER_OPENINGS.map((job, idx) => (
                  <div key={idx} className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                    <h3 className="font-bold text-navy-950 text-base">{job.title}</h3>
                    <div className="text-xs text-slate-600"><strong>Vertical:</strong> {job.department}</div>
                    <div className="text-xs text-slate-600"><strong>Qualifications:</strong> {job.qualifications}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Elegant Small Horizontal Accent Line */}
            <div className="w-full max-w-lg mx-auto flex items-center gap-3">
              <div className="flex-1 h-[2px] bg-gradient-to-r from-transparent via-[#0d766e] to-[#d4af37]" />
              <div className="w-2.5 h-2.5 rotate-45 bg-[#d4af37] shadow-sm shrink-0" />
              <div className="flex-1 h-[2px] bg-gradient-to-r from-[#d4af37] via-[#0d766e] to-transparent" />
            </div>

            {/* 2. HOW TO APPLY / SUBMIT RESUME Card */}
            <div className="rounded-2xl bg-gradient-to-r from-[#0C1E2A] via-[#102A3C] to-[#0C1E2A] p-6 sm:p-9 text-white shadow-2xl border border-[#EAB308]/40 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#EAB308]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#2DD4BF]/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-5">
                <div className="border-l-4 border-[#2DD4BF] pl-4">
                  <span className="text-xs font-black text-[#2DD4BF] uppercase tracking-wider block">
                    Direct Applications
                  </span>
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white font-heading uppercase mt-1">
                    HOW TO APPLY / SUBMIT RESUME
                  </h2>
                </div>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Interested candidates can submit resumes directly to{" "}
                  <a
                    href={`mailto:${COMPANY_INFO.careersEmail}`}
                    className="text-[#2DD4BF] font-bold underline hover:text-[#5EEAD4]"
                  >
                    {COMPANY_INFO.careersEmail}
                  </a>{" "}
                  with your updated profile and position of interest.
                </p>

                <div className="pt-2 flex flex-wrap gap-4">
                  <a
                    href={`mailto:${COMPANY_INFO.careersEmail}?subject=Application%20for%20Career%20Opportunity%20-%20VP%20Info%20Solutions`}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0C1E2A] text-xs sm:text-sm font-black uppercase tracking-wider px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Email Resume to HR Desk</span>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </Container>
      </section>
    </div>
  );
}
