import React from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/common/PageHeader";
import { Container } from "@/components/common/Container";
import { COMPANY_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy and data governance practices of ${COMPANY_INFO.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div>
      <PageHeader
        title="Privacy Policy"
        subtitle="Our commitment to safeguarding client information, data confidentiality, and statutory privacy compliance."
        badge="Governance & Legal"
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />

      <section className="py-16 bg-white">
        <Container>
          <div className="max-w-4xl mx-auto prose prose-slate text-slate-700 space-y-6">
            <h2 className="text-2xl font-bold text-navy-950 font-heading">1. Introduction</h2>
            <p>
              {COMPANY_INFO.name} (&quot;Company&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is dedicated to upholding the highest standards of confidentiality, data integrity, and compliance across all our business divisions including Tally Prime services, legal consultancy, auditing and CA services, GR consultancy, and media operations.
            </p>

            <h2 className="text-2xl font-bold text-navy-950 font-heading">2. Information Collection</h2>
            <p>
              We collect information provided directly by clients during consultations, service inquiries, contractual engagements, and technical support requests. This may include contact credentials, corporate business details, financial data necessary for auditing or accounting, and relevant documentation.
            </p>

            <h2 className="text-2xl font-bold text-navy-950 font-heading">3. Use of Information</h2>
            <p>
              Client information is utilized strictly for executing contracted professional services, providing technical support, fulfilling statutory compliance mandates, preparing audit reports, and direct corporate communications. We do not sell, rent, or lease client information to third parties.
            </p>

            <h2 className="text-2xl font-bold text-navy-950 font-heading">4. Data Security & Confidentiality</h2>
            <p>
              We maintain rigorous technical and administrative safeguards to prevent unauthorized access, disclosure, or misuse of proprietary client records, accounting files, and legal documentation.
            </p>

            <h2 className="text-2xl font-bold text-navy-950 font-heading">5. Contact Information</h2>
            <p>
              For questions concerning this Privacy Policy or data governance practices, please reach out to our corporate office at{" "}
              <a href={`mailto:${COMPANY_INFO.email}`} className="text-gold-600 font-semibold underline">
                {COMPANY_INFO.email}
              </a>.
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
