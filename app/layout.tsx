import type { Metadata } from "next";
import {
  SITE_URL,
  SOCIAL_IMAGE_ALT,
  SOCIAL_IMAGE_URL,
} from "@/lib/site-config";
import "./globals.css";
import "./refonte.css";
import TrackingConsent from "@/components/TrackingConsent";
import { INDEXABLE } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: { index: INDEXABLE, follow: INDEXABLE },
  title: {
    default: "Rénovation et aménagement intérieur au Pays basque | Kaza",
    template: "%s | Kaza",
  },
  description:
    "Kaza Intérieur accompagne vos projets de rénovation et d’aménagement intérieur à Anglet, Biarritz, Bayonne et sur la Côte basque.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Rénovation et aménagement intérieur au Pays basque | Kaza",
    description:
      "Kaza Intérieur accompagne vos projets de rénovation et d’aménagement intérieur à Anglet, Biarritz, Bayonne et sur la Côte basque.",
    url: SITE_URL,
    siteName: "Kaza Intérieur",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: SOCIAL_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: SOCIAL_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rénovation et aménagement intérieur au Pays basque | Kaza",
    description:
      "Kaza Intérieur accompagne vos projets de rénovation et d’aménagement intérieur à Anglet, Biarritz, Bayonne et sur la Côte basque.",
    images: [{ url: SOCIAL_IMAGE_URL, alt: SOCIAL_IMAGE_ALT }],
  },
  keywords: [
    "rénovation",
    "aménagement intérieur",
    "Côte Basque",
    "Anglet",
    "cuisine",
    "parquet",
    "Kaza",
    "Valentin Verdon",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>{children}<TrackingConsent enabled={INDEXABLE} /></body>
    </html>
  );
}
