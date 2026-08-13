import type { Metadata } from "next";
import Script from "next/script";
import { Playfair_Display, Cormorant_Garamond } from "next/font/google";
import GlobalFooter from "@/components/GlobalFooter";
import { siteUrl } from "@/utils/siteUrl";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-serif-alt',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Adirondack Replacement Windows, Siding, Baths & Doors | New York Sash",
    template: "%s | New York Sash",
  },
  description:
    "Replacement windows, siding, entry doors, and one-day bathroom remodels for Adirondack homes and camps in Boonville, Old Forge, Inlet, Eagle Bay, Piseco & Hinckley.",
  keywords: [
    "Adirondack replacement windows",
    "Adirondack home improvement",
    "replacement windows Adirondacks",
    "vinyl siding installation",
    "entry and patio doors",
    "one day bathroom remodel",
    "camp window replacement",
    "New York Sash",
    "Boonville replacement windows",
    "Old Forge window replacement",
    "Inlet bathroom remodel",
    "Eagle Bay siding installation",
    "North Country home improvement",
    "lifetime warranty",
  ],
  authors: [{ name: "New York Sash" }],
  creator: "New York Sash",
  publisher: "New York Sash",
  category: "Home Improvement",
  classification: "Home Improvement Contractor",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  verification: {
    google: "your-google-site-verification",
  },
  openGraph: {
    title: "New York Sash | Adirondack Replacement Windows, Siding & Baths",
    description:
      "35+ years installing replacement windows, siding, entry doors, and one-day bathroom remodels in Adirondack homes and camps. Lifetime-backed workmanship.",
    url: "https://www.newyorksash-adirondacks.com/",
    siteName: "New York Sash - Adirondack Division",
    images: [
      {
        url: "/images/adk-landscape-hero.jpg",
        width: 1200,
        height: 630,
        alt: "New York Sash replacement windows, siding, and bathroom remodeling across the Adirondacks",
        type: "image/jpeg",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "New York Sash | Adirondack Windows, Siding & Baths",
    description:
      "Replacement windows, siding, entry doors, and one-day bathroom remodels for Adirondack homes, backed by a lifetime warranty.",
    images: ["/images/adk-landscape-hero.jpg"],
    creator: "@NewYorkSash",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full scroll-smooth ${playfairDisplay.variable} ${cormorantGaramond.variable}`}>
      <body className="min-h-full flex flex-col bg-creamy-white">
        <>
          <Script src="https://www.googletagmanager.com/gtag/js?id=G-69QYXR8DBP" strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} window.gtag = gtag; gtag('js', new Date()); gtag('config', 'G-69QYXR8DBP', { anonymize_ip: true });`}
          </Script>
        </>
        <main className="flex-1">
          {children}
        </main>
        <GlobalFooter />
        <Script src="https://sash-board-2-0.vercel.app/nys-track.js" strategy="afterInteractive" />
      </body>
      <Script
        src="https://www.newyorksash.com/tracker.js"
        data-property="newyorksash-adirondacks.com"
        data-host="https://www.newyorksash.com"
        strategy="beforeInteractive"
      />
    </html>
  );
}
