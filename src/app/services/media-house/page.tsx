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
  Scale,
  Newspaper,
  Briefcase,
  Landmark,
  Plane,
  Utensils,
  Sparkles,
  GraduationCap,
  Mic,
  Globe,
  Target,
  Compass,
  Award,
} from "lucide-react";
import { Container } from "@/components/common/Container";
import { COMPANY_INFO, getWhatsAppUrl } from "@/lib/constants";

export const metadata: Metadata = {
  title: "VP Media House & Sakkat Suddi – ಸಕ್ಕತ್ ಸುದ್ದಿ | Bilingual Digital Media",
  description:
    "Sakkat Suddi (ಸಕ್ಕತ್ ಸುದ್ದಿ) by VP Media House — A unique Kannada & English YouTube channel and digital media platform covering Tax Matters, News, Business, Culture, Travel, Food, Motivation, Seminars, and Podcasts.",
  keywords: [
    "Sakkat Suddi",
    "ಸಕ್ಕತ್ ಸುದ್ದಿ",
    "VP Media House Bengaluru",
    "Sakkat Suddi YouTube Channel",
    "Kannada Tax and GST Awareness",
    "Commercial Ad Production Bengaluru",
    "Podcast Sponsorships Bengaluru",
    "Corporate Promotional Videos",
  ],
  alternates: { canonical: "/services/media-house" },
};

const CONTENT_PROGRAMMES = [
  {
    number: "01",
    title: "1. Taxation & Legal Awareness – Kannada and English",
    desc: "One of our specialised content areas is taxation and legal awareness, making complicated financial and legal subjects easier to understand.",
    icon: <Scale className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "GST Updates and Notifications",
      "Income Tax Rules and Updates",
      "GST Returns and Compliance",
      "Tax Planning and Financial Awareness",
      "GST Notices and Assessment Procedures",
      "Tax Litigation and Important Judgments",
      "Business and Corporate Law",
      "Legal Rights and Public Awareness",
      "Expert Interviews and Discussions",
    ],
  },
  {
    number: "02",
    title: "2. News & Current Affairs",
    icon: <Newspaper className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "Karnataka News and Developments",
      "National and International News",
      "Government Policies and Schemes",
      "Political Discussions",
      "Social and Public Issues",
      "Important Current Affairs",
    ],
  },
  {
    number: "03",
    title: "3. Business & Entrepreneurship",
    icon: <Briefcase className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "Business Opportunities",
      "Startup Stories",
      "Entrepreneurship Development",
      "Indian Economy and Financial Updates",
      "Small Business and MSME Guidance",
      "Interviews with Business Leaders",
      "Industry and Corporate Developments",
    ],
  },
  {
    number: "04",
    title: "4. Culture & Traditions",
    icon: <Landmark className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "Karnataka Culture and Heritage",
      "Indian Traditions and Festivals",
      "Cultural Programmes",
      "Art, Music and Literature",
      "Historical Places and Personalities",
      "Traditional Knowledge and Practices",
    ],
  },
  {
    number: "05",
    title: "5. Travel & Tourism",
    icon: <Plane className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "Travel Experiences",
      "Tourist Destinations",
      "Karnataka Tourism",
      "Indian and International Travel",
      "Travel Guides and Tips",
      "Food and Cultural Experiences",
    ],
  },
  {
    number: "06",
    title: "6. Food & Lifestyle",
    icon: <Utensils className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "Traditional Karnataka Food",
      "Indian Food and Cuisine",
      "Food Reviews and Experiences",
      "Healthy Lifestyle Awareness",
      "Daily Lifestyle Tips",
      "Family and Social Life",
      "Modern Living and Lifestyle Trends",
    ],
  },
  {
    number: "07",
    title: "7. Motivation & Personal Development",
    icon: <Sparkles className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "Inspirational Success Stories",
      "Motivational Interviews",
      "Leadership and Personality Development",
      "Career Guidance",
      "Entrepreneurship Motivation",
      "Youth Empowerment",
      "Personal Growth and Positive Thinking",
    ],
  },
  {
    number: "08",
    title: "8. Seminars, Training & Education",
    icon: <GraduationCap className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "GST and Income Tax Training",
      "Professional Development Programmes",
      "Business Awareness Seminars",
      "Educational Programmes",
      "Skill Development Sessions",
      "Expert Knowledge Sharing",
      "Career and Employment Guidance",
    ],
  },
  {
    number: "09",
    title: "9. Interviews, Podcasts & Special Programmes",
    icon: <Mic className="w-5 h-5 text-[#0d766e]" />,
    points: [
      "Interviews with Experts",
      "Business Leaders and Entrepreneurs",
      "Advocates and Tax Professionals",
      "Political Leaders and Public Representatives",
      "Educationists and Social Workers",
      "Industry Specialists",
      "Special Guest Discussions",
    ],
  },
];

const WHY_SAKKAT_SUDDI = [
  "Bilingual content in Kannada and English",
  "Special focus on GST and Income Tax awareness",
  "Informative and educational programmes",
  "Diverse content for everyday life",
  "Expert interviews and practical discussions",
  "Culture, travel, food and lifestyle experiences",
  "Seminars and professional training",
  "Knowledge, awareness and entertainment under one platform",
];

const PROMOTIONAL_OPPORTUNITIES = [
  "Business and Brand Promotions",
  "Sponsored Interviews",
  "Corporate Promotional Videos",
  "Product and Service Advertisements",
  "Educational and Training Promotions",
  "Event Coverage",
  "Podcast Sponsorships",
  "Digital Media Campaigns",
];

export default function MediaHousePage() {
  return (
    <div className="w-full">
      {/* Signature Corporate Hero Banner with Sakkat Suddi Studio Photo */}
      <section className="relative w-full overflow-hidden bg-[#f4f9f9] border-b border-slate-200 md:min-h-[450px] lg:min-h-[490px] xl:min-h-[510px] flex flex-col md:flex-row md:items-center pb-7 md:py-10">
        {/* Mobile Full-Fit 16:9 Studio Banner */}
        <div className="md:hidden relative w-full aspect-video overflow-hidden shrink-0">
          <img
            src="/media-house-hero.jpg"
            alt="Sakkat Suddi Media House Studio - Adv. Vinoda Prabhakar & H.R. Prabhakar"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#f4f9f9] via-[#f4f9f9]/60 to-transparent pointer-events-none" />
        </div>

        {/* Desktop Full-Height 16:9 Studio Photo Pinned Right */}
        <div className="hidden md:block absolute inset-y-0 right-0 h-full aspect-video pointer-events-none select-none">
          <img
            src="/media-house-hero.jpg"
            alt="Sakkat Suddi Media House Studio - Adv. Vinoda Prabhakar & H.R. Prabhakar"
            className="w-full h-full object-cover object-center"
          />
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
                <span>VP Media House • Sakkat Suddi – ಸಕ್ಕತ್ ಸುದ್ದಿ</span>
              </div>
            </div>

            {/* Headline */}
            <h1 className="hero-animate-title font-heading text-2xl xs:text-3xl sm:text-4xl md:text-[38px] lg:text-[44px] font-black tracking-tight uppercase leading-[1.12]">
              <span className="text-navy-950 block drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
                SAKKAT SUDDI
              </span>
              <span className="text-[#0d766e] block mt-0.5 drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
                ಸಕ್ಕತ್ ಸುದ್ದಿ • MEDIA HOUSE
              </span>
            </h1>

            {/* Subtitle */}
            <div className="hero-animate-subtitle">
              <p className="text-[11px] sm:text-xs md:text-sm font-extrabold text-teal-950 tracking-wide flex items-center gap-1.5 drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)]">
                <span className="inline-block w-2 h-2 rounded-full bg-[#0d766e] shrink-0" />
                <span>Tax Matters | News | Culture | Lifestyle | Travel | Motivation | Education</span>
              </p>
            </div>

            {/* Overview Description */}
            <p className="hero-animate-desc text-slate-900 text-xs sm:text-[13.5px] md:text-[14.5px] leading-relaxed font-semibold drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)]">
              A unique YouTube channel and digital media platform in <strong className="text-[#0d766e] font-black">Kannada and English</strong> created to inform, educate, entertain and inspire everyday life.
            </p>

            {/* Action Buttons */}
            <div className="hero-animate-buttons flex flex-row items-center gap-2 sm:gap-3 pt-0.5 flex-nowrap">
              <a
                href={getWhatsAppUrl("Hello, I would like to collaborate or advertise with Sakkat Suddi / VP Media House.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 sm:gap-2 bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0C1E2A] text-[10px] xs:text-[10.5px] sm:text-[13px] font-black uppercase tracking-tight xs:tracking-normal sm:tracking-wider px-3 xs:px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-md sm:rounded-lg shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <span className="sm:hidden">Collaborate</span>
                <span className="hidden sm:inline">Advertise &amp; Collaborate</span>
                <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              </a>
              <a
                href={COMPANY_INFO.socials.youtubeMedia}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 sm:gap-1.5 bg-white/95 hover:bg-white text-navy-950 text-[10px] xs:text-[10.5px] sm:text-[13px] font-bold uppercase tracking-tight xs:tracking-normal sm:tracking-wider px-3 xs:px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-md sm:rounded-lg border border-slate-300 shadow-xs transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <Youtube className="w-3.5 h-3.5 text-red-600 shrink-0" />
                <span>YouTube Channel</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 1: PLATFORM OVERVIEW & 9 CONTENT PROGRAMMES */}
      <section className="relative py-14 sm:py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] border-b border-slate-200 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10 w-full space-y-12">
          {/* Platform Intro Card */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[#0d766e] text-xs font-black uppercase tracking-wider">
              <Megaphone className="w-3.5 h-3.5 text-[#0d766e]" />
              <span>A Unique Digital Media Platform for Knowledge, Awareness &amp; Everyday Life</span>
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              <strong className="text-navy-950">Sakkat Suddi</strong> is a unique YouTube channel and digital media platform created to inform, educate, entertain and inspire people through meaningful and engaging content in <strong className="text-[#0d766e]">Kannada and English</strong>.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              We bring together taxation awareness, legal information, business knowledge, current affairs, culture, lifestyle, travel, food, motivation, seminars, training programmes and many more subjects that are relevant to our everyday lives.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Our objective is to make useful information accessible to everyone, simplify complex subjects and create an engaging platform where knowledge meets everyday experience.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Whether it is understanding GST and Income Tax, exploring business opportunities, learning about legal rights, discovering new destinations, experiencing different cultures or finding inspiration through motivational stories, Sakkat Suddi brings valuable content to your screen.
            </p>
          </div>

          {/* 9 Content & Programmes Grid */}
          <div>
            <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-300 text-[#0d766e] text-xs font-black uppercase tracking-wider shadow-xs">
                <Youtube className="w-3.5 h-3.5 text-red-600" />
                <span>9 Specialized Content Pillars</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy-950 font-heading uppercase tracking-tight">
                OUR CONTENT &amp; PROGRAMMES
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {CONTENT_PROGRAMMES.map((prog) => (
                <div
                  key={prog.number}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition-all hover:border-[#0d766e] group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        {prog.icon}
                      </div>
                      <span className="text-xs font-black text-slate-400 group-hover:text-[#0d766e] font-heading">
                        #{prog.number}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-black text-navy-950 mb-2 font-heading group-hover:text-[#0d766e] transition-colors leading-snug">
                      {prog.title}
                    </h3>
                    {prog.desc && (
                      <p className="text-xs text-slate-600 leading-relaxed mb-3">
                        {prog.desc}
                      </p>
                    )}

                    <div className="space-y-2 pt-3 border-t border-slate-100">
                      {prog.points.map((pt, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#0d766e] shrink-0 mt-0.5" />
                          <span className="text-xs text-slate-700 font-medium leading-snug">
                            {pt}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 2: LANGUAGE, WHY SAKKAT SUDDI, MISSION, VISION & COLLABORATE */}
      <section className="relative py-14 sm:py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] border-b border-slate-200 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-gradient-to-b from-teal-500/10 via-[#0d766e]/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0d766e_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

        <Container className="relative z-10 w-full space-y-8">
          {/* Language + Mission & Vision */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-xs hover:border-[#0d766e] transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center">
                <Globe className="w-5 h-5 text-[#0d766e]" />
              </div>
              <h2 className="text-lg sm:text-xl font-black text-navy-950 font-heading uppercase tracking-tight">
                OUR LANGUAGE – KANNADA &amp; ENGLISH
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Sakkat Suddi aims to reach a wider audience by creating informative and engaging content in both Kannada and English.
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                We believe knowledge should not be limited by language. Our programmes are designed to make important information understandable and accessible to people from different backgrounds.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-xs hover:border-[#0d766e] transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center">
                <Target className="w-5 h-5 text-[#0d766e]" />
              </div>
              <h2 className="text-lg sm:text-xl font-black text-navy-950 font-heading uppercase tracking-tight">
                OUR MISSION
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                To inform, educate, inspire and entertain people through reliable, meaningful and engaging digital content covering taxation, law, business, education, culture, lifestyle and public affairs.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-xs hover:border-[#0d766e] transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center">
                <Compass className="w-5 h-5 text-[#0d766e]" />
              </div>
              <h2 className="text-lg sm:text-xl font-black text-navy-950 font-heading uppercase tracking-tight">
                OUR VISION
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                To become a recognised bilingual digital media platform that connects knowledge, people and experiences while creating awareness and positive impact in society.
              </p>
            </div>
          </div>

          {/* Why Sakkat Suddi? & Advertise & Collaborate With Us */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs hover:border-[#0d766e] transition-all">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center">
                  <Award className="w-4 h-4 text-[#0d766e]" />
                </div>
                <span className="text-xs font-black text-[#0d766e] uppercase tracking-wider">
                  Platform Highlights
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-navy-950 font-heading uppercase tracking-tight mb-4">
                WHY SAKKAT SUDDI?
              </h2>
              <div className="space-y-2.5">
                {WHY_SAKKAT_SUDDI.map((item, idx) => (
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

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs hover:border-[#0d766e] transition-all">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center">
                  <Megaphone className="w-4 h-4 text-[#0d766e]" />
                </div>
                <span className="text-xs font-black text-[#0d766e] uppercase tracking-wider">
                  Brand Partnerships
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-navy-950 font-heading uppercase tracking-tight mb-1">
                ADVERTISE &amp; COLLABORATE WITH US
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mb-4">
                Sakkat Suddi welcomes businesses, brands, educational institutions, professionals, entrepreneurs and organisations to collaborate with our platform. Our promotional opportunities include:
              </p>
              <div className="space-y-2.5">
                {PROMOTIONAL_OPPORTUNITIES.map((item, idx) => (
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
          </div>
        </Container>
      </section>

      {/* SECTION 3: CONNECT WITH SAKKAT SUDDI */}
      <section className="relative py-14 sm:py-16 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/60 to-[#f8fafc] overflow-hidden">
        <Container className="relative z-10 w-full">
          <div className="p-6 sm:p-9 rounded-2xl bg-gradient-to-r from-[#0a2745] via-[#0d3b66] to-[#0a2745] text-white flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl border border-navy-900">
            <div className="space-y-2.5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-white/10 border border-white/20 text-[#5EEAD4] text-xs font-bold uppercase tracking-wider">
                <Youtube className="w-3.5 h-3.5 text-red-400" />
                <span>Connect With Sakkat Suddi</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black font-heading text-white uppercase tracking-tight">
                SAKKAT SUDDI – ಸಕ್ಕತ್ ಸುದ್ದಿ
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 max-w-3xl leading-relaxed">
                Join our growing digital community and explore a world of knowledge, information, experiences and inspiration. Subscribe to our YouTube channel and follow us on social media for the latest videos, interviews, discussions, travel experiences, educational programmes and special features.
              </p>
              <div className="pt-1 space-y-0.5">
                <p className="text-xs sm:text-sm font-extrabold text-[#EAB308]">
                  Knowledge for Everyone. Information for Everyday Life.
                </p>
                <p className="text-xs font-bold text-[#5EEAD4] tracking-wide">
                  Watch | Learn | Explore | Experience | Grow
                </p>
                <p className="text-[11px] sm:text-xs text-slate-300 pt-1">
                  A Media Initiative of <strong>VP MEDIA HOUSE</strong> — VP Info Solutions Private Limited
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <a
                href={COMPANY_INFO.socials.youtubeMedia}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#FF0000] hover:bg-red-700 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-lg shadow-md transition-transform hover:-translate-y-0.5"
              >
                <Youtube className="w-4 h-4" />
                <span>YouTube</span>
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
                href={getWhatsAppUrl("Hello, I would like to connect with Sakkat Suddi / VP Media House for collaborations or advertising.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-lg shadow-md transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>WhatsApp</span>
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
        </Container>
      </section>
    </div>
  );
}
