import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScrollProvider from "@/components/layout/SmoothScroll";
import { TripPlannerProvider } from "@/context/TripPlannerContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://travinz.com"),
  title: {
    default: "Travinz Tourism | Bespoke Sri Lanka Tours & Private Chauffeur Journeys",
    template: "%s | Travinz Tourism Sri Lanka",
  },
  description:
    "Expertly curated luxury Sri Lanka journeys, private chauffeured tours, and bespoke wildlife and cultural expeditions since 2016. Direct 24/7 support in Sri Lanka and Germany.",
  keywords: [
    "Sri Lanka Tours",
    "Private Chauffeur Sri Lanka",
    "Tailor Made Sri Lanka",
    "Luxury Travel Ceylon",
    "Sigiriya Tours",
    "Yala Safari Tours",
    "Ella Scenic Train Sri Lanka",
    "German Speaking Guide Sri Lanka",
  ],
  authors: [{ name: "Travinz Tourism", url: "https://travinz.com" }],
  creator: "Travinz Tourism",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://travinz.com",
    title: "Travinz Tourism | Where Every Journey is Expertly Curated",
    description:
      "Experience the authentic wonder of Sri Lanka with bespoke itineraries, private executive transport, and 24/7 dedicated local concierge support.",
    siteName: "Travinz Tourism",
    images: [
      {
        url: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Sigiriya Rock Fortress - Travinz Tourism Sri Lanka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Travinz Tourism | Bespoke Sri Lanka Tours",
    description: "Curated Sri Lanka private tours, luxury transport, and local guides.",
    images: ["https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1200&q=80"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema.org Structured Data for LocalBusiness / TravelAgency
  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@type": ["TravelAgency", "TouristInformationCenter"],
    name: "Travinz Tourism",
    url: "https://travinz.com",
    logo: "https://travinz.com/logo.png",
    image: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1200&q=80",
    description:
      "Premier inbound tour operator in Sri Lanka specializing in personalized itineraries, private executive chauffeur transport, and curated cultural and wildlife journeys since 2016.",
    telephone: ["+94751851587", "+491521286091"],
    email: "info@travinztourism.com",
    address: {
      "@type": "PostalAddress",
      addressCountry: "LK",
      addressLocality: "Colombo",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "6.9271",
      longitude: "79.8612",
    },
    priceRange: "$$$",
    foundingDate: "2016",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "86",
      bestRating: "5",
    },
    sameAs: [
      "https://www.facebook.com/travinz.tourism",
      "https://www.instagram.com/travinz_tourism",
      "https://www.linkedin.com/company/travinz-tourism/",
      "https://www.tiktok.com/@travinz_tourism",
    ],
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,300;0,400;0,700;1,400&family=Montserrat:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-[#faf8f5] text-slate-800">
        <SmoothScrollProvider>
          <TripPlannerProvider>
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </TripPlannerProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
