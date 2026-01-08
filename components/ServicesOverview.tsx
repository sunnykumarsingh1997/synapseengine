"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Code2,
  ShoppingCart,
  Workflow,
  Lightbulb,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "SaaS & Software Development",
    description:
      "Custom Shopify apps, web applications, CRM systems, and API integrations built with modern technologies.",
    features: ["Shopify App Development", "React & Node.js Stack", "API Integrations"],
    href: "/services#saas",
    color: "from-teal-500 to-teal-600",
    bgColor: "bg-teal-50",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    description:
      "Complete e-commerce setup, payment integrations, platform migrations, and conversion optimization.",
    features: ["Shopify Setup", "Payment Gateways", "Platform Migrations"],
    href: "/services#ecommerce",
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    icon: Workflow,
    title: "Business Automation",
    description:
      "Streamline operations with custom workflows, dashboards, data integrations, and process digitization.",
    features: ["Workflow Automation", "Custom Dashboards", "Data Integration"],
    href: "/services#automation",
    color: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    icon: Lightbulb,
    title: "IT Consulting",
    description:
      "Strategic guidance for startups and SMBs on technology decisions, e-commerce, and digital transformation.",
    features: ["Technical Strategy", "E-commerce Advisory", "Digital Transformation"],
    href: "/services#consulting",
    color: "from-amber-500 to-amber-600",
    bgColor: "bg-amber-50",
  },
];

export default function ServicesOverview() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-teal-50 text-[#0F766E] text-sm font-medium rounded-full mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            End-to-End Digital Solutions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From concept to deployment, we deliver tailored solutions that help
            your business thrive in the digital landscape.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                href={service.href}
                className="group block p-8 bg-white rounded-2xl border border-gray-100 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-100/50 transition-all duration-300"
              >
                <div
                  className={`w-14 h-14 rounded-xl ${service.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <service.icon
                    className={`w-7 h-7 bg-gradient-to-r ${service.color} text-transparent`}
                    style={{
                      stroke: service.color.includes("teal")
                        ? "#0F766E"
                        : service.color.includes("blue")
                        ? "#1E40AF"
                        : service.color.includes("purple")
                        ? "#7C3AED"
                        : "#D97706",
                    }}
                  />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#0F766E] transition-colors">
                  {service.title}
                </h3>

                <p className="text-gray-600 mb-4">{service.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="flex items-center text-[#0F766E] font-medium">
                  Learn more
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#0F766E] to-[#0D5A54] text-white font-semibold rounded-full hover:shadow-lg hover:shadow-teal-300/30 transition-all"
          >
            View All Services
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
