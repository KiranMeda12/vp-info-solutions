import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Users, CheckCircle2, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { Container } from "@/components/common/Container";

export const metadata: Metadata = {
  title: "HR & Staffing Services",
  description:
    "End-to-end recruitment, staffing, international payroll, statutory labour compliance, and overseas projects by Vinoda Prabhakar Info Solutions Pvt. Ltd.",
  keywords: [
    "HR and Staffing Services Bengaluru",
    "Talent Acquisition and Executive Staffing",
    "Manpower Consultancy Bengaluru",
    "Statutory Labour Compliance PF ESIC PT",
    "International Payroll and Overseas Staffing",
  ],
  alternates: { canonical: "/services/hr-services" },
};

export default function HRServicesPage() {
  return (
    <div>
      <PageHeader
        title="HR & Staffing Services"
        subtitle="End-to-end recruitment, staffing, international payroll, statutory labour compliance, and overseas projects."
        badge="Human Resources Division"
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "HR & Staffing Services" },
        ]}
      />

      <section className="py-16 bg-white">
        <Container>
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-navy-950 font-heading mb-4">
                Core Deliverables
              </h2>
              <ul className="space-y-3">
                {[
                  "Talent acquisition, recruitment & executive staffing",
                  "Payroll processing & complex salary structuring",
                  "Employee onboarding, documentation & HR policies",
                  "Statutory labour compliance (PF, ESIC, PT)",
                  "International Payroll & Global Talent Management",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-700 text-base">
                    <CheckCircle2 className="w-5 h-5 text-[#0d766e] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-center">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-[#0d766e] hover:bg-[#0f6861] text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-3 rounded shadow transition"
              >
                <span>BOOK CONSULTATION</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
