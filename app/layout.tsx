import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://synapseengine.ee"),
  title: {
    default: "SynapseEngine OÜ | Digital Services & Software Development",
    template: "%s | SynapseEngine OÜ",
  },
  description:
    "Estonian digital services company specializing in SaaS development, e-commerce solutions, business automation, and IT consulting for EU, US, and global businesses.",
  keywords: [
    "software development",
    "SaaS development",
    "Shopify app development",
    "e-commerce solutions",
    "business automation",
    "IT consulting",
    "Estonian company",
    "EU business",
    "digital transformation",
  ],
  authors: [{ name: "SynapseEngine OÜ" }],
  creator: "SynapseEngine OÜ",
  publisher: "SynapseEngine OÜ",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://synapseengine.ee",
    siteName: "SynapseEngine OÜ",
    title: "SynapseEngine OÜ | Digital Services & Software Development",
    description:
      "Estonian digital services company specializing in SaaS development, e-commerce solutions, business automation, and IT consulting.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SynapseEngine OÜ - Digital Services & Software Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SynapseEngine OÜ | Digital Services",
    description:
      "Estonian digital services company - SaaS development, e-commerce, automation, and consulting.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://synapseengine.ee",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0F766E" />
      </head>
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
