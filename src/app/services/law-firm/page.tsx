import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Scale, CheckCircle2, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { Container } from "@/components/common/Container";

export const metadata: Metadata = {
  title: "Law Firm Services",
  description: "Corporate legal consultancy, commercial contract drafting, regulatory compliance, corporate governance, and professional legal advisory services.",
};

export default function LawFirmPage() {
  return (
    <div>
      <PageHeader
        title="Law Firm Services"
        subtitle="Strategic legal consultancy, regulatory compliance advisory, contract negotiation, and corporate governance for modern businesses."
        badge="Legal Consultancy Division"
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Law Firm Services" },
        ]}
      />

      <section className="py-16 bg-white">
        <Container>
          <div className="max-w-4xl mx-auto space-y-12">
            <div>
              <span className="text-xs font-semibold text-gold-600 uppercase tracking-wider">
                Legal Advisory & Governance
              </span>
              <h2 className="mt-2 text-3xl font-bold text-navy-950 font-heading">
                Corporate Legal Consultancy
              </h2>
              <p className="mt-4 text-slate-700 leading-relaxed">
                Our Legal Consultancy division provides professional guidance to corporate entities, partnerships, and private businesses. We assist management teams in navigating complex statutory frameworks, commercial agreements, and dispute prevention strategies.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: "Corporate Legal Advisory",
                  desc: "Counsel on business structure, corporate affairs, board compliance, and commercial obligations.",
                },
                {
                  title: "Contract Drafting & Vetting",
                  desc: "Drafting, reviewing, and negotiating commercial contracts, NDAs, vendor agreements, and employment covenants.",
                },
                {
                  title: "Statutory & Regulatory Compliance",
                  desc: "Guidance on adherence to national, state, and municipal regulations governing business operations.",
                },
                {
                  title: "Intellectual Property Advisory",
                  desc: "Consultancy on trademark applications, copyright protections, and safeguarding corporate trade secrets.",
                },
                {
                  title: "Dispute Mitigation & Advisory",
                  desc: "Pre-litigation legal counseling, mediation advisory, arbitration guidance, and contractual resolution.",
                },
                {
                  title: "Corporate Governance & Filings",
                  desc: "Advising corporate boards on transparency standards, director responsibilities, and legal disclosures.",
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
                  Consult with our legal advisory team
                </h3>
                <p className="text-sm text-slate-300 mt-1">
                  Connect with experienced corporate counsel for confidential advisory.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-navy-950 font-semibold px-5 py-2.5 rounded-lg text-sm shrink-0 transition"
              >
                <span>Request Legal Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
