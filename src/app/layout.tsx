import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const siteUrl = "https://zuhaibefiautos.com";
const siteName = "Zuhaib EFI Automobiles";
const siteDescription =
  "Zuhaib EFI Automobiles is the best EFI centre in Dera Ismail Khan (DIK), KPK. Professional EFI diagnostics, ECU programming, hybrid car service, auto electrical, and mechanical repairs. Trusted EFI shop in DIK for customers searching EFI near me.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Best EFI Centre in Dera Ismail Khan (DIK) | Zuhaib EFI Automobiles",
    template: "%s | Zuhaib EFI Automobiles DIK",
  },
  description: siteDescription,
  keywords: [
    "Best EFI Centre in Dera Ismail Khan",
    "Best EFI Centre in DIK",
    "EFI shop in DIK",
    "EFI near me",
    "EFI mechanic near me DIK",
    "car EFI repair Dera Ismail Khan",
    "ECU programming DIK",
    "hybrid car service Dera Ismail Khan",
    "auto electrical repair DIK",
    "car scanning Dera Ismail Khan",
    "Zuhaib EFI Automobiles",
    "KPK EFI centre",
    "Dera Ismail Khan car mechanic",
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  applicationName: siteName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: siteUrl,
    siteName,
    title: "Best EFI Centre in Dera Ismail Khan (DIK) | Zuhaib EFI Automobiles",
    description: siteDescription,
    images: [
      {
        url: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1200&h=630&q=85",
        width: 1200,
        height: 630,
        alt: "Zuhaib EFI Automobiles workshop and car service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best EFI Centre in Dera Ismail Khan (DIK) | Zuhaib EFI Automobiles",
    description: siteDescription,
    images: [
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1200&h=630&q=85",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "REPLACE_WITH_GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE",
  },
  category: "automotive",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07111d",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: siteName,
  description: siteDescription,
  url: siteUrl,
  telephone: "+92-300-1234567",
  email: "info@zuhaibefiautos.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Dera Ismail Khan",
    addressLocality: "Dera Ismail Khan",
    addressRegion: "Khyber Pakhtunkhwa",
    addressCountry: "PK",
  },
  areaServed: ["Dera Ismail Khan", "DIK", "KPK", "Pakistan"],
  openingHours: "Mo-Sa 09:00-18:00",
  sameAs: [
    "https://www.facebook.com/",
    "https://www.instagram.com/",
    "https://www.youtube.com/",
  ],
  keywords: "Best EFI Centre in DIK, EFI shop in DIK, EFI near me, Dera Ismail Khan",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
        <WhatsAppFloat />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}


