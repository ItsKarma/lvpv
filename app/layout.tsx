import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import GoogleAdsTag from "@/components/GoogleAdsTag";
import "./globals.css";

// Geist (latin, variable weight) is kept in the repo so builds never download fonts.
// Source: @fontsource-variable/geist 5.3.1; licensed under the SIL OFL 1.1 (fonts/Geist-OFL.txt).
const geistSans = localFont({
  src: "./fonts/geist-latin-variable.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-geist-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lvpvending.com"),
  title: "LVP Vending - Smart Vending Services",
  description: "Bring a modern cashless vending experience to your workplace as a free amenity. Zero hassle, locally serviced across the Lehigh Valley.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/lvp-favicon.svg",
    shortcut: "/lvp-favicon.svg",
    apple: "/lvp-favicon.svg",
  },
  openGraph: {
    type: "website",
    siteName: "LVP Vending",
    url: "https://www.lvpvending.com",
    title: "LVP Vending - Smart Vending Services",
    description: "Bring a modern cashless vending experience to your workplace as a free amenity. Zero hassle, locally serviced across the Lehigh Valley.",
    images: [
      {
        url: "/LVPVendingSmartProDemo1.jpg",
        alt: "LVP Smart Pro cooler stocked with food and drinks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LVP Vending - Smart Vending Services",
    description: "Bring a modern cashless vending experience to your workplace as a free amenity. Zero hassle, locally serviced across the Lehigh Valley.",
    images: ["/LVPVendingSmartProDemo1.jpg"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "LVP Vending",
  url: "https://www.lvpvending.com",
  logo: "https://www.lvpvending.com/lvp-favicon.svg",
  email: "info@lvpvending.com",
  areaServed: [
    { "@type": "AdministrativeArea", name: "Lehigh County, Pennsylvania" },
    { "@type": "AdministrativeArea", name: "Northampton County, Pennsylvania" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} scroll-smooth antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="bg-white text-lvp-navy font-sans">
        <GoogleAdsTag />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {children}
        <Analytics />
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
        )}
      </body>
    </html>
  );
}
