import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Megaphone,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Phone,
  MessageCircle,
  Youtube,
  Instagram,
} from "lucide-react";
import { Container } from "@/components/common/Container";
import { COMPANY_INFO, getWhatsAppUrl } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Media House Services | Commercial Video, Podcasts & Sakkat Suddi",
  description:
    "Corporate branding, digital documentaries, commercial ad shoots, TV/radio jingles, podcasts, and social media campaigns by Vinoda Prabhakar Info Solutions (Sakkat Suddi).",
  keywords: [
    "VP Media House Bengaluru",
    "Sakkat Suddi YouTube Channel",
    "Commercial Ad Production Bengaluru",
    "Digital Documentaries and Podcasts",
    "FM Radio Jingles and TV Campaigns",
    "Corporate Video Production Bengaluru",
  ],
  alternates: { canonical: "/services/media-house" },
};

const MEDIA_SERVICES = [
  {
    title: "Corporate Brand Identity",
    desc: "Logo design, comprehensive brand guidelines, corporate stationery, and visual design assets.",
  },
  {
    title: "Digital Content & Podcasts",
    desc: "High-quality corporate videos, executive interviews, Sakkat Suddi podcasts, and documentary storytelling.",
  },
  {
    title: "Marketing & Collateral Design",
    desc: "Brochures, company profiles, annual reports, presentation decks, and whitepapers.",
  },
  {
    title: "TV, Print & FM Radio Campaigns",
    desc: "Commercial ad shoots, TV channel broadcasting, newspaper campaigns, and FM radio jingles.",
  },
  {
    title: "Public Relations & Announcements",
    desc: "Press communication drafting, corporate announcements, and event media coverage.",
  },
  {
    title: "Digital Media Strategy",
    desc: "Multichannel campaign blueprints, social media positioning, and audience engagement architectures.",
  },
];

export default function MediaHousePage() {
  return (
    <div className="w-full">
      {/* Signature Corporate Hero Banner with Sakkat Suddi Studio Photo */}
      <section className="relative w-full overflow-hidden bg-[#f4f9f9] border-b border-slate-200 md:min-h-[450px] lg:min-h-[490px] xl:min-h-[510px] flex flex-col md:flex-row md:items-center pb-7 md:py-10">
        {/* Mobile Full-Fit 16:9 Studio Banner (preserves both hosts, Sakkat Suddi logo & topics) */}
        <div className="md:hidden relative w-full aspect-video overflow-hidden shrink-0">
          <img
            src="/media-house-hero.jpg"
            alt="Sakkat Suddi Media House Studio - Adv. Vinoda Prabhakar & H.R. Prabhakar"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#f4f9f9] via-[#f4f9f9]/60 to-transparent pointer-events-none" />
        </div>

        {/* Desktop Full-Height 16:9 Studio Photo Pinned Right (fits entire studio scene cleanly) */}
        <div className="hidden md:block absolute inset-y-0 right-0 h-full aspect-video pointer-events-none select-none">
          <img
            src="/media-house-hero.jpg"
            alt="Sakkat Suddi Media House Studio - Adv. Vinoda Prabhakar & H.R. Prabhakar"
            className="w-full h-full object-cover object-center"
          />
          {/* Feather the left edge seamlessly into the hero canvas */}
          <div className="absolute inset-y-0 left-0 w-36 lg:w-48 bg-gradient-to-r from-[#f4f9f9] via-[#f4f9f9]/75 to-transparent" />
        </div>

        {/* Desktop contrast wash behind the left text column */}
        <div className="hidden md:block absolute inset-y-0 left-0 w-[52%] lg:w-[46%] xl:w-[44%] bg-gradient-to-r from-[#f4f9f9] via-[#f4f9f9]/95 to-transparent pointer-events-none" />

        <Container className="relative z-10 w-full pt-3 md:pt-0">
          <div className="w-full md:max-w-[46%] lg:max-w-[44%] xl:max-w-[42%] space-y-2.5 sm:space-y-3">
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
                <li className="text-[#0d766e] font-extrabold">Media House</li>
              </ol>
            </nav>

            {/* Badge */}
            <div className="hero-animate-badge overflow-x-auto no-scrollbar py-0.5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/95 text-[#0d766e] text-[9.5px] xs:text-[10.5px] sm:text-xs font-extrabold uppercase tracking-tight sm:tracking-wider border border-[#0d766e]/30 shadow-xs backdrop-blur-sm whitespace-nowrap">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0d766e] shrink-0" />
                <span>Media &amp; Digital Communications • Sakkat Suddi</span>
              </div>
            </div>

            {/* Headline */}
            <h1 className="hero-animate-title font-heading text-2xl xs:text-3xl sm:text-4xl md:text-[38px] lg:text-[44px] font-black tracking-tight uppercase leading-[1.12]">
              <span className="text-navy-950 block drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
                VP MEDIA HOUSE
              </span>
              <span className="text-[#0d766e] block mt-0.5 drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
                SAKKAT SUDDI STUDIO
              </span>
            </h1>

            {/* Subtitle */}
            <div className="hero-animate-subtitle">
              <p className="text-xs sm:text-sm font-extrabold text-teal-950 tracking-wide flex items-center gap-1.5 drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)]">
                <span className="inline-block w-2 h-2 rounded-full bg-[#0d766e] shrink-0" />
                <span>Commercial Ads • Documentaries • Podcasts • TV &amp; FM Jingles</span>
              </p>
            </div>

            {/* Overview Description */}
            <p className="hero-animate-desc text-slate-900 text-xs sm:text-[13.5px] md:text-[14.5px] leading-relaxed font-semibold drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)]">
              Corporate branding, 4K digital documentaries, podcasts, TV &amp; print campaigns, and official broadcasts via our{" "}
              <strong className="text-[#0d766e] font-black">Sakkat Suddi</strong> media channel.
            </p>

            {/* Action Buttons: Two separate buttons side-by-side on a single line in mobile view */}
            <div className="hero-animate-buttons flex flex-row items-center gap-2 sm:gap-3 pt-0.5 flex-nowrap">
              <a
                href={getWhatsAppUrl("Hello, I would like to initiate a commercial media, podcast or branding project with VP Media House.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 sm:gap-2 bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0C1E2A] text-[10px] xs:text-[10.5px] sm:text-[13px] font-black uppercase tracking-tight xs:tracking-normal sm:tracking-wider px-3 xs:px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-md sm:rounded-lg shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <span className="sm:hidden">Initiate Project</span>
                <span className="hidden sm:inline">Initiate Media Project</span>
                <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              </a>
              <a
                href={COMPANY_INFO.socials.youtubeMedia}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 sm:gap-1.5 bg-white/95 hover:bg-white text-navy-950 text-[10px] xs:text-[10.5px] sm:text-[13px] font-bold uppercase tracking-tight xs:tracking-normal sm:tracking-wider px-3 xs:px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-md sm:rounded-lg border border-slate-300 shadow-xs transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <Youtube className="w-3.5 h-3.5 text-red-600 shrink-0" />
                <span>Sakkat Suddi</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Media Capabilities Section */}
      <section className="relative py-14 sm:py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10 w-full">
          <div className="w-full space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-300 text-[#0d766e] text-xs font-black uppercase tracking-wider shadow-xs">
                <Megaphone className="w-3.5 h-3.5 text-[#0d766e]" />
                <span>Digital Presence &amp; Communications</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy-950 font-heading uppercase tracking-tight">
                Corporate Media &amp; Digital Content
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                The Media House division of <strong className="text-navy-950">{COMPANY_INFO.name}</strong> equips enterprises with distinct visual identities, high-impact digital collateral, and professional communication channels designed to capture market attention.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {MEDIA_SERVICES.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md hover:border-[#0d766e] transition-all group"
                >
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <div className="w-8 h-8 rounded-lg bg-teal-50 border border-teal-100 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-[#0d766e]" />
                    </div>
                    <h3 className="text-base font-black text-navy-950 font-heading group-hover:text-[#0d766e] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-10">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom Contact CTA Box */}
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#0a2745] via-[#0d3b66] to-[#0a2745] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl border border-navy-900">
              <div>
                <h3 className="text-lg sm:text-xl font-black font-heading text-white">
                  Elevate Your Corporate Brand Presence
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Connect with our creative media directors or follow Sakkat Suddi on YouTube &amp; Instagram.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={getWhatsAppUrl("Hello, I would like to schedule a media production consultation with VP Media House.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-lg shadow-md transition-transform hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={COMPANY_INFO.socials.instagramMedia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-navy-950 font-bold text-xs sm:text-sm px-5 py-2.5 rounded-lg shadow-md transition-transform hover:-translate-y-0.5"
                >
                  <Instagram className="w-4 h-4 text-pink-600" />
                  <span>@sakkat_suddi</span>
                </a>
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-lg shadow-md transition-transform hover:-translate-y-0.5"
                >
                  <Phone className="w-4 h-4 text-[#5EEAD4]" />
                  <span>Call</span>
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
