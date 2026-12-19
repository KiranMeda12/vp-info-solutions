import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Calendar, ArrowRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { EventsGallery } from "@/components/events/EventsGallery";

export const metadata: Metadata = {
  title: "Events & Workshops | Vinoda Prabhakar Info Solutions Pvt. Ltd.",
  description:
    "Explore corporate workshops, tax awareness programs, outreach seminars, and event photo galleries hosted by Vinoda Prabhakar Info Solutions Private Limited, including TAX AWARENESS - 2026.",
  keywords: [
    "VP Info Solutions Events",
    "TAX AWARENESS 2026",
    "Startup and Tax Awareness Workshop Bengaluru",
    "Foreign Assets Disclosure Scheme 2026",
    "FKCCI Tax Workshop Bengaluru",
  ],
  alternates: { canonical: "/events" },
};

export default function EventsPage() {
  return (
    <div className="bg-slate-50/70 min-h-screen">
      {/* Page Hero */}
      <section className="relative bg-[#061224] text-white py-14 sm:py-18 lg:py-24 border-b border-teal-500/20 overflow-hidden">
        <Image
          src="/events-bg.jpg"
          alt="VP Info Solutions Events & Webinars Background"
          fill
          className="object-cover object-right opacity-85"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061224]/95 via-[#0B2239]/75 to-transparent pointer-events-none" />
        <Container className="relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#2DD4BF]/30 text-[#5EEAD4] text-xs font-black uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5 text-[#EAB308]" />
              <span>Workshops, Seminars &amp; Outreach Programs</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading uppercase tracking-tight leading-tight">
              Events &amp; Photo Gallery
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed">
              Highlights, invitations, and event photography from our tax awareness programs, corporate workshops, and professional seminars across Bengaluru.
            </p>
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <section className="py-10 sm:py-14 lg:py-16">
        <Container>
          <EventsGallery />

          {/* Bottom CTA */}
          <div className="mt-10 p-6 sm:p-8 bg-gradient-to-r from-[#0C1E2A] via-[#102A3C] to-[#0C1E2A] text-white rounded-2xl border border-slate-700/80 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-lg sm:text-xl font-black font-heading uppercase">
                Want to collaborate or attend our upcoming workshops?
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Reach out to our team for corporate training, tax awareness seminars, and group registrations.
              </p>
            </div>
            <Link
              href="/contact-us"
              className="shrink-0 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0C1E2A] text-xs sm:text-sm font-black uppercase tracking-wider px-5 py-3 rounded-xl shadow-md hover:shadow-lg transition-all"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
