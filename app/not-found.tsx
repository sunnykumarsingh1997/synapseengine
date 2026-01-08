import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Home, ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="pt-20 min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          {/* 404 Number */}
          <div className="text-[150px] md:text-[200px] font-bold leading-none gradient-text mb-4">
            404
          </div>

          {/* Message */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Page Not Found
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Oops! The page you&apos;re looking for doesn&apos;t exist or has
            been moved. Let&apos;s get you back on track.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#0F766E] to-[#0D5A54] text-white font-semibold rounded-full hover:shadow-lg transition-all"
            >
              <Home className="w-5 h-5" />
              Go to Homepage
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-gray-200 text-gray-700 font-semibold rounded-full hover:border-[#0F766E] hover:text-[#0F766E] transition-all"
            >
              <Search className="w-5 h-5" />
              Contact Support
            </Link>
          </div>

          {/* Quick Links */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-500 mb-4">Or try these pages:</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/services"
                className="text-[#0F766E] hover:underline font-medium"
              >
                Services
              </Link>
              <Link
                href="/about"
                className="text-[#0F766E] hover:underline font-medium"
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className="text-[#0F766E] hover:underline font-medium"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
