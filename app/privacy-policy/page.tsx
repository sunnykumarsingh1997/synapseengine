import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for SynapseEngine OÜ. Learn how we collect, use, and protect your personal data in compliance with GDPR.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Privacy Policy
            </h1>
            <p className="text-gray-500">Last updated: December 2025</p>
          </div>

          <div className="prose prose-lg max-w-none">
            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                1. Data Controller
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                The data controller responsible for your personal data is:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg mb-4">
                <p className="text-gray-700">
                  <strong>SynapseEngine OÜ</strong>
                  <br />
                  Registry code: 17399070
                  <br />
                  Tartu mnt 67/1-13b, Kesklinna linnaosa
                  <br />
                  Tallinn, Harju maakond, 10115
                  <br />
                  Estonia
                  <br />
                  <br />
                  Email:{" "}
                  <a
                    href="mailto:privacy@synapseengine.ee"
                    className="text-[#0F766E] hover:underline"
                  >
                    privacy@synapseengine.ee
                  </a>
                </p>
              </div>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                2. Information We Collect
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We collect information that you provide directly to us,
                including:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-4">
                <li>
                  <strong>Contact Information:</strong> Name, email address,
                  phone number, company name when you contact us or request our
                  services
                </li>
                <li>
                  <strong>Project Information:</strong> Details about your
                  business needs, project requirements, and technical
                  specifications
                </li>
                <li>
                  <strong>Communication Data:</strong> Records of correspondence
                  with our team
                </li>
                <li>
                  <strong>Payment Information:</strong> Billing details for
                  invoicing purposes (processed through secure payment providers)
                </li>
              </ul>

              <h3 className="text-xl font-medium text-gray-800 mb-3">
                Automatically Collected Information
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                When you visit our website, we may automatically collect:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>IP address and general location data</li>
                <li>Browser type and version</li>
                <li>Pages visited and time spent on our website</li>
                <li>Referring website addresses</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                3. How We Use Your Information
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We use your personal data for the following purposes:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>To provide and deliver our services</li>
                <li>To communicate with you about projects and inquiries</li>
                <li>To process payments and send invoices</li>
                <li>To improve our website and services</li>
                <li>To comply with legal obligations</li>
                <li>
                  To send occasional updates about our services (with your
                  consent)
                </li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                4. Legal Basis for Processing (GDPR)
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Under the General Data Protection Regulation (GDPR), we process
                your data based on the following legal grounds:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>
                  <strong>Contract Performance:</strong> Processing necessary to
                  fulfill our contractual obligations to you
                </li>
                <li>
                  <strong>Legitimate Interests:</strong> Processing necessary
                  for our legitimate business interests, such as improving our
                  services
                </li>
                <li>
                  <strong>Consent:</strong> Where you have given explicit
                  consent for specific processing activities
                </li>
                <li>
                  <strong>Legal Obligations:</strong> Processing required to
                  comply with applicable laws
                </li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                5. Cookies and Tracking
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our website uses cookies and similar technologies to enhance
                your experience. These include:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>
                  <strong>Essential Cookies:</strong> Required for the website
                  to function properly
                </li>
                <li>
                  <strong>Analytics Cookies:</strong> Help us understand how
                  visitors use our website
                </li>
                <li>
                  <strong>Preference Cookies:</strong> Remember your settings
                  and preferences
                </li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-4">
                You can control cookies through your browser settings. Disabling
                certain cookies may affect website functionality.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                6. Data Sharing
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We do not sell your personal data. We may share your information
                with:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>
                  <strong>Service Providers:</strong> Third-party vendors who
                  assist in delivering our services (hosting, payment
                  processing, analytics)
                </li>
                <li>
                  <strong>Legal Requirements:</strong> When required by law or
                  to protect our legal rights
                </li>
                <li>
                  <strong>Business Transfers:</strong> In connection with a
                  merger, acquisition, or sale of business assets
                </li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-4">
                All third-party service providers are required to maintain the
                confidentiality and security of your data.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                7. International Data Transfers
              </h2>
              <p className="text-gray-600 leading-relaxed">
                As an Estonian company operating within the EU, your data is
                primarily processed within the European Economic Area (EEA). If
                we transfer data outside the EEA, we ensure appropriate
                safeguards are in place, such as Standard Contractual Clauses or
                adequacy decisions.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                8. Data Retention
              </h2>
              <p className="text-gray-600 leading-relaxed">
                We retain your personal data only for as long as necessary to
                fulfill the purposes for which it was collected, including legal
                and accounting requirements. Project-related data is typically
                retained for 7 years following project completion. Contact form
                submissions are retained for 2 years unless a business
                relationship is established.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                9. Your Rights
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Under the GDPR, you have the following rights:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>
                  <strong>Right of Access:</strong> Request a copy of your
                  personal data
                </li>
                <li>
                  <strong>Right to Rectification:</strong> Request correction of
                  inaccurate data
                </li>
                <li>
                  <strong>Right to Erasure:</strong> Request deletion of your
                  data (&ldquo;right to be forgotten&rdquo;)
                </li>
                <li>
                  <strong>Right to Restrict Processing:</strong> Request
                  limitation of how we use your data
                </li>
                <li>
                  <strong>Right to Data Portability:</strong> Receive your data
                  in a portable format
                </li>
                <li>
                  <strong>Right to Object:</strong> Object to processing based
                  on legitimate interests
                </li>
                <li>
                  <strong>Right to Withdraw Consent:</strong> Withdraw consent
                  at any time where processing is based on consent
                </li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-4">
                To exercise any of these rights, please contact us at{" "}
                <a
                  href="mailto:privacy@synapseengine.ee"
                  className="text-[#0F766E] hover:underline"
                >
                  privacy@synapseengine.ee
                </a>
                .
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                10. Data Security
              </h2>
              <p className="text-gray-600 leading-relaxed">
                We implement appropriate technical and organizational measures
                to protect your personal data against unauthorized access,
                alteration, disclosure, or destruction. This includes
                encryption, access controls, and regular security assessments.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                11. Changes to This Policy
              </h2>
              <p className="text-gray-600 leading-relaxed">
                We may update this Privacy Policy from time to time. We will
                notify you of any significant changes by posting the updated
                policy on our website with a new &ldquo;Last updated&rdquo;
                date.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                12. Supervisory Authority
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                If you believe we have not handled your data appropriately, you
                have the right to lodge a complaint with the Estonian Data
                Protection Inspectorate:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700">
                  <strong>Andmekaitse Inspektsioon</strong>
                  <br />
                  Tatari 39, 10134 Tallinn, Estonia
                  <br />
                  Phone: +372 627 4135
                  <br />
                  Website: www.aki.ee
                </p>
              </div>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                13. Contact Us
              </h2>
              <p className="text-gray-600 leading-relaxed">
                For any questions about this Privacy Policy or our data
                practices, please contact:
              </p>
              <div className="mt-4 p-4 bg-teal-50 rounded-lg">
                <p className="text-gray-700">
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:privacy@synapseengine.ee"
                    className="text-[#0F766E] hover:underline"
                  >
                    privacy@synapseengine.ee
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
