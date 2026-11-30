import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, CheckCircle2, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { Container } from "@/components/common/Container";

export const metadata: Metadata = {
  title: "GR Consultancy Services",
  description: "Strategic corporate advisory, project consulting, structural organization, and professional business growth solutions.",
};

export default function GRConsultancyPage() {
  return (
    <div>
      <PageHeader
        title="GR Consultancy"
        subtitle="Strategic business advisory, project planning, operational restructuring, and end-to-end professional corporate consulting."
        badge="Management & Business Consultancy Division"
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "GR Consultancy" },
        ]}
      />

      <section className="py-16 bg-white">
        <Container>
          <div className="max-w-4xl mx-auto space-y-12">
            <div>
              <span className="text-xs font-semibold text-gold-600 uppercase tracking-wider">
                Strategic Consulting & Growth
              </span>
              <h2 className="mt-2 text-3xl font-bold text-navy-950 font-heading">
                Professional Business Advisory
              </h2>
              <p className="mt-4 text-slate-700 leading-relaxed">
                GR Consultancy operates as the strategic management pillar of our enterprise, providing business founders, executive leadership, and growing organizations with high-impact project guidance, operational alignment, and corporate advisory.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: "Strategic Business Advisory",
                  desc: "Market positioning, organization structuring, corporate roadmap development, and feasibility studies.",
                },
                {
                  title: "Project Management Consulting",
                  desc: "Planning, timeline oversight, resource allocation, and milestone monitoring for capital and expansion projects.",
                },
                {
                  title: "Operational Process Optimization",
                  desc: "Streamlining workflow bottlenecks, cost-efficiency analysis, and operational procedure standardization.",
                },
                {
                  title: "Corporate Restructuring",
                  desc: "Advising on organizational transitions, department consolidations, and business scalability models.",
                },
                {
                  title: "Statutory Approvals & Liaison",
                  desc: "Guidance on administrative documentation, inter-departmental compliance, and corporate registrations.",
                },
                {
                  title: "Risk Management & Due Diligence",
                  desc: "Evaluating operational vulnerabilities, transactional risks, and corporate vendor evaluations.",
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
                  Discuss your business expansion or project
                </h3>
                <p className="text-sm text-slate-300 mt-1">
                  Connect with our management consultants for a detailed discussion.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-navy-950 font-semibold px-5 py-2.5 rounded-lg text-sm shrink-0 transition"
              >
                <span>Schedule a Discussion</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
