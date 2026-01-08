import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import {
  Globe,
  Shield,
  Users,
  Zap,
  MapPin,
  Building2,
  CheckCircle2,
  Award,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about SynapseEngine OÜ, an Estonian digital services company founded to help global businesses with software development, e-commerce, and IT consulting.",
};

const values = [
  {
    icon: Zap,
    title: "Technical Excellence",
    description:
      "We stay at the forefront of technology, delivering solutions that are modern, scalable, and built to last.",
  },
  {
    icon: Users,
    title: "Client Partnership",
    description:
      "We work alongside our clients as partners, not just vendors. Your success is our success.",
  },
  {
    icon: Shield,
    title: "Trust & Transparency",
    description:
      "Clear communication, honest timelines, and complete transparency in everything we do.",
  },
  {
    icon: Globe,
    title: "Global Mindset",
    description:
      "Based in Estonia, serving clients worldwide with an understanding of diverse markets.",
  },
];

const whyEstonia = [
  "EU member state with full GDPR compliance",
  "World-leading digital infrastructure",
  "E-Residency program for global entrepreneurs",
  "Business-friendly regulatory environment",
  "Strategic location bridging East and West",
  "Strong tech talent pool and startup ecosystem",
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-16 md:py-24 gradient-hero">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block px-4 py-1.5 bg-teal-50 text-[#0F766E] text-sm font-medium rounded-full mb-4">
                  About Us
                </span>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  Building Digital
                  <br />
                  <span className="gradient-text">Futures Together</span>
                </h1>
                <p className="text-lg text-gray-600 mb-8">
                  SynapseEngine OÜ is an Estonian digital services company
                  founded to bridge the gap between technical excellence and
                  business outcomes. We help companies across the EU, US, and
                  globally to build, scale, and optimize their digital presence.
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-5 h-5 text-[#0F766E]" />
                    <span>Tallinn, Estonia</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Building2 className="w-5 h-5 text-[#0F766E]" />
                    <span>Est. 2025</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  Company Information
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-500">Legal Name</div>
                    <div className="font-semibold text-gray-900">
                      SynapseEngine OÜ
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Registry Code</div>
                    <div className="font-semibold text-gray-900">17399070</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Registered Address</div>
                    <div className="font-semibold text-gray-900">
                      Tartu mnt 67/1-13b, Kesklinna linnaosa
                      <br />
                      Tallinn, Harju maakond, 10115
                      <br />
                      Estonia
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Registry</div>
                    <div className="font-semibold text-gray-900">
                      Tartu District Court Registry Department
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Share Capital</div>
                    <div className="font-semibold text-gray-900">€500</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Legal Form</div>
                    <div className="font-semibold text-gray-900">
                      OÜ (Private Limited Company)
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-2xl p-8 md:p-12">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#0F766E] to-[#1E40AF] flex items-center justify-center text-white text-3xl font-bold mb-6">
                    KB
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Kiran Varma Bellapukonda
                  </h3>
                  <p className="text-[#0F766E] font-medium mb-4">
                    Founder & Board Member
                  </p>
                  <p className="text-gray-600">
                    A developer and consultant with a passion for building
                    digital solutions that make a real difference. With
                    experience spanning e-commerce, SaaS development, and
                    business automation, Kiran founded SynapseEngine to help
                    businesses worldwide leverage technology for growth.
                  </p>
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Meet Our Founder
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  SynapseEngine was founded with a clear vision: to provide
                  world-class digital services from a trusted EU base. We
                  combine deep technical expertise with a genuine understanding
                  of business challenges.
                </p>
                <p className="text-lg text-gray-600 mb-6">
                  Our approach is simple — we treat every project as if it were
                  our own, bringing the same dedication, attention to detail,
                  and commitment to excellence that we would expect for
                  ourselves.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 px-4 py-2 bg-teal-50 rounded-full text-[#0F766E] text-sm font-medium">
                    <Award className="w-4 h-4" />
                    Shopify Expert
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full text-[#1E40AF] text-sm font-medium">
                    <Award className="w-4 h-4" />
                    Full-Stack Developer
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Our Values
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                The principles that guide everything we do.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6 text-[#0F766E]" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Estonia Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Why We Chose Estonia
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Estonia is one of the world&apos;s most digitally advanced
                  nations, pioneering e-governance, digital identity, and the
                  e-Residency program. As an EU member state, operating from
                  Estonia gives our clients confidence in compliance, security,
                  and reliability.
                </p>
                <ul className="space-y-3">
                  {whyEstonia.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#0F766E] mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-br from-[#0F766E] to-[#1E40AF] rounded-2xl p-8 md:p-12 text-white">
                <Globe className="w-16 h-16 mb-6 opacity-80" />
                <h3 className="text-2xl font-bold mb-4">EU Business Benefits</h3>
                <p className="text-white/80 mb-6">
                  As an Estonian OÜ (Private Limited Company), we offer our
                  clients all the advantages of working with an EU-registered
                  business:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-white rounded-full" />
                    Full GDPR compliance
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-white rounded-full" />
                    EU invoicing and contracts
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-white rounded-full" />
                    Transparent business practices
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-white rounded-full" />
                    Strong legal framework
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
