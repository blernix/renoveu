import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Renoveu - Dépannage électroménager à domicile (bientôt disponible)",
  description: "Renoveu arrive prochainement avec ses services de dépannage et réparation d'électroménager à domicile. Intervention rapide, expertise professionnelle et tarifs transparents.",
  keywords: [
    "dépannage électroménager",
    "réparation électroménager",
    "service à domicile",
    "réparation lave-linge",
    "réparation four",
    "réparation frigo",
    "réparation lave-vaisselle",
    "Renoveu",
  ],
  authors: [{ name: "Renoveu" }],
  creator: "Renoveu",
  publisher: "Renoveu",
  metadataBase: new URL("https://renoveu.fr"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://renoveu.fr",
    title: "Renoveu - Dépannage électroménager à domicile",
    description: "Renoveu arrive prochainement avec ses services de dépannage et réparation d'électroménager à domicile. Intervention rapide, expertise professionnelle et tarifs transparents.",
    siteName: "Renoveu",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Renoveu - Dépannage électroménager",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Renoveu - Dépannage électroménager à domicile",
    description: "Renoveu arrive prochainement avec ses services de dépannage et réparation d'électroménager à domicile.",
    images: ["/logo.png"],
  },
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
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased">{children}</body>
    </html>
  );
}
