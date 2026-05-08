import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navigation from "@/components/Navigation";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-editorial-new", // using playfair as fallback for editorial new
});

export const metadata: Metadata = {
  title: "Top Luxury Interior Design Firm Dhaka | Studio Name",
  description: "Studio Name is Dhaka's premier luxury interior design and architecture firm. We specialize in high-end penthouses in Gulshan, Banani, and bespoke commercial spaces across Bangladesh.",
  keywords: ["Top Luxury Interior Design Firm Dhaka", "Gulshan Penthouse Architects", "Premium Office Interior Design Bangladesh", "High-End Home Decor Banani", "Best Interior Designer in Dhaka", "Luxury Architecture Bangladesh"],
  openGraph: {
    title: "Top Luxury Interior Design Firm Dhaka | Studio Name",
    description: "Studio Name is Dhaka's premier luxury interior design and architecture firm. We specialize in high-end penthouses in Gulshan, Banani, and bespoke commercial spaces across Bangladesh.",
    url: "https://studioname.com.bd",
    siteName: "Studio Name",
    locale: "en_BD",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Top Luxury Interior Design Firm Dhaka",
    description: "Premium interior design for Gulshan penthouses and Banani commercial spaces.",
  },
  alternates: {
    canonical: "https://studioname.com.bd",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "InteriorDesign",
              "name": "Studio Name",
              "image": "https://example.com/logo.png",
              "description": "Studio Name is Dhaka's premier luxury interior design and architecture firm. We specialize in high-end penthouses in Gulshan, Banani, and bespoke commercial spaces across Bangladesh.",
              "url": "https://studioname.com.bd",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Gulshan Avenue, Gulshan 2",
                "addressLocality": "Dhaka",
                "postalCode": "1212",
                "addressCountry": "BD"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 23.7925,
                "longitude": 90.4078
              },
              "telephone": "+8801234567890",
              "priceRange": "$$$$",
              "areaServed": "Dhaka, Bangladesh",
              "sameAs": [
                "https://www.facebook.com/studionamebd",
                "https://www.instagram.com/studionamebd"
              ]
            })
          }}
        />
      </head>
      <body className="antialiased bg-background text-foreground">
        <SmoothScroll>
          <Navigation />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
