import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Calculator, CheckCircle2, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { Container } from "@/components/common/Container";

export const metadata: Metadata = {
  title: "Auditor & CA Services",
  description: "Independent auditing, corporate taxation, statutory filings, accounting oversight, and regulatory compliance services.",
};

export default function AuditCAPage() {
  return (
    <div>
      <PageHeader
        title="Auditor & CA Services"
        subtitle="Independent audit, direct and indirect taxation, financial compliance, and rigorous accounting advisory for enterprises."
        badge="Audit & Financial Compliance Division"
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Auditor & CA Services" },
        ]}
      />

      <section className="py-16 bg-white">
        <Container>
          <div className="max-w-4xl mx-auto space-y-12">
            <div>
              <span className="text-xs font-semibold text-gold-600 uppercase tracking-wider">
                Financial Integrity & Taxation
              </span>
              <h2 className="mt-2 text-3xl font-bold text-navy-950 font-heading">
                Audit, Taxation & Compliance Advisory
              </h2>
              <p className="mt-4 text-slate-700 leading-relaxed">
                Our Auditor & CA division ensures financial precision, transparent accounting records, and total adherence to statutory taxation frameworks. We help businesses optimize tax strategies legally while maintaining audit readiness at all times.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: "Statutory & Internal Auditing",
                  desc: "Comprehensive review of books of accounts, internal control assessments, and independent statutory audits.",
                },
                {
                  title: "Corporate & Direct Taxation",
                  desc: "Income tax calculation, advance tax filings, tax audit reports, and representation before authorities.",
                },
                {
                  title: "GST Advisory & Filing",
                  desc: "Monthly/quarterly GST returns, annual reconciliations, input tax credit audits, and refund handling.",
                },
                {
                  title: "Financial Statement Preparation",
                  desc: "Balance sheet compilation, profit & loss analysis, cash-flow structuring, and compliance reporting.",
                },
                {
                  title: "Company Secretarial & ROC Compliance",
                  desc: "Registrar of Companies (ROC) annual returns, board resolutions, and statutory register maintenance.",
                },
                {
                  title: "Payroll & Deductions Compliance",
                  desc: "TDS deductions, PF/ESI reconciliation, tax-deducted certificates, and compliance monitoring.",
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
                  Need professional audit or tax advisory?
                </h3>
                <p className="text-sm text-slate-300 mt-1">
                  Connect with our financial consulting team to discuss your requirements.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-navy-950 font-semibold px-5 py-2.5 rounded-lg text-sm shrink-0 transition"
              >
                <span>Request Financial Review</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
