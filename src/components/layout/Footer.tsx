import React from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  ChevronRight,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";
import { COMPANY_INFO, CORE_VERTICALS, FOOTER_QUICK_LINKS } from "@/lib/constants";
import { Container } from "@/components/common/Container";

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#0a2e4e] via-[#08243e] to-[#051727] text-slate-300 pt-7 sm:pt-9 pb-5 border-t border-blue-900/60 shadow-2xl">
      <Container>
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 pb-5">
          {/* Column 1: Company Profile (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="w-9 h-9 rounded bg-[#072440] border border-[#2DD4BF] flex items-center justify-center text-white shadow-md shadow-[#2DD4BF]/15">
                <span className="font-heading font-black text-sm text-[#2DD4BF] tracking-tight">VP</span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-base sm:text-lg font-bold text-white tracking-tight group-hover:text-[#2DD4BF] transition">
                  {COMPANY_INFO.name}
                </span>
                <span className="text-[10px] font-semibold tracking-wider text-[#2DD4BF] uppercase">
                  {COMPANY_INFO.experience}
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pr-3">
              Founded by <strong>{COMPANY_INFO.founders}</strong>, we deliver an integrated multi-disciplinary corporate platform across compliance, Tally software execution, financial audits, High Court legal representation, international HR & payroll, and media production.
            </p>

            <div className="pt-0.5 flex items-center gap-2 text-xs text-[#2DD4BF] font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#2DD4BF]" />
              <span>Single Trusted Corporate Roof</span>
            </div>

            {/* Social Media Channels */}
            <div className="pt-2 space-y-1.5">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Official Media & Social Channels:
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={COMPANY_INFO.socials.facebookCorporate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 hover:bg-[#1877F2] text-white text-xs font-semibold transition shadow-xs"
                  title="VP Info Solutions on Facebook"
                >
                  <Facebook className="w-3.5 h-3.5" />
                  <span>Facebook</span>
                </a>
                <a
                  href={COMPANY_INFO.socials.instagramCorporate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 hover:bg-[#E1306C] text-white text-xs font-semibold transition shadow-xs"
                  title="VP Info Solutions on Instagram"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>@vpinfosolutions</span>
                </a>
                <a
                  href={COMPANY_INFO.socials.youtubeMedia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 hover:bg-[#FF0000] text-white text-xs font-semibold transition shadow-xs"
                  title="Sakkat Suddi on YouTube"
                >
                  <Youtube className="w-3.5 h-3.5" />
                  <span>Sakkat Suddi</span>
                </a>
                <a
                  href={COMPANY_INFO.socials.instagramMedia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 hover:bg-[#E1306C] text-white text-xs font-semibold transition shadow-xs"
                  title="Sakkat Suddi on Instagram"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>@sakkat_suddi</span>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Core Service Verticals (3 cols) */}
          <div className="lg:col-span-3 space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white border-l-2 border-[#EAB308] pl-2.5">
              Core Service Verticals
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm">
              {CORE_VERTICALS.map((vertical) => (
                <li key={vertical.id}>
                  <Link
                    href={vertical.href}
                    className="text-slate-300 hover:text-[#2DD4BF] transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#2DD4BF] transition-transform group-hover:translate-x-0.5" />
                    <span>{vertical.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white border-l-2 border-[#EAB308] pl-2.5">
              Quick Navigation
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-[#2DD4BF] transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#2DD4BF] transition-transform group-hover:translate-x-0.5" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Office (3 cols) */}
          <div className="lg:col-span-3 space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white border-l-2 border-[#EAB308] pl-2.5">
              Head Office Credentials
            </h3>
            <div className="space-y-2 text-xs sm:text-sm text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <div>
                    <span className="text-[10px] text-[#2DD4BF] font-bold uppercase tracking-wider block">Registered Office (NRI Layout):</span>
                    <span className="text-[11.5px] leading-relaxed text-slate-300">{COMPANY_INFO.registeredOffice}</span>
                  </div>
                  <div className="pt-0.5">
                    <span className="text-[10px] text-[#EAB308] font-bold uppercase tracking-wider block">Branch Office (HRBR Layout):</span>
                    <span className="text-[11.5px] leading-relaxed text-slate-300">{COMPANY_INFO.branch1}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0" />
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/[^0-9+]/g, "")}`}
                  className="hover:text-[#2DD4BF] transition text-xs font-medium"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-[#2DD4BF] transition text-xs"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.careersEmail}`}
                  className="hover:text-[#2DD4BF] transition text-xs"
                >
                  Careers: {COMPANY_INFO.careersEmail}
                </a>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-400">
                <Clock className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0 mt-0.5" />
                <div className="text-[11px]">
                  <p>{COMPANY_INFO.workingHours}</p>
                  <p>Sunday: {COMPANY_INFO.sundayStatus}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Elegant Small Ending Line */}
        <div className="w-full h-[1.5px] my-3 sm:my-4 bg-gradient-to-r from-transparent via-[#EAB308]/70 via-[#2DD4BF]/70 to-transparent" />

        {/* Bottom Bar */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3 text-center sm:text-left">
          <p className="text-slate-300">
            Designed &amp; Developed by <span className="text-[#2DD4BF] font-semibold">Kiran M.</span> © 2026 VP Info Solutions Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center space-x-5">
            <Link href="/privacy-policy" className="hover:text-[#2DD4BF] transition">
              Privacy Policy
            </Link>
            <span className="text-slate-700">•</span>
            <Link href="/terms-and-conditions" className="hover:text-[#2DD4BF] transition">
              Terms & Conditions
            </Link>
            <span className="text-slate-700">•</span>
            <Link href="/contact-us" className="hover:text-[#EAB308] transition font-semibold">
              Book Consultation
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
