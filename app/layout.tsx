import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://agds-mali.com";
const titleDefault =
  "AGDS | Maisons et bureaux modulaires conteneurs — Bamako, Mali";
const description =
  "AGDS (Africa Global Distribution et Services) : maisons conteneurs, bureaux modulaires, bases de vie, structures metalliques. Base a Bamako, Missabougou, derriere l Hopital du Mali. Devis et etudes rapides.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: titleDefault,
    template: "%s | AGDS Mali",
  },
  description,
  keywords: [
    "AGDS",
    "conteneurs modulaires Mali",
    "maison conteneur Bamako",
    "bureaux modulaires",
    "base de vie chantier",
    "hangar metallique Mali",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: "AGDS Mali",
    title: titleDefault,
    description,
    images: [
      {
        url: "/image/hero-agds.png",
        width: 1200,
        height: 630,
        alt: "Realisation AGDS — maison conteneur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: titleDefault,
    description,
    images: ["/image/hero-agds.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#organization`,
  name: "AGDS — Africa Global Distribution et Services",
  alternateName: ["AGDS Mali", "AGDS"],
  url: siteUrl,
  image: `${siteUrl}/image/hero-agds.png`,
  telephone: ["+22393313134", "+22370371587"],
  email: "eacs93@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bamako",
    streetAddress: "Missabougou, derriere l Hopital du Mali",
    addressCountry: "ML",
  },
  areaServed: {
    "@type": "Country",
    name: "Mali",
  },
  description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}
