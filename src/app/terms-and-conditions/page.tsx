import React from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/common/PageHeader";
import { Container } from "@/components/common/Container";
import { COMPANY_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Terms and conditions governing professional engagement and website utilization for ${COMPANY_INFO.name}.`,
};

export default function TermsPage() {
  return (
    <div>
      <PageHeader
        title="Terms and Conditions"
        subtitle="General terms of service, engagement protocols, and website terms of use for corporate clients."
        badge="Governance & Legal"
        breadcrumbs={[{ label: "Terms & Conditions" }]}
      />

      <section className="py-16 bg-white">
        <Container>
          <div className="max-w-4xl mx-auto prose prose-slate text-slate-700 space-y-6">
            <h2 className="text-2xl font-bold text-navy-950 font-heading">1. Scope of Engagement</h2>
            <p>
              These Terms and Conditions govern the use of this website and outline general terms of business applicable to professional services rendered by {COMPANY_INFO.name}. Specific engagements with individual divisions—including Tally Prime solutions, legal advisory, auditing & taxation, management consulting, and media services—are governed by definitive client engagement letters, contracts, or service level agreements (SLAs).
            </p>

            <h2 className="text-2xl font-bold text-navy-950 font-heading">2. Professional Services & Advisory</h2>
            <p>
              Information published on this website is for corporate informational purposes only and does not constitute formal legal counsel, statutory audit sign-off, or binding financial advisory prior to formal contractual engagement.
            </p>

            <h2 className="text-2xl font-bold text-navy-950 font-heading">3. Intellectual Property</h2>
            <p>
              All trademarks, logos, brand assets, site architecture, and published materials belong to {COMPANY_INFO.name} or their respective trademark holders (including Tally Solutions for Tally Prime marks).
            </p>

            <h2 className="text-2xl font-bold text-navy-950 font-heading">4. Limitation of Liability</h2>
            <p>
              While reasonable efforts are made to ensure accuracy of corporate information, {COMPANY_INFO.name} shall not be liable for incidental or consequential damages arising from reliance on preliminary informational content without verified consultation.
            </p>

            <h2 className="text-2xl font-bold text-navy-950 font-heading">5. Governing Law</h2>
            <p>
              These terms and all professional engagements are governed by and construed in accordance with the laws of India, subject to the jurisdiction of competent courts.
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
