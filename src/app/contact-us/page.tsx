"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Building2,
  Sparkles,
  ExternalLink,
  Navigation,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";
import { Container } from "@/components/common/Container";
import { COMPANY_INFO, CORE_VERTICALS, ENQUIRY_SERVICES } from "@/lib/constants";
import { cn } from "@/lib/utils";

function ContactFormInner() {
  const searchParams = useSearchParams();
  const preSelectedService = searchParams.get("service");

  const [selectedLocation, setSelectedLocation] = useState<"registered" | "branch1">("registered");

  const [formData, setFormData] = useState({
    service: "Audit & Accounting",
    fullName: "",
    companyName: "",
    phone: "",
    email: "",
    requirement: "",
  });
  const [showSuccessNotice, setShowSuccessNotice] = useState(false);

  useEffect(() => {
    if (preSelectedService) {
      const directMatch = ENQUIRY_SERVICES.find(
        (s) => s.toLowerCase() === preSelectedService.toLowerCase()
      );
      if (directMatch) {
        setFormData((prev) => ({ ...prev, service: directMatch }));
        return;
      }
      const match = CORE_VERTICALS.find(
        (v) =>
          v.name.toLowerCase() === preSelectedService.toLowerCase() ||
          v.title.toLowerCase().includes(preSelectedService.toLowerCase()) ||
          v.id.toLowerCase() === preSelectedService.toLowerCase()
      );
      if (match) {
        setFormData((prev) => ({ ...prev, service: match.name }));
      }
    }
  }, [preSelectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Format the structured WhatsApp message
    const message = `*NEW DEPARTMENTAL ENQUIRY*\n• *Service Required:* ${formData.service}\n• *Contact Person:* ${formData.fullName}\n• *Company Name:* ${formData.companyName || "N/A"}\n• *Phone:* ${formData.phone}\n• *Email:* ${formData.email}\n• *Requirements:* ${formData.requirement}`;
    const targetUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(message)}`;

    // 2. Silently archive enquiry to local database
    fetch("http://localhost:8000/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service: formData.service,
        fullName: formData.companyName ? `${formData.fullName} (${formData.companyName})` : formData.fullName,
        contactInfo: `Phone: ${formData.phone} | Email: ${formData.email}`,
        requirement: formData.requirement,
      }),
    }).catch(() => {});

    // 3. Open WhatsApp directly in new tab
    window.open(targetUrl, "_blank");

    // 4. Completely empty the form inputs
    setFormData({
      service: preSelectedService || "Audit & Accounting",
      fullName: "",
      companyName: "",
      phone: "",
      email: "",
      requirement: "",
    });

    // 5. Show confirmation notice
    setShowSuccessNotice(true);
  };

  const directHeaderWhatsAppUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    `Hello, I would like to enquire about your corporate departmental services.`
  )}`;

  const registeredMapsEmbedUrl =
    "https://www.google.com/maps?q=238,+Vaibhav+Sadan,+12th+Main,+NRI+Layout,+Kalkere+Extn,+Horamavu,+Bengaluru+560043&output=embed";
  const registeredMapsDirectionsUrl =
    "https://www.google.com/maps/dir/?api=1&destination=238+Vaibhav+Sadan+12th+Main+NRI+Layout+Kalkere+Extn+Horamavu+Bengaluru+560043";

  const branch1MapsEmbedUrl =
    "https://www.google.com/maps?q=209,+9th+A+Main+Rd,+HRBR+Layout+1st+Block,+Kalyan+Nagar,+Bengaluru+560043&output=embed";
  const branch1MapsDirectionsUrl =
    "https://www.google.com/maps/dir/?api=1&destination=209+9th+A+Main+Rd+HRBR+Layout+1st+Block+Kalyan+Nagar+Bengaluru+560043";

  return (
    <div className="w-full">
      {/* Signature Corporate Header with Uploaded Custom Contact Background */}
      <section className="relative w-full overflow-hidden min-h-[340px] sm:min-h-[390px] md:min-h-[440px] flex items-center bg-[#e6f4f6] md:bg-[#061224] border-b border-slate-200 py-5 sm:py-9">
        {/* Full 16:9 Custom Contact Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-[position:70%_center] md:bg-right bg-no-repeat"
          style={{
            backgroundImage: "url('/contact-bg.jpg')",
          }}
        />

        {/* Luminous Diffused Lighting: light wash so background photo is 100% visible while text remains crisp */}
        <div className="hidden md:block absolute inset-y-0 left-0 w-full lg:w-[62%] bg-gradient-to-r from-white/75 via-white/45 to-transparent pointer-events-none" />
        <div className="md:hidden absolute inset-0 bg-gradient-to-b from-white/35 via-white/15 to-white/40 pointer-events-none" />

        <Container className="relative z-10 w-full">
          {/* Transparent Content Area: Exact Home Page Typography Colors */}
          <div className="w-full md:max-w-[62%] lg:max-w-[58%] xl:max-w-[54%] space-y-2.5 sm:space-y-3">
            {/* 1. Animated Badge matching Home Page */}
            <div className="hero-animate-badge">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/95 text-[#0d766e] text-[10.5px] sm:text-xs font-extrabold uppercase tracking-wider border border-[#0d766e]/30 shadow-xs backdrop-blur-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0d766e]" />
                <span className="sm:hidden">28+ Years Leadership • Direct Enquiry</span>
                <span className="hidden sm:inline">28+ Years of Industry Leadership • Direct Coordination</span>
              </div>
            </div>

            {/* 2. Headline with WELCOME TO style: First line Navy, Second line Imperial Teal */}
            <h1 className="hero-animate-title font-heading text-2xl xs:text-3xl sm:text-4xl md:text-[38px] lg:text-[42px] font-black tracking-tight uppercase leading-[1.15]">
              <span className="text-navy-950 block drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">CONTACT US &</span>
              <span className="text-[#0d766e] hero-brand-glow block mt-0.5 drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
                DEPARTMENTAL ENQUIRY
              </span>
            </h1>

            {/* 3. Subtitle with 28+ Years style */}
            <div className="hero-animate-subtitle">
              <p className="text-xs sm:text-sm font-extrabold text-teal-950 tracking-wide flex items-center gap-1.5 drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)]">
                <span className="inline-block w-2 h-2 rounded-full bg-[#0d766e] shrink-0" />
                <span>Direct Executive Advisory Across 5 Specialized Verticals</span>
              </p>
            </div>

            {/* 4. Corporate Overview Copy: Exact Home Page Font Colors, 100% transparent, no background box */}
            <p className="hero-animate-desc text-slate-950 text-xs sm:text-[13.5px] md:text-[14.5px] leading-relaxed font-bold drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
              <strong className="text-navy-950 font-black">Vinoda Prabhakar Info Solutions Pvt. Ltd.</strong> connects your enterprise directly with senior departmental executives across our 5 specialized core verticals: <strong className="text-[#0d766e] font-black">Tally Prime software execution</strong>, <strong className="text-[#0d766e] font-black">statutory audits &amp; tax compliance</strong>, <strong className="text-[#0d766e] font-black">High Court legal counsel</strong>, <strong className="text-[#0d766e] font-black">international HR &amp; payroll staffing</strong>, and <strong className="text-[#0d766e] font-black">commercial media production</strong>.
            </p>

            {/* 5. Direct Action Buttons */}
            <div className="hero-animate-buttons flex flex-row items-center gap-2 pt-0.5">
              <a
                href={directHeaderWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20ba59] text-white text-[10.5px] sm:text-xs font-bold uppercase tracking-wider px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-md sm:rounded-lg shadow-sm hover:shadow-md transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/[^0-9+]/g, "")}`}
                className="inline-flex items-center gap-1.5 bg-[#0d766e] hover:bg-[#0f6861] text-white text-[10.5px] sm:text-xs font-bold uppercase tracking-wider px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-md sm:rounded-lg shadow-sm hover:shadow-md transition-transform hover:-translate-y-0.5"
                title={`Call ${COMPANY_INFO.phone}`}
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Two-Column Credentials & Form Section */}
      <section className="py-7 sm:py-10 bg-gradient-to-b from-[#f8fafc] via-[#f0f9f8]/40 to-[#f8fafc]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
            {/* Left Column: Registered Office Credentials Card */}
            <div className="lg:col-span-5 space-y-4">
              <div className="border-l-4 border-[#0d766e] pl-3">
                <h2 className="text-xl sm:text-2xl font-black text-navy-950 font-heading uppercase tracking-tight">
                  Registered Office Credentials
                </h2>
                <p className="text-xs sm:text-sm text-slate-800 font-bold mt-0.5">
                  Official corporate registry and contact desks
                </p>
              </div>

              <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 space-y-4 shadow-sm">
                <div>
                  <div className="inline-block px-2.5 py-0.5 rounded bg-teal-50 text-[#0d766e] text-[10.5px] font-extrabold uppercase tracking-wider border border-teal-200/80 mb-1.5">
                    Corporate Headquarters
                  </div>
                  <h3 className="text-[12px] xs:text-[13.5px] sm:text-[15px] lg:text-[13.5px] xl:text-[15.5px] font-black text-navy-950 font-heading leading-snug whitespace-nowrap">
                    {COMPANY_INFO.name}
                  </h3>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-100 text-xs sm:text-sm">
                  {/* Registered Office */}
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-teal-50 border border-teal-100 text-[#0d766e] shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] text-teal-800 font-black uppercase tracking-wider flex items-center gap-1.5">
                        <span>Registered Office</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0d766e]" />
                      </div>
                      <div className="font-semibold text-slate-800 leading-relaxed mt-0.5 text-xs">
                        {COMPANY_INFO.registeredOffice}
                      </div>
                      <div className="flex items-center gap-2 mt-1 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setSelectedLocation("registered")}
                          className="text-[11px] font-bold text-[#0d766e] hover:underline"
                        >
                          View on Map
                        </button>
                        <span className="text-slate-300">•</span>
                        <a
                          href={registeredMapsDirectionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0d766e] hover:underline"
                        >
                          <span>Directions</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Branch 1 */}
                  <div className="flex items-start gap-3 pt-1 border-t border-slate-100">
                    <div className="p-2 rounded-lg bg-amber-50 border border-amber-200 text-amber-700 shrink-0 mt-0.5">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] text-amber-800 font-black uppercase tracking-wider flex items-center gap-1.5">
                        <span>Branch 1</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]" />
                      </div>
                      <div className="font-semibold text-slate-800 leading-relaxed mt-0.5 text-xs">
                        {COMPANY_INFO.branch1}
                      </div>
                      <div className="flex items-center gap-2 mt-1 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setSelectedLocation("branch1")}
                          className="text-[11px] font-bold text-amber-700 hover:underline"
                        >
                          View on Map
                        </button>
                        <span className="text-slate-300">•</span>
                        <a
                          href={branch1MapsDirectionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 hover:underline"
                        >
                          <span>Directions</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Direct Phone */}
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-teal-50 border border-teal-100 text-[#0d766e] shrink-0 mt-0.5">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 font-black uppercase tracking-wider">
                        Direct Phone / Helpline
                      </div>
                      <a
                        href={`tel:${COMPANY_INFO.phone.replace(/[^0-9+]/g, "")}`}
                        className="font-bold text-navy-950 hover:text-[#0d766e] transition block mt-0.5"
                      >
                        {COMPANY_INFO.phone}
                      </a>
                    </div>
                  </div>

                  {/* Official Corporate Emails */}
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-teal-50 border border-teal-100 text-[#0d766e] shrink-0 mt-0.5">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <div className="text-[10px] text-slate-400 font-black uppercase tracking-wider">
                        Official Corporate Emails
                      </div>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="font-bold text-navy-950 hover:text-[#0d766e] transition block break-all"
                      >
                        {COMPANY_INFO.email}
                      </a>
                      <a
                        href={`mailto:${COMPANY_INFO.careerEmail}`}
                        className="font-bold text-navy-950 hover:text-[#0d766e] transition block break-all"
                      >
                        {COMPANY_INFO.careerEmail}
                      </a>
                      <a
                        href={`mailto:${COMPANY_INFO.hrEmail}`}
                        className="font-bold text-navy-950 hover:text-[#0d766e] transition block break-all"
                      >
                        {COMPANY_INFO.hrEmail}
                      </a>
                    </div>
                  </div>

                  {/* Business Hours */}
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-teal-50 border border-teal-100 text-[#0d766e] shrink-0 mt-0.5">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 font-black uppercase tracking-wider">
                        Office Working Hours
                      </div>
                      <div className="font-semibold text-slate-800 mt-0.5">
                        {COMPANY_INFO.workingHours}
                      </div>
                      <div className="text-[11px] text-slate-500 font-medium">
                        Sunday: {COMPANY_INFO.sundayStatus}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Instant WhatsApp Router */}
                <div className="pt-2 border-t border-slate-100">
                  <a
                    href={directHeaderWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-black uppercase tracking-wider py-2.5 px-4 rounded-lg shadow transition"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Instant WhatsApp Routing</span>
                  </a>
                </div>
              </div>

              {/* Separate Dedicated Card: Official Social & Media Channels */}
              <div className="space-y-3 pt-2">
                <div className="border-l-4 border-[#0d766e] pl-3">
                  <h3 className="text-xl sm:text-2xl font-black text-navy-950 font-heading uppercase tracking-tight">
                    Social & Media Channels
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-800 font-bold mt-0.5">
                    Connect with VP Info Solutions &amp; Sakkat Suddi
                  </p>
                </div>

                <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-sm space-y-3">
                  {/* Corporate Group */}
                  <div>
                    <div className="text-[10px] text-teal-800 font-black uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0d766e]" />
                      <span>Corporate • VP Info Solutions</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <a
                        href={COMPANY_INFO.socials.facebookCorporate}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 hover:bg-blue-50/70 border border-slate-200/80 hover:border-blue-300 text-slate-700 hover:text-[#1877F2] transition group text-xs font-semibold"
                      >
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 rounded-md bg-white border border-slate-200 group-hover:border-blue-300 text-[#1877F2] shadow-2xs">
                            <Facebook className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <span className="text-[9.5px] text-slate-400 uppercase tracking-wider block font-bold">Facebook</span>
                            <span className="font-bold text-slate-900 group-hover:text-[#1877F2] text-xs">VP Info Solutions</span>
                          </div>
                        </div>
                        <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-[#1877F2]" />
                      </a>

                      <a
                        href={COMPANY_INFO.socials.instagramCorporate}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 hover:bg-pink-50/70 border border-slate-200/80 hover:border-pink-300 text-slate-700 hover:text-pink-600 transition group text-xs font-semibold"
                      >
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 rounded-md bg-white border border-slate-200 group-hover:border-pink-300 text-pink-600 shadow-2xs">
                            <Instagram className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <span className="text-[9.5px] text-slate-400 uppercase tracking-wider block font-bold">Instagram</span>
                            <span className="font-bold text-slate-900 group-hover:text-pink-600 text-xs">@vpinfosolutions</span>
                          </div>
                        </div>
                        <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-pink-600" />
                      </a>
                    </div>
                  </div>

                  {/* Media House Group */}
                  <div className="pt-2.5 border-t border-slate-100">
                    <div className="text-[10px] text-rose-800 font-black uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
                      <span>Media Production House • Sakkat Suddi</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <a
                        href={COMPANY_INFO.socials.youtubeMedia}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 hover:bg-red-50/70 border border-slate-200/80 hover:border-red-300 text-slate-700 hover:text-red-600 transition group text-xs font-semibold"
                      >
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 rounded-md bg-white border border-slate-200 group-hover:border-red-300 text-red-600 shadow-2xs">
                            <Youtube className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <span className="text-[9.5px] text-slate-400 uppercase tracking-wider block font-bold">YouTube</span>
                            <span className="font-bold text-slate-900 group-hover:text-red-600 text-xs">Sakkat Suddi</span>
                          </div>
                        </div>
                        <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-red-600" />
                      </a>

                      <a
                        href={COMPANY_INFO.socials.instagramMedia}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 hover:bg-pink-50/70 border border-slate-200/80 hover:border-pink-300 text-slate-700 hover:text-pink-600 transition group text-xs font-semibold"
                      >
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 rounded-md bg-white border border-slate-200 group-hover:border-pink-300 text-pink-600 shadow-2xs">
                            <Instagram className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <span className="text-[9.5px] text-slate-400 uppercase tracking-wider block font-bold">Instagram</span>
                            <span className="font-bold text-slate-900 group-hover:text-pink-600 text-xs">@sakkat_suddi</span>
                          </div>
                        </div>
                        <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-pink-600" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Departmental Enquiry Form */}
            <div className="lg:col-span-7 space-y-4">
              <div className="border-l-4 border-[#0d766e] pl-3">
                <h2 className="text-xl sm:text-2xl font-black text-navy-950 font-heading uppercase tracking-tight">
                  Departmental Enquiry Form
                </h2>
                <p className="text-xs sm:text-sm text-slate-800 font-bold mt-0.5">
                  Submit requirements directly to our division executives
                </p>
              </div>

              <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-7 shadow-sm">
                {showSuccessNotice && (
                  <div className="mb-4 p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-xs text-emerald-900 font-semibold animate-in fade-in">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Enquiry opened in WhatsApp directly. Form has been cleared for new requests.</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowSuccessNotice(false)}
                      className="text-emerald-700 hover:text-emerald-950 font-black ml-2 text-sm"
                    >
                      ✕
                    </button>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-wider text-slate-700 mb-1">
                      SELECT REQUIRED SERVICE VERTICAL
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm font-bold text-navy-950 focus:border-[#0d766e] focus:ring-1 focus:ring-[#0d766e] outline-none shadow-xs cursor-pointer"
                    >
                      {ENQUIRY_SERVICES.map((serviceName) => (
                        <option key={serviceName} value={serviceName}>
                          {serviceName}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Two Distinct Columns for Your Name & Company Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] font-black uppercase tracking-wider text-slate-700 mb-1">
                        YOUR NAME
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="e.g. Rajesh Kumar"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:border-[#0d766e] focus:ring-1 focus:ring-[#0d766e] outline-none shadow-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-black uppercase tracking-wider text-slate-700 mb-1">
                        COMPANY NAME
                      </label>
                      <input
                        type="text"
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        placeholder="e.g. Acme Enterprises Pvt. Ltd."
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:border-[#0d766e] focus:ring-1 focus:ring-[#0d766e] outline-none shadow-xs"
                      />
                    </div>
                  </div>

                  {/* Two Distinct Columns for Phone Number & Email ID */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] font-black uppercase tracking-wider text-slate-700 mb-1">
                        PHONE NUMBER
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. +91 98452 28316"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:border-[#0d766e] focus:ring-1 focus:ring-[#0d766e] outline-none shadow-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-black uppercase tracking-wider text-slate-700 mb-1">
                        EMAIL ID
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. vpinfosol2025@gmail.com"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:border-[#0d766e] focus:ring-1 focus:ring-[#0d766e] outline-none shadow-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-wider text-slate-700 mb-1">
                      BRIEF REQUIREMENT DETAILS
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={formData.requirement}
                      onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
                      placeholder="e.g. Requesting quotation for Tally Prime Multi-User Cloud & Annual Audit services."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:border-[#0d766e] focus:ring-1 focus:ring-[#0d766e] outline-none shadow-xs"
                    />
                  </div>

                  {/* Only WhatsApp Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs sm:text-sm font-black uppercase tracking-wider py-3.5 px-6 rounded-lg shadow-md hover:shadow-lg transition duration-200 flex items-center justify-center gap-2.5 cursor-pointer"
                    >
                      <MessageCircle className="w-5 h-5 fill-white" />
                      <span>SEND ON WHATSAPP DIRECTLY</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Office Locations & Interactive Maps fitted on the Right Side of Social Media */}
              <div className="space-y-3 pt-2">
                <div className="border-l-4 border-[#0d766e] pl-3">
                  <h3 className="text-xl sm:text-2xl font-black text-navy-950 font-heading uppercase tracking-tight">
                    Office Locations & Interactive Maps
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-800 font-bold mt-0.5">
                    Registered Office (Horamavu) &amp; Branch 1 (Kalyan Nagar)
                  </p>
                </div>

                <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-sm space-y-3 overflow-hidden">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-teal-50 border border-teal-100 text-[#0d766e]">
                        <Navigation className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-black text-navy-950 uppercase tracking-tight">
                        {selectedLocation === "registered" ? "Registered Office Map" : "Branch 1 Map"}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <div className="inline-flex p-0.5 rounded-lg bg-slate-100 border border-slate-200">
                        <button
                          type="button"
                          onClick={() => setSelectedLocation("registered")}
                          className={cn(
                            "px-2.5 py-1 text-[11px] font-bold rounded-md transition cursor-pointer",
                            selectedLocation === "registered"
                              ? "bg-[#0d766e] text-white shadow-xs font-black"
                              : "text-slate-600 hover:text-navy-950"
                          )}
                        >
                          Registered Office
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedLocation("branch1")}
                          className={cn(
                            "px-2.5 py-1 text-[11px] font-bold rounded-md transition cursor-pointer",
                            selectedLocation === "branch1"
                              ? "bg-[#d4af37] text-[#022624] shadow-xs font-black"
                              : "text-slate-600 hover:text-navy-950"
                          )}
                        >
                          Branch 1
                        </button>
                      </div>

                      <a
                        href={
                          selectedLocation === "registered"
                            ? registeredMapsDirectionsUrl
                            : branch1MapsDirectionsUrl
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-[#0d766e] hover:bg-[#0f6861] text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-lg shadow-xs transition"
                      >
                        <span>Directions</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  {/* Google Maps Iframe */}
                  <div className="w-full h-56 sm:h-64 rounded-xl overflow-hidden border border-slate-200 shadow-inner bg-slate-100">
                    <iframe
                      key={selectedLocation}
                      title={
                        selectedLocation === "registered"
                          ? "Registered Office Location Map"
                          : "Branch 1 Location Map"
                      }
                      src={
                        selectedLocation === "registered"
                          ? registeredMapsEmbedUrl
                          : branch1MapsEmbedUrl
                      }
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen={false}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

export default function ContactUsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 p-8 text-center text-slate-500">Loading Contact Portal...</div>}>
      <ContactFormInner />
    </Suspense>
  );
}
