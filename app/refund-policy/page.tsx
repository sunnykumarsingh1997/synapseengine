import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "Refund Policy for SynapseEngine OÜ digital services. Learn about our cancellation and refund terms for software development and consulting projects.",
};

export default function RefundPolicyPage() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Refund Policy
            </h1>
            <p className="text-gray-500">Last updated: December 2025</p>
          </div>

          <div className="prose prose-lg max-w-none">
            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                1. Overview
              </h2>
              <p className="text-gray-600 leading-relaxed">
                At SynapseEngine OÜ, we are committed to delivering high-quality
                digital services. This Refund Policy outlines the terms and
                conditions for refunds related to our software development,
                e-commerce solutions, business automation, and IT consulting
                services.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                2. Nature of Digital Services
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our services are customized digital solutions developed
                specifically for each client. Unlike physical products, digital
                services involve:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>
                  Significant time and resource investment from the start
                </li>
                <li>Custom development that cannot be resold or reused</li>
                <li>
                  Intellectual work and expertise applied to unique requirements
                </li>
                <li>Third-party costs that may be non-recoverable</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-4">
                Therefore, our refund policy differs from standard retail return
                policies.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                3. Project Deposits
              </h2>
              <h3 className="text-xl font-medium text-gray-800 mb-3">
                Deposit Terms
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Most projects require an upfront deposit (typically 30-50% of
                the project value) to commence work. This deposit covers:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-4">
                <li>Initial project planning and setup</li>
                <li>Resource allocation and scheduling</li>
                <li>Third-party software or service procurement</li>
                <li>Initial development work</li>
              </ul>
              <h3 className="text-xl font-medium text-gray-800 mb-3">
                Deposit Refundability
              </h3>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>
                  <strong>Before Work Begins:</strong> Deposits are fully
                  refundable if cancellation occurs before any work has commenced
                  (within 48 hours of payment)
                </li>
                <li>
                  <strong>After Work Begins:</strong> Deposits are generally
                  non-refundable once work has commenced, as they cover work
                  already performed or resources committed
                </li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                4. Project Cancellation
              </h2>
              <h3 className="text-xl font-medium text-gray-800 mb-3">
                Client-Initiated Cancellation
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                If you need to cancel a project:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-4">
                <li>
                  Provide written notice via email to{" "}
                  <a
                    href="mailto:support@synapseengine.ee"
                    className="text-[#0F766E] hover:underline"
                  >
                    support@synapseengine.ee
                  </a>
                </li>
                <li>
                  You will be invoiced for all work completed up to the
                  cancellation date
                </li>
                <li>
                  Any third-party costs incurred are non-refundable
                </li>
                <li>
                  Unused portions of payments (beyond completed work) may be
                  refunded at our discretion
                </li>
              </ul>
              <h3 className="text-xl font-medium text-gray-800 mb-3">
                Calculation of Completed Work
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Work completed will be calculated based on documented hours,
                milestone progress, and deliverables produced. We will provide a
                detailed breakdown upon request.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                5. Milestone-Based Payment Refunds
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                For projects with milestone-based payment structures:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>
                  <strong>Completed Milestones:</strong> Payments for approved
                  and accepted milestones are non-refundable
                </li>
                <li>
                  <strong>Current Milestone:</strong> Partial refunds may be
                  available for in-progress milestones, calculated based on
                  percentage of completion
                </li>
                <li>
                  <strong>Future Milestones:</strong> Payments made in advance
                  for future milestones are refundable in full
                </li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                6. Non-Refundable Items
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                The following are non-refundable under any circumstances:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>
                  <strong>Completed Work:</strong> Any work that has been
                  delivered and approved
                </li>
                <li>
                  <strong>Third-Party Costs:</strong> Software licenses, API
                  subscriptions, domain registrations, hosting fees, etc.
                </li>
                <li>
                  <strong>Consulting Time:</strong> Hours spent in meetings,
                  planning, or advisory sessions
                </li>
                <li>
                  <strong>Rush Fees:</strong> Premium charges for expedited
                  timelines
                </li>
                <li>
                  <strong>Custom Development:</strong> Bespoke code or designs
                  created specifically for your project
                </li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                7. Quality Issues and Disputes
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                If you believe deliverables do not meet the agreed
                specifications:
              </p>
              <ol className="list-decimal pl-6 text-gray-600 space-y-2 mb-4">
                <li>
                  <strong>Report the Issue:</strong> Contact us within 14 days
                  of delivery with specific details of the concern
                </li>
                <li>
                  <strong>Review:</strong> We will review the deliverables
                  against the agreed specifications
                </li>
                <li>
                  <strong>Resolution:</strong> If valid issues are found, we
                  will correct them at no additional cost
                </li>
                <li>
                  <strong>Refund Consideration:</strong> Refunds are only
                  considered if we are unable to resolve legitimate issues
                  within a reasonable timeframe
                </li>
              </ol>
              <p className="text-gray-600 leading-relaxed">
                Disagreements about subjective matters (design preferences,
                features not in scope) are not grounds for refund.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                8. How to Request a Refund
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                To request a refund, please:
              </p>
              <ol className="list-decimal pl-6 text-gray-600 space-y-2">
                <li>
                  Email{" "}
                  <a
                    href="mailto:support@synapseengine.ee"
                    className="text-[#0F766E] hover:underline"
                  >
                    support@synapseengine.ee
                  </a>{" "}
                  with the subject line &ldquo;Refund Request&rdquo;
                </li>
                <li>Include your project name or reference number</li>
                <li>Provide a clear explanation of your refund request</li>
                <li>
                  Attach any relevant documentation or correspondence
                </li>
              </ol>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                9. Refund Processing
              </h2>
              <h3 className="text-xl font-medium text-gray-800 mb-3">
                Review Period
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                All refund requests are reviewed within 5 business days. We will
                notify you of our decision via email.
              </p>
              <h3 className="text-xl font-medium text-gray-800 mb-3">
                Processing Time
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Approved refunds are processed within 14 business days. Refunds
                are issued:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>To the original payment method when possible</li>
                <li>Via bank transfer in EUR (Euros)</li>
                <li>
                  Minus any applicable bank fees or currency conversion costs
                </li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                10. Exceptions
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We may consider exceptions to this policy on a case-by-case
                basis for:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>
                  Significant delays caused by our team beyond agreed timelines
                </li>
                <li>
                  Technical failures on our end that prevent project completion
                </li>
                <li>
                  Documented communication breakdowns attributable to our team
                </li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-4">
                Any exceptions are at the sole discretion of SynapseEngine OÜ
                management.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                11. Changes to This Policy
              </h2>
              <p className="text-gray-600 leading-relaxed">
                We may update this Refund Policy from time to time. Changes will
                be posted on this page with an updated &ldquo;Last updated&rdquo;
                date. The policy in effect at the time of your project agreement
                will apply to that project.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                12. Contact Us
              </h2>
              <p className="text-gray-600 leading-relaxed">
                For questions about this Refund Policy or to request a refund:
              </p>
              <div className="mt-4 p-6 bg-teal-50 rounded-lg">
                <p className="text-gray-700">
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:support@synapseengine.ee"
                    className="text-[#0F766E] hover:underline"
                  >
                    support@synapseengine.ee
                  </a>
                  <br />
                  <br />
                  <strong>Company:</strong>
                  <br />
                  SynapseEngine OÜ
                  <br />
                  Registry code: 17399070
                  <br />
                  Tartu mnt 67/1-13b, Tallinn 10115, Estonia
                  <br />
                  <br />
                  <strong>Response Time:</strong> Within 2 business days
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
