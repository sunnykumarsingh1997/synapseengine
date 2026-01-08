import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import {
  Code2,
  ShoppingCart,
  Workflow,
  Lightbulb,
  CheckCircle2,
  Smartphone,
  Database,
  Globe,
  CreditCard,
  BarChart3,
  Settings,
  Users,
  Zap,
  Shield,
  Clock,
  HeadphonesIcon,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore our digital services: SaaS development, e-commerce solutions, business automation, and IT consulting for global businesses.",
};

const services = [
  {
    id: "saas",
    icon: Code2,
    title: "SaaS & Software Development",
    description:
      "We build custom software solutions that solve real business problems. From Shopify apps to complex web applications, our development team delivers scalable, maintainable code.",
    features: [
      {
        icon: Smartphone,
        title: "Shopify App Development",
        description:
          "Custom Shopify apps tailored to your store's unique requirements",
      },
      {
        icon: Globe,
        title: "Web Application Development",
        description:
          "Modern React + Node.js applications built for performance",
      },
      {
        icon: Database,
        title: "CRM Systems",
        description: "Custom CRM solutions to manage your customer relationships",
      },
      {
        icon: Zap,
        title: "API Integrations",
        description:
          "Connect your systems with third-party services seamlessly",
      },
    ],
    color: "teal",
  },
  {
    id: "ecommerce",
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    description:
      "Launch and scale your online store with our comprehensive e-commerce services. We handle everything from setup to optimization.",
    features: [
      {
        icon: Settings,
        title: "Shopify Setup & Customization",
        description: "Complete store setup with custom theme development",
      },
      {
        icon: CreditCard,
        title: "Payment Gateway Integration",
        description: "Stripe, Razorpay, and cross-border payment solutions",
      },
      {
        icon: Globe,
        title: "Platform Migrations",
        description: "Seamless migration from any platform to Shopify",
      },
      {
        icon: BarChart3,
        title: "Conversion Optimization",
        description: "Data-driven improvements to increase your sales",
      },
    ],
    color: "blue",
  },
  {
    id: "automation",
    icon: Workflow,
    title: "Business Automation",
    description:
      "Eliminate manual tasks and streamline your operations with custom automation solutions that save time and reduce errors.",
    features: [
      {
        icon: Workflow,
        title: "Workflow Automation",
        description: "Automate repetitive tasks and complex workflows",
      },
      {
        icon: BarChart3,
        title: "Custom Dashboards",
        description: "Real-time insights and reporting for your business",
      },
      {
        icon: Database,
        title: "Data Integration",
        description: "Connect all your platforms and centralize data",
      },
      {
        icon: Settings,
        title: "Process Digitization",
        description: "Transform manual processes into digital workflows",
      },
    ],
    color: "purple",
  },
  {
    id: "consulting",
    icon: Lightbulb,
    title: "IT Consulting",
    description:
      "Get expert guidance on technology decisions, e-commerce strategy, and digital transformation from our experienced consultants.",
    features: [
      {
        icon: Users,
        title: "Technical Consulting for Startups",
        description: "Strategic technology guidance for growing companies",
      },
      {
        icon: ShoppingCart,
        title: "E-commerce Strategy",
        description: "Comprehensive planning for online retail success",
      },
      {
        icon: CreditCard,
        title: "Cross-border Payments Advisory",
        description: "Navigate international payment complexities",
      },
      {
        icon: Zap,
        title: "Digital Transformation",
        description: "Modernize your business for the digital age",
      },
    ],
    color: "amber",
  },
];

const whyChooseUs = [
  {
    icon: Shield,
    title: "EU Registered Company",
    description: "Full GDPR compliance and EU business standards",
  },
  {
    icon: Clock,
    title: "Timely Delivery",
    description: "We respect deadlines and keep you informed",
  },
  {
    icon: HeadphonesIcon,
    title: "Ongoing Support",
    description: "Post-launch support and maintenance included",
  },
  {
    icon: Users,
    title: "Dedicated Team",
    description: "Direct access to your project team",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-16 md:py-24 gradient-hero">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block px-4 py-1.5 bg-teal-50 text-[#0F766E] text-sm font-medium rounded-full mb-4">
              Our Services
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Digital Solutions That
              <br />
              <span className="gradient-text">Drive Results</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From custom software development to strategic consulting, we
              provide comprehensive digital services for businesses worldwide.
            </p>
          </div>
        </section>

        {/* Services Detail */}
        {services.map((service, index) => (
          <section
            key={service.id}
            id={service.id}
            className={`py-16 md:py-24 ${index % 2 === 1 ? "bg-gray-50" : "bg-white"}`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div
                    className={`w-16 h-16 rounded-2xl bg-${service.color}-50 flex items-center justify-center mb-6`}
                    style={{
                      backgroundColor:
                        service.color === "teal"
                          ? "#F0FDFA"
                          : service.color === "blue"
                          ? "#EFF6FF"
                          : service.color === "purple"
                          ? "#FAF5FF"
                          : "#FFFBEB",
                    }}
                  >
                    <service.icon
                      className="w-8 h-8"
                      style={{
                        color:
                          service.color === "teal"
                            ? "#0F766E"
                            : service.color === "blue"
                            ? "#1E40AF"
                            : service.color === "purple"
                            ? "#7C3AED"
                            : "#D97706",
                      }}
                    />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-gray-600 mb-8">
                    {service.description}
                  </p>
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#0F766E] to-[#0D5A54] text-white font-semibold rounded-full hover:shadow-lg transition-all"
                  >
                    Get Started
                  </a>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {service.features.map((feature) => (
                      <div
                        key={feature.title}
                        className="p-6 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                      >
                        <feature.icon
                          className="w-8 h-8 mb-4"
                          style={{
                            color:
                              service.color === "teal"
                                ? "#0F766E"
                                : service.color === "blue"
                                ? "#1E40AF"
                                : service.color === "purple"
                                ? "#7C3AED"
                                : "#D97706",
                          }}
                        />
                        <h3 className="font-semibold text-gray-900 mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {feature.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* Why Choose Us */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Why Choose SynapseEngine?
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We combine technical expertise with a client-first approach to
                deliver exceptional results.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {whyChooseUs.map((item) => (
                <div key={item.title} className="text-center">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-teal-50 flex items-center justify-center mb-4">
                    <item.icon className="w-8 h-8 text-[#0F766E]" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
