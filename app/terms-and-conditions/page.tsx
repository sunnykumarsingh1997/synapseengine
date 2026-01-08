import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions for SynapseEngine OÜ services. Read our terms of service for software development, e-commerce, and consulting services.",
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Terms & Conditions
            </h1>
            <p className="text-gray-500">Last updated: December 2025</p>
          </div>

          <div className="prose prose-lg max-w-none">
            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                1. Introduction
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                These Terms and Conditions (&ldquo;Terms&rdquo;) govern the
                provision of services by SynapseEngine OÜ
                (&ldquo;Company,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or
                &ldquo;us&rdquo;) to clients (&ldquo;Client,&rdquo;
                &ldquo;you,&rdquo; or &ldquo;your&rdquo;).
              </p>
              <div className="bg-gray-50 p-6 rounded-lg mb-4">
                <p className="text-gray-700">
                  <strong>Service Provider:</strong>
                  <br />
                  SynapseEngine OÜ
                  <br />
                  Registry code: 17399070
                  <br />
                  Tartu mnt 67/1-13b, Kesklinna linnaosa
                  <br />
                  Tallinn, Harju maakond, 10115, Estonia
                </p>
              </div>
              <p className="text-gray-600 leading-relaxed">
                By engaging our services, you agree to be bound by these Terms.
                Please read them carefully before proceeding with any project or
                service request.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                2. Services Provided
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                SynapseEngine OÜ provides digital services including but not
                limited to:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>
                  <strong>SaaS & Software Development:</strong> Custom
                  application development, Shopify app development, API
                  integrations, and CRM systems
                </li>
                <li>
                  <strong>E-commerce Solutions:</strong> Shopify store setup and
                  customization, payment gateway integrations, platform
                  migrations
                </li>
                <li>
                  <strong>Business Automation:</strong> Workflow automation,
                  custom dashboards, data integration, and process digitization
                </li>
                <li>
                  <strong>IT Consulting:</strong> Technical strategy, e-commerce
                  advisory, and digital transformation consulting
                </li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-4">
                Specific deliverables and scope for each project will be defined
                in individual proposals or Statements of Work (SOW).
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                3. Engagement and Proposals
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Each project engagement begins with:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Initial consultation to understand requirements</li>
                <li>
                  Written proposal or SOW outlining scope, timeline, and pricing
                </li>
                <li>
                  Client acceptance of the proposal (written or electronic)
                </li>
                <li>Payment of initial deposit as specified in the proposal</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-4">
                A binding contract is formed upon client acceptance of the
                proposal and receipt of any required deposit.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                4. Client Obligations
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                The Client agrees to:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>
                  Provide accurate and complete information required for the
                  project
                </li>
                <li>
                  Respond to queries and provide feedback within reasonable
                  timeframes
                </li>
                <li>
                  Grant necessary access to systems, accounts, and platforms as
                  required
                </li>
                <li>
                  Ensure all content and materials provided do not infringe
                  third-party rights
                </li>
                <li>Make payments according to the agreed schedule</li>
                <li>
                  Designate a point of contact for project communications
                </li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-4">
                Delays caused by failure to meet these obligations may result in
                timeline adjustments and additional charges.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                5. Payment Terms
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                All payments are processed in Euros (EUR) unless otherwise
                agreed in writing.
              </p>
              <h3 className="text-xl font-medium text-gray-800 mb-3">
                Payment Structure
              </h3>
              <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-4">
                <li>
                  <strong>Deposit:</strong> Typically 30-50% of project value
                  upon acceptance
                </li>
                <li>
                  <strong>Milestone Payments:</strong> As specified in the
                  proposal based on project phases
                </li>
                <li>
                  <strong>Final Payment:</strong> Remaining balance due upon
                  project completion and before final delivery
                </li>
              </ul>
              <h3 className="text-xl font-medium text-gray-800 mb-3">
                Invoicing
              </h3>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>
                  Invoices are issued with a 14-day payment term unless
                  otherwise agreed
                </li>
                <li>
                  Late payments may incur interest at the Estonian statutory
                  rate
                </li>
                <li>
                  We reserve the right to suspend work on overdue accounts
                </li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                6. Intellectual Property Rights
              </h2>
              <h3 className="text-xl font-medium text-gray-800 mb-3">
                Client Materials
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                The Client retains all rights to content, materials, and data
                provided to us for the project.
              </p>
              <h3 className="text-xl font-medium text-gray-800 mb-3">
                Deliverables
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Upon full payment, the Client receives:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-4">
                <li>
                  Full ownership of custom code developed specifically for the
                  project
                </li>
                <li>License to use any third-party components incorporated</li>
                <li>All project documentation and source files</li>
              </ul>
              <h3 className="text-xl font-medium text-gray-800 mb-3">
                Our Rights
              </h3>
              <p className="text-gray-600 leading-relaxed">
                We retain the right to use general knowledge, skills, and
                non-confidential techniques developed during the project. We may
                use anonymized project descriptions in our portfolio unless the
                Client requests otherwise in writing.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                7. Confidentiality
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Both parties agree to keep confidential any proprietary
                information shared during the engagement. This obligation
                survives the termination of the agreement. Confidential
                information excludes information that is publicly available,
                independently developed, or received from third parties without
                restriction.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                8. Warranties and Disclaimers
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We warrant that:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-4">
                <li>Services will be performed with professional skill and care</li>
                <li>Deliverables will substantially conform to agreed specifications</li>
                <li>We have the right to provide the services offered</li>
              </ul>
              <p className="text-gray-600 leading-relaxed">
                We do not warrant that deliverables will be error-free or that
                they will meet all of the Client&apos;s business objectives. We
                are not responsible for third-party services, platforms, or APIs
                that may affect project functionality.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                9. Limitation of Liability
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                To the maximum extent permitted by law:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>
                  Our total liability for any claims shall not exceed the total
                  fees paid by the Client for the relevant project
                </li>
                <li>
                  We are not liable for indirect, incidental, consequential, or
                  punitive damages
                </li>
                <li>
                  We are not liable for loss of profits, data, or business
                  opportunities
                </li>
                <li>
                  Claims must be brought within 12 months of the event giving
                  rise to the claim
                </li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                10. Termination
              </h2>
              <h3 className="text-xl font-medium text-gray-800 mb-3">
                By Client
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                The Client may terminate the agreement with 14 days written
                notice. The Client remains liable for all work completed up to
                the termination date and any non-refundable third-party costs.
              </p>
              <h3 className="text-xl font-medium text-gray-800 mb-3">
                By SynapseEngine
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                We may terminate the agreement if:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Payment is overdue by more than 30 days</li>
                <li>The Client materially breaches these Terms</li>
                <li>The Client becomes insolvent</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-4">
                Upon termination, we will deliver all completed work for which
                payment has been received.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                11. Force Majeure
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Neither party shall be liable for delays or failures caused by
                circumstances beyond reasonable control, including natural
                disasters, war, government actions, pandemic, or widespread
                internet or power outages.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                12. Dispute Resolution
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Any disputes arising from these Terms or our services shall be
                resolved as follows:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>
                  <strong>Negotiation:</strong> Parties will first attempt to
                  resolve disputes through good-faith negotiation
                </li>
                <li>
                  <strong>Mediation:</strong> If negotiation fails, parties may
                  agree to mediation
                </li>
                <li>
                  <strong>Litigation:</strong> Unresolved disputes shall be
                  submitted to the exclusive jurisdiction of Harju County Court,
                  Estonia
                </li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                13. Governing Law
              </h2>
              <p className="text-gray-600 leading-relaxed">
                These Terms are governed by and construed in accordance with the
                laws of the Republic of Estonia, without regard to conflict of
                law principles.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                14. Amendments
              </h2>
              <p className="text-gray-600 leading-relaxed">
                We may update these Terms from time to time. Changes will be
                posted on our website with an updated &ldquo;Last updated&rdquo;
                date. Continued use of our services after changes constitutes
                acceptance of the updated Terms. Existing contracts will be
                governed by the Terms in effect at the time of contract
                formation.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                15. Severability
              </h2>
              <p className="text-gray-600 leading-relaxed">
                If any provision of these Terms is found to be unenforceable,
                the remaining provisions will continue in full force and effect.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                16. Contact
              </h2>
              <p className="text-gray-600 leading-relaxed">
                For questions about these Terms, please contact:
              </p>
              <div className="mt-4 p-4 bg-teal-50 rounded-lg">
                <p className="text-gray-700">
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:hello@synapseengine.ee"
                    className="text-[#0F766E] hover:underline"
                  >
                    hello@synapseengine.ee
                  </a>
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
