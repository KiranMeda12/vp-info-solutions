import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Megaphone, CheckCircle2, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { Container } from "@/components/common/Container";
import { COMPANY_INFO } from "@/lib/constants";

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

export default function MediaHousePage() {
  return (
    <div>
      <PageHeader
        title="Media House"
        subtitle="Corporate branding, professional digital content production, multimedia storytelling, and strategic communications."
        badge="Media & Digital Communications Division"
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Media House" },
        ]}
      />

      <section className="py-16 bg-white">
        <Container>
          <div className="max-w-4xl mx-auto space-y-12">
            <div>
              <span className="text-xs font-semibold text-gold-600 uppercase tracking-wider">
                Digital Presence & Communications
              </span>
              <h2 className="mt-2 text-3xl font-bold text-navy-950 font-heading">
                Corporate Media & Digital Content
              </h2>
              <p className="mt-4 text-slate-700 leading-relaxed">
                The Media House division of {COMPANY_INFO.name} equips enterprises with distinct visual identities, high-impact digital collateral, and professional communication channels designed to establish credibility and capture market attention.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: "Corporate Brand Identity",
                  desc: "Logo design, comprehensive brand guidelines, corporate stationery, and visual design assets.",
                },
                {
                  title: "Digital Content Production",
                  desc: "High-quality corporate videos, executive interviews, training modules, and explanatory content.",
                },
                {
                  title: "Marketing & Collateral Design",
                  desc: "Brochures, company profiles, annual reports, presentation decks, and whitepapers.",
                },
                {
                  title: "Digital Media Strategy",
                  desc: "Multichannel campaign blueprints, social media positioning, and audience engagement architectures.",
                },
                {
                  title: "Public Relations & Announcements",
                  desc: "Press communication drafting, corporate announcements, and event media coverage.",
                },
                {
                  title: "Website & Digital Asset Creation",
                  desc: "Interactive digital experiences, responsive portals, and corporate digital presence development.",
                },
              ].map((item, idx) => (
                <div key={idx} className="p-6 rounded-xl border border-slate-200 bg-slate-50">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-5 h-5 text-gold-600" />
                    <h3 className="text-base font-bold text-navy-950">{item.title}</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed pl-7">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="bg-navy-950 text-white rounded-xl p-8 border border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-xl font-bold font-heading text-white">
                  Elevate your corporate brand presence
                </h3>
                <p className="text-sm text-slate-300 mt-1">
                  Connect with our creative media directors for a bespoke production consultation.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-navy-950 font-semibold px-5 py-2.5 rounded-lg text-sm shrink-0 transition"
              >
                <span>Initiate Media Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
