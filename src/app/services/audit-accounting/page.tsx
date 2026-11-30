import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Calculator, CheckCircle2, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { Container } from "@/components/common/Container";

export const metadata: Metadata = {
  title: "Audit & Accounting Services",
  description:
    "Statutory audits, tax filing, bank reconciliation, financial statements, and monthly MIS reporting by Vinoda Prabhakar Info Solutions Pvt. Ltd.",
};

export default function AuditAccountingPage() {
  return (
    <div>
      <PageHeader
        title="Audit & Accounting Services"
        subtitle="Statutory audits, tax filing, bank reconciliation, financial statements, and monthly MIS reporting."
        badge="Financial Governance Division"
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Audit & Accounting" },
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
                  "Books of accounts maintenance & ledger reviews",
                  "Audit and tax audit support (Income Tax & GST)",
                  "Bank reconciliation & monthly MIS generation",
                  "Accounts finalization, P&L & Balance Sheet prep",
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
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#EAB308] to-[#D97706] hover:from-[#F59E0B] hover:to-[#B45309] text-[#0C1E2A] text-xs sm:text-sm font-black uppercase tracking-wider px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5"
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
